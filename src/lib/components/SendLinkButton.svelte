<script lang="ts">
	import { onDestroy } from 'svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { solid } from '#lib/ui.ts';

	// Gets an address from a phone to a computer: the phone's own share menu (AirDrop, a message, an email), or the
	// clipboard where a browser has no such menu. Write the address near it too, so nobody depends on either.
	let {
		value,
		title,
		trackAs
	}: {
		value: string;
		/** What a message or an email with the link is called. */
		title: string;
		/** Start of the event's name: "-shared" or "-copied" is added. */
		trackAs: string;
	} = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	onDestroy(() => clearTimeout(timer));

	async function send() {
		if (typeof navigator.share === 'function') {
			track(`${trackAs}-shared`);
			try {
				await navigator.share({ title, url: value });
				return;
			} catch (e) {
				// Closing the menu is an answer. Anything else falls back to a copy.
				if (e instanceof DOMException && e.name === 'AbortError') return;
			}
		}
		track(`${trackAs}-copied`);
		try {
			await navigator.clipboard.writeText(value);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2500);
		} catch {
			/* no clipboard access; the address is on screen to type */
		}
	}
</script>

<button type="button" data-tracked onclick={send} class="{solid} w-full cursor-pointer"
	>{copied ? 'Link copied' : 'Send this to my computer'}</button
><span class="sr-only" aria-live="polite">{copied ? 'Link copied' : ''}</span>
