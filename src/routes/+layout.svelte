<script lang="ts">
	import './layout.css';
	import { afterNavigate } from '$app/navigation';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import ConsentBanner from '#lib/components/ConsentBanner.svelte';
	import { identifyPage, resetOnceGuards } from '#lib/analytics/clarity.ts';
	import { startClickTracking } from '#lib/analytics/click-tracking.ts';
	import { viewPage } from '#lib/analytics/zaraz.ts';
	import { startSmoothAnchors } from '#lib/smooth-anchors.ts';
	import { onMount } from 'svelte';

	let { children } = $props();

	// Every link and button reports a click (see CLAUDE.md, "Click tracking").
	onMount(startClickTracking);

	// A link to a place on the same page scrolls there.
	onMount(startSmoothAnchors);

	// Three things have to happen on every navigation, including the initial one.
	// Clarity files each page view as its own session unless we hand it a session
	// ID (cookieless mode has no `_clsk` to do that for us), and the trackOnce
	// guards are module-scoped, so they would suppress engagement events on every
	// page after the first. And Zaraz files a page view, for a visitor who accepted cookies.
	afterNavigate((nav) => {
		// The /tools filters update the URL with a shallow goto: not a new page view.
		if (nav.shallow && nav.type === 'goto') return;

		resetOnceGuards();
		identifyPage(nav.to?.url.pathname ?? '/');
		// Back and Forward through the filters are no new page either.
		if (!nav.shallow) viewPage(true);
	});

	// One soundtrack at a time: a video or audio that starts with sound, or gets it while playing, pauses any
	// other that has it.
	onMount(() => {
		const onSound = (e: Event) => {
			const now = e.target;
			if (!(now instanceof HTMLMediaElement) || now.muted || now.paused) return;
			for (const other of document.querySelectorAll<HTMLMediaElement>('video, audio'))
				if (other !== now && !other.muted) other.pause();
		};
		const events = ['play', 'volumechange'];
		for (const name of events) document.addEventListener(name, onSound, true);
		return () => {
			for (const name of events) document.removeEventListener(name, onSound, true);
		};
	});
</script>

<div class="flex min-h-screen flex-col bg-paper text-brand antialiased">
	<a
		href="#main"
		class="sr-only rounded-md bg-white px-4 py-2 text-fine font-semibold text-brand shadow-lg ring-2 ring-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
		>Skip to content</a
	>
	<ConsentBanner />
	<SiteHeader />
	<main id="main" tabindex="-1" class="flex-1 focus:outline-none">
		{@render children()}
	</main>
	<SiteFooter />
</div>
