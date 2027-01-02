<script lang="ts">
	import { track } from '#lib/analytics/clarity.ts';
	import { EDITORS, type Editor } from '#lib/content/editors.ts';
	import type { Tool } from '#lib/content/tools/index.ts';
	import ToolMedia from './ToolMedia.svelte';

	const EDITOR_LABEL = Object.fromEntries(EDITORS.map((e) => [e.id, e.name])) as Record<
		Editor,
		string
	>;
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
	<div class="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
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
		<div class="flex shrink-0 flex-wrap gap-1.5 lg:justify-end">
			{#if showEditor}
				{#each tool.editors as e (e)}
					<span
						class="rounded-full border border-brand/40 px-2 py-0.5 text-fine whitespace-nowrap text-brand/85"
					>
						{EDITOR_LABEL[e]}
					</span>
				{/each}
			{/if}
			<span
				class="rounded-full border px-2 py-0.5 text-fine whitespace-nowrap {tool.edition === 'pro'
					? 'border-brand/50 font-medium text-brand'
					: 'border-brand/15 text-brand/85'}"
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
			class="min-h-6 cursor-pointer rounded border border-brand/20 px-1.5 py-0.5 text-fine text-brand/85 hover:border-brand/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
		>
			{copied ? 'Copied' : 'Copy'}<span class="sr-only"> the tool name {tool.id}</span>
		</button>
		<span class="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
	</div>
	{#if tool.media}
		<ToolMedia media={tool.media} />
	{/if}
</li>
