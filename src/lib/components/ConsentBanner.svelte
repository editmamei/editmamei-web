<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
	import { setConsent } from '#lib/analytics/clarity.ts';

	let mounted = $state(false);

	// The two answers look the same, so neither is the nudge.
	const button =
		'min-h-11 cursor-pointer rounded-lg border border-brand/50 bg-white px-3.5 max-[359px]:px-2.5 text-fine font-semibold text-brand transition-colors hover:bg-sage';

	onMount(() => {
		cookieConsent.init();
		mounted = true;
	});

	// While the question is up, the page keeps room under its last links and under what the keyboard is on.
	$effect(() => {
		document.documentElement.toggleAttribute('data-asking', mounted && $cookieConsent === null);
	});

	// Asked again from the footer or the privacy page, the question takes the keyboard with it.
	let first = $state<HTMLButtonElement>();
	let answered = false;
	$effect(() => {
		if ($cookieConsent !== null) answered = true;
		else if (answered) {
			answered = false;
			void tick().then(() => first?.focus());
		}
	});

	function accept() {
		cookieConsent.grant();
		setConsent(true);
	}

	function decline() {
		cookieConsent.deny();
		setConsent(false);
	}
</script>

<!-- Small on purpose: at phone and laptop sizes it must not cover a page's main button. -->
{#if mounted && $cookieConsent === null}
	<div
		role="dialog"
		aria-label="Cookie consent"
		aria-modal="false"
		class="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-brand/15 bg-white px-4 py-2.5 shadow-[0_-2px_12px_0_rgba(0,0,0,0.06)] max-[359px]:gap-1.5 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:gap-5 sm:rounded-xl sm:border"
	>
		<p class="text-fine text-brand/85">
			<span class="max-[359px]:hidden">Allow analytics cookies?</span><span
				class="hidden max-[359px]:inline">Analytics cookies?</span
			>
			<a href="/privacy#cookies" class="inline-block underline hover:text-brand">Cookie policy</a>
		</p>
		<div class="flex shrink-0 gap-2">
			<button bind:this={first} onclick={decline} class={button}>Decline</button>
			<button onclick={accept} class={button}>Accept</button>
		</div>
	</div>
{/if}
