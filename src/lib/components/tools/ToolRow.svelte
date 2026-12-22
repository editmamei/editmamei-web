<script lang="ts">
	import { track } from '#lib/analytics/clarity.ts';
	import type { Editor, Tool } from '#lib/content/tools/index.ts';
	import ToolMedia from './ToolMedia.svelte';

	const EDITOR_LABEL: Record<Editor, string> = {
		photoshop: 'Photoshop',
		gimp: 'GIMP',
		photocraft: 'PhotoCraft'
	};
	const LIST = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

	let { tool, showEditor = true }: { tool: Tool; showEditor?: boolean } = $props();

	let copied = $state(false);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyId() {
		try {
			await navigator.clipboard.writeText(tool.id);
		} catch {
			return;
		}
		copied = true;
		track('tools-id-copied');
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => (copied = false), 1500);
	}
</script>

<li class="border-t border-brand/20 py-4 first:border-t-0">
	<div class="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
		<div class="min-w-0">
			<h3 id={tool.id} class="scroll-mt-24 text-copy font-semibold text-brand">
				{tool.task}{#if tool.editors.length > 0}<span class="sr-only">
						({LIST.format(tool.editors.map((e) => EDITOR_LABEL[e]))})</span
					>{/if}
			</h3>
			<p class="mt-1 text-fine text-brand/85">{tool.summary}</p>
			{#if tool.editorsNote}
				<p class="mt-1 text-fine text-brand/85">{tool.editorsNote}</p>
			{/if}
		</div>
		<div class="flex shrink-0 flex-wrap gap-1.5 md:justify-end">
			{#if showEditor}
				{#each tool.editors as e (e)}
					<span
						class="rounded-full border border-neutral-300 px-2 py-0.5 text-fine whitespace-nowrap text-brand/85"
					>
						{EDITOR_LABEL[e]}
					</span>
				{/each}
			{/if}
			<span
				class="rounded-full border px-2 py-0.5 text-fine whitespace-nowrap {tool.edition === 'pro'
					? 'border-neutral-400 font-medium text-neutral-800'
					: 'border-neutral-200 text-neutral-600'}"
			>
				{tool.edition === 'pro' ? 'Pro' : 'Community'}
			</span>
		</div>
	</div>
	<div class="mt-2 flex items-center gap-2">
		<code class="font-mono text-fine break-all text-brand/75">{tool.id}</code>
		<button
			type="button"
			data-tracked
			onclick={copyId}
			aria-label="Copy tool name {tool.id}"
			class="rounded border border-brand/20 px-1.5 py-0.5 text-fine text-brand/85 hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-brand"
		>
			<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
		</button>
	</div>
	{#if tool.media}
		<ToolMedia media={tool.media} />
	{/if}
</li>
