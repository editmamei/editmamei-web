<script lang="ts">
	import { track } from '#lib/analytics/clarity.ts';

	// A command to paste into a terminal, with a Copy button. The command stays on
	// screen and selectable, so a browser without clipboard access loses nothing.
	let {
		command,
		trackAs,
		tone = 'dark'
	}: {
		command: string;
		/** Event name for the Copy button (kebab-case, ends in -copied). */
		trackAs: string;
		tone?: 'dark' | 'light';
	} = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		track(trackAs);
		try {
			await navigator.clipboard.writeText(command);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1800);
		} catch {
			/* no clipboard access; the command is still there to select */
		}
	}
</script>

<div
	class="flex items-stretch overflow-hidden rounded-2xl {tone === 'dark'
		? 'bg-brand-deep ring-1 ring-white/10'
		: 'bg-brand-deep'}"
>
	<code
		class="min-w-0 flex-1 overflow-x-auto px-5 py-4 font-mono text-[14px] leading-relaxed whitespace-nowrap text-[#f4f1e8] select-all"
		>{command}</code
	>
	<button
		type="button"
		data-tracked
		onclick={copy}
		class="flex-none border-l border-white/10 px-5 text-[14px] font-bold text-accent transition-colors hover:bg-white/8"
		aria-label="Copy the command"
	>
		<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
	</button>
</div>
