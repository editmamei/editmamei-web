<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { outline, solid, solidOnDark } from '#lib/ui.ts';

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
		tone?: 'solid' | 'outline' | 'on-dark';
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
	class="{tone === 'solid'
		? solid
		: tone === 'on-dark'
			? solidOnDark
			: outline} w-full cursor-pointer">{copied ? 'Copied' : label}</button
><span class="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
