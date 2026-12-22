<script lang="ts">
	import { onMount } from 'svelte';
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
	import { setConsent } from '#lib/analytics/clarity.ts';

	let mounted = $state(false);

	// The two answers look the same, so neither is the nudge.
	const button =
		'min-h-11 rounded-md border border-brand/40 bg-white px-3.5 text-sm font-medium text-brand transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900';

	onMount(() => {
		cookieConsent.init();
		mounted = true;
	});

	function accept() {
		cookieConsent.grant();
		setConsent(true);
	}

	function decline() {
		cookieConsent.deny();
	}
</script>

<!-- Small on purpose: at phone and laptop sizes it must not cover a page's main button. -->
{#if mounted && $cookieConsent === null}
	<div
		role="dialog"
		aria-label="Cookie consent"
		aria-modal="false"
		class="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-brand/15 bg-white px-4 py-2.5 shadow-[0_-2px_12px_0_rgba(0,0,0,0.06)] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:gap-5 sm:rounded-xl sm:border"
	>
		<p class="text-fine text-brand/85">
			Allow analytics cookies?
			<a href="/privacy#cookies" class="inline-block underline hover:text-brand">Cookie policy</a>
		</p>
		<div class="flex shrink-0 gap-2">
			<button onclick={decline} class={button}>Decline</button>
			<button onclick={accept} class={button}>Accept</button>
		</div>
	</div>
{/if}
