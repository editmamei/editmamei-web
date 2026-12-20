<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '#lib/analytics/clarity.ts';

	// A full-width button that copies an address, for phones. Write the address
	// near it too, so a browser without clipboard access loses nothing.
	let {
		value,
		label,
		trackAs,
		tone = 'outline'
	}: {
		value: string;
		label: string;
		/** Event name (kebab-case, ends in -copied). */
		trackAs: string;
		tone?: 'solid' | 'outline';
	} = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	onDestroy(() => clearTimeout(timer));

	async function copy() {
		track(trackAs);
		try {
			await navigator.clipboard.writeText(value);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2500);
		} catch {
			/* no clipboard access; the address is on screen to select */
		}
	}
</script>

<button
	type="button"
	data-tracked
	onclick={copy}
	class="min-h-15 w-full rounded-2xl border-2 border-brand px-6 text-[20px] font-bold transition-colors {tone ===
	'solid'
		? 'bg-brand text-white hover:bg-brand-light'
		: 'text-brand hover:bg-paper'}"
	><span aria-live="polite">{copied ? 'Copied' : label}</span></button
>
