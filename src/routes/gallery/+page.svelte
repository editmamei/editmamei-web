<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import GalleryCarousel from '#lib/components/GalleryCarousel.svelte';
	import GalleryWall from '#lib/components/GalleryWall.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { TRY_CONNECT_HREF } from '#lib/links.ts';
	import { CONNECT_ID, ORIGIN } from '#lib/seo/schema.ts';
	import { solid } from '#lib/ui.ts';

	let { data } = $props();

	const schema = $derived([
		{
			'@type': 'CollectionPage',
			name: 'Editmamei gallery',
			url: `${ORIGIN}/gallery`,
			about: { '@id': CONNECT_ID },
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: data.wall.map((t, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: t.title,
					url: `${ORIGIN}/gallery/${t.id}`
				}))
			}
		}
	]);
</script>

<Seo
	path="/gallery"
	title="AI photo edits, before and after · Editmamei Gallery"
	description="Real photos edited by asking an AI app with Editmamei Connect. Open one for the before and after, every step it took, and a replay of the edit."
	{schema}
/>

<PageHero
	title="Real edits, made in a conversation."
	lede="Real photos, edited by asking an AI app and shared from Editmamei Connect. Open one to see the before, the steps, and the edit as a video."
/>

<div class="mx-auto max-w-[83rem] px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	{#if data.wall.length === 0}
		<p class="rounded-xl border border-brand/20 bg-cream px-5 py-10 text-center text-brand/85">
			Nothing shared yet. Be the first.
		</p>
	{:else}
		<GalleryCarousel slides={data.featured} />

		<h2 class="mt-12 mb-4 text-card font-bold text-brand">Every shared edit</h2>
		<GalleryWall tiles={data.wall} />
	{/if}

	<aside class="mt-10 flex flex-wrap items-center justify-between gap-x-7 gap-y-4 bg-white p-6">
		<div>
			<p class="text-card font-bold text-brand">Share your edit from Connect</p>
			<p class="mt-1 text-copy text-brand/85">
				Made something you like in Connect? Ask your AI app to share it. Approved edits show your
				name and your link.
			</p>
		</div>
		<a
			href={TRY_CONNECT_HREF}
			data-tracked
			onclick={() => track('gallery-share-cta')}
			class="{solid} whitespace-nowrap">Start free</a
		>
	</aside>
</div>
