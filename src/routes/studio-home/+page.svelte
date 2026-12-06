<script lang="ts">
	// DRAFT, preview only: a short Design Studio home that sends people on to the
	// product pages, to compare with the long home at `/`. Not in the sitemap and
	// marked noindex; remove it or promote it before the launch merge.
	import '#lib/components/landing/landing.css';
	import { onMount } from 'svelte';
	import HeroStage from '#lib/components/landing/HeroStage.svelte';
	import ProductIcon from '#lib/components/ProductIcon.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { ads, scorePeaks } from '#lib/content/studio.ts';
	import { price } from '#lib/pricing/price.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import type { ProductId } from '#lib/content/surfaces.ts';

	const DOWNLOAD_HREF = '/desktop/download';
	const CONNECT_HREF = '/connect';

	const headlines = {
		a: {
			label: 'A · Real tools',
			headline: 'Your AI, working in the real tools',
			lede: 'Your AI edits the real photo in Photoshop or GIMP, in layers you keep. Then it lays out the ads, makes the video and writes the music. Edited, not generated.'
		},
		b: {
			label: 'B · Studio assistant',
			headline: 'A studio assistant for the tools you already use',
			lede: 'Say what you want, and your AI does it in Photoshop or GIMP, layer by layer. Then it lays out the ads, makes the video and writes the music. You stay the editor.'
		}
	} as const;
	type Pick = keyof typeof headlines;
	let pick = $state<Pick>('a');
	const hero = $derived(headlines[pick]);

	onMount(() => {
		const h = new URLSearchParams(location.search).get('h');
		if (h === 'a' || h === 'b') pick = h;
	});
	function choose(p: Pick) {
		pick = p;
		const url = new URL(location.href);
		url.searchParams.set('h', p);
		history.replaceState(history.state, '', url);
	}

	const makes = [
		{
			name: 'Photos',
			line: 'Edits in Photoshop or GIMP, every step its own layer you can change by hand.',
			img: '/landing/layers/trees-5.webp',
			size: [720, 1080],
			alt: 'An autumn path, edited in layers',
			href: '/desktop#layers',
			pro: false
		},
		{
			name: 'Layouts',
			line: 'Posters, ads and social posts, built as named layers with the photo as a smart object.',
			img: '/landing/layers/poster-flat.webp',
			size: [720, 900],
			alt: 'A poster laid out around a portrait',
			href: '/desktop#layouts',
			pro: true
		},
		{
			name: 'Video',
			line: 'Reels, ads and wide spots up to 4K, with or without a photo, rendered on your computer.',
			img: '/landing/studio/orbit-poster.webp',
			size: [540, 960],
			alt: 'A frame from a motion-design app ad',
			href: '/desktop#video',
			pro: true
		},
		{
			name: 'Sound',
			line: 'Music beds and sound effects, synthesized from code. No samples, nothing to license.',
			img: null,
			size: [0, 0],
			alt: '',
			href: '/desktop#sound',
			pro: true
		}
	];

	const ways: {
		id: ProductId;
		name: string;
		where: string;
		line: string;
		cta: string;
		href: string;
	}[] = [
		{
			id: 'desktop',
			name: 'Editmamei Desktop',
			where: 'The app, on your computer',
			line: 'Photoshop or GIMP, the AI you choose, and Pro for mindsets, layouts, video and sound. Free to start.',
			cta: 'See Desktop',
			href: '/desktop'
		},
		{
			id: 'connect',
			name: 'Editmamei Connect',
			where: 'From any device',
			line: `Edits on our server from Claude, ChatGPT and other AI apps. Nothing to install, 150 free credits, then packs from ${price('connect-pack-750')}.`,
			cta: 'See Connect',
			href: CONNECT_HREF
		},
		{
			id: 'engine',
			name: 'Editmamei Engine',
			where: 'For your own AI app',
			line: 'The MCP server on its own, for Claude Code, Cursor and other MCP apps. Free, and Pro works here too.',
			cta: 'See Engine',
			href: '/engine'
		}
	];

	const why = [
		{
			title: 'Edited, not generated.',
			body: 'Your AI drives the editor’s own tools on your photo. Nothing is redrawn, and every change is a layer you can open and adjust.',
			href: '/desktop#layers',
			link: 'See an edit, layer by layer'
		},
		{
			title: 'Not a style. An editor.',
			body: 'Mindsets plan the edit the way a kind of photographer would: what to look at first, where the light goes, what to leave alone.',
			href: '/desktop#mindsets',
			link: 'Meet the mindsets'
		},
		{
			title: 'Your editor, your files.',
			body: 'With Desktop the work happens in Photoshop or GIMP on your computer, and your photos never come to us. You keep the layered file.',
			href: '/privacy',
			link: 'What the app sends'
		}
	];

	const peaks = scorePeaks.filter((_, i) => i % 2 === 0);
</script>

<Seo
	title="Editmamei Design Studio (draft short home)"
	description="Draft of a short Editmamei Design Studio home page for the Desktop launch: one hook, then on to Desktop, Connect and Engine."
	path="/studio-home"
	noindex
/>

<HeroStage
	desktopHref={DOWNLOAD_HREF}
	connectHref={CONNECT_HREF}
	headline={hero.headline}
	lede={hero.lede}
	sections={{ layouts: '/desktop#layouts', video: '/desktop#video', sound: '/desktop#sound' }}
/>

<!-- One hook: the campaign, as one picture -->
<section
	class="relative isolate overflow-hidden bg-[#070d0b] px-4 py-24 text-paper md:py-28"
	aria-labelledby="hook-title"
>
	<div
		class="pointer-events-none absolute inset-0 -z-10"
		style="background: radial-gradient(55% 45% at 30% 0%, rgba(206,255,140,0.10), transparent 70%);"
		aria-hidden="true"
	></div>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
			<div>
				<p class="lp-eyebrow text-accent">From one photo</p>
				<h2 id="hook-title" class="lp-h2 lp-rise mt-4 text-[#f7f4ec]" use:reveal>
					<span><span>One photo.</span></span>
					<span><span class="text-accent">A whole campaign.</span></span>
				</h2>
			</div>
			<p class="text-lg leading-relaxed text-[#c9d8d1]">
				One edit in Photoshop became four ads in four sizes, each its own layered document, then an
				eight-second cinema spot with a score written for it.
			</p>
		</div>

		<div class="mt-12 grid gap-3 md:grid-cols-12 md:gap-4">
			<figure class="relative m-0 overflow-hidden rounded-[18px] md:col-span-5 md:row-span-2">
				<img
					src="/landing/studio/ride-after.webp"
					width="1400"
					height="912"
					alt="A cyclist on a seafront promenade, the edited version"
					loading="lazy"
					class="block h-full w-full object-cover"
				/>
				<span
					class="lp-glass absolute top-3 left-3 rounded-full px-3 py-1 text-[12px] text-[#f4f1e8]"
					>The edit · 5 layers</span
				>
			</figure>
			<img
				src="/landing/studio/ad-billboard.webp"
				width={ads[0].img[0]}
				height={ads[0].img[1]}
				alt="The billboard ad"
				loading="lazy"
				class="block w-full rounded-[14px] md:col-span-7"
			/>
			<div class="grid grid-cols-3 gap-3 md:col-span-7 md:gap-4">
				{#each ads.slice(1) as ad (ad.id)}
					<img
						src="/landing/studio/ad-{ad.id}.webp"
						width={ad.img[0]}
						height={ad.img[1]}
						alt="The {ad.name.toLowerCase()} ad"
						loading="lazy"
						class="block aspect-[3/4] w-full rounded-[14px] object-cover"
					/>
				{/each}
			</div>
		</div>

		<div class="mt-8 flex flex-wrap items-center justify-between gap-4">
			<p class="text-[13px] text-[#7f958c]">
				Lungomare is a made-up brand for this demo. Photo: Margo Evardson on Unsplash.
			</p>
			<a
				href="/desktop#studio"
				class="inline-flex min-h-12 items-center gap-2 rounded-2xl border-[1.5px] border-accent/50 px-6 text-[16px] font-bold text-white transition-colors hover:bg-brand-light"
				>Watch the whole run, with sound <span aria-hidden="true">→</span></a
			>
		</div>
	</div>
</section>

<!-- What do you want to make? -->
<section class="bg-paper px-4 py-24 md:py-28" aria-labelledby="make-title">
	<div class="mx-auto max-w-6xl">
		<p class="lp-eyebrow text-terracotta-ink">Design Studio</p>
		<h2 id="make-title" class="lp-h2 lp-rise mt-4 text-brand" use:reveal>
			<span><span>What do you</span></span>
			<span><span>want to make?</span></span>
		</h2>
		<div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each makes as m (m.name)}
				<a
					href={m.href}
					class="group flex flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-brand/10 transition-transform hover:-translate-y-1 motion-reduce:transition-none"
				>
					<div class="relative aspect-[4/5] overflow-hidden bg-brand-deep">
						{#if m.img}
							<img
								src={m.img}
								width={m.size[0]}
								height={m.size[1]}
								alt={m.alt}
								loading="lazy"
								class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
							/>
						{:else}
							<div class="flex h-full items-center gap-[3px] px-6" aria-hidden="true">
								{#each peaks as p, i (i)}
									<span class="flex-1 rounded-full bg-accent/80" style="height: {6 + p * 70}%"
									></span>
								{/each}
							</div>
						{/if}
						{#if m.pro}
							<span
								class="absolute top-3 right-3 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-brand-deep"
								>PRO</span
							>
						{/if}
					</div>
					<div class="flex flex-1 flex-col p-5">
						<p class="text-xl font-bold text-brand">{m.name}</p>
						<p class="mt-1.5 text-[15px] leading-relaxed text-neutral-700">{m.line}</p>
						<p class="mt-auto pt-4 text-[15px] font-semibold text-brand">
							See how <span
								aria-hidden="true"
								class="inline-block transition-transform group-hover:translate-x-1">→</span
							>
						</p>
					</div>
				</a>
			{/each}
		</div>
		<p class="mt-6 text-[13px] text-neutral-500">
			Photos: Jakub Tomasik and Angel Ceballos on Unsplash. The video frame is from an ad for a
			made-up app.
		</p>
	</div>
</section>

<!-- Why us -->
<section class="bg-cream px-4 py-24 md:py-28" aria-labelledby="why-title">
	<div class="mx-auto max-w-6xl">
		<h2 id="why-title" class="lp-h2 lp-rise max-w-[16ch] text-brand" use:reveal>
			<span><span>Real tools.</span></span>
			<span><span>Real layers.</span></span>
		</h2>
		<div class="mt-12 grid gap-10 md:grid-cols-3">
			{#each why as w (w.title)}
				<div class="border-t-2 border-brand/15 pt-6">
					<p class="text-xl font-bold text-brand">{w.title}</p>
					<p class="mt-2 leading-relaxed text-neutral-700">{w.body}</p>
					<a
						href={w.href}
						class="mt-3 inline-block font-semibold text-brand underline underline-offset-2"
						>{w.link}</a
					>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Pick how you work -->
<section
	class="relative isolate overflow-hidden bg-brand-deep px-4 pt-24 pb-28 text-paper md:pt-28"
	aria-labelledby="ways-title"
>
	<div
		class="pointer-events-none absolute inset-0 -z-10"
		style="background: radial-gradient(50% 40% at 50% 0%, rgba(206,255,140,0.14), transparent 70%);"
		aria-hidden="true"
	></div>
	<div class="mx-auto max-w-6xl">
		<div class="text-center">
			<h2 id="ways-title" class="lp-h2 lp-rise" use:reveal>
				<span><span>Pick how you work.</span></span>
			</h2>
		</div>
		<div class="mt-14 grid gap-6 lg:grid-cols-3">
			{#each ways as w (w.id)}
				{@const lead = w.id === 'desktop'}
				<a
					href={w.href}
					class="group relative flex flex-col rounded-[22px] p-7 transition-transform hover:-translate-y-1 motion-reduce:transition-none {lead
						? 'bg-[#163d35] ring-2 ring-accent/70'
						: 'bg-white/[0.04] ring-1 ring-white/12'}"
				>
					{#if lead}
						<span
							class="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-[12px] font-bold text-brand-deep"
							>Start here</span
						>
					{/if}
					<div class="flex items-center gap-3.5">
						<span
							class="grid size-11 flex-none place-items-center rounded-xl {lead
								? 'bg-accent text-brand-deep'
								: 'bg-white/8 text-accent'}"
						>
							<ProductIcon id={w.id} class="size-6" />
						</span>
						<div>
							<div class="text-[1.35rem] leading-tight font-bold tracking-[-0.02em]">{w.name}</div>
							<div class="text-[14px] text-[#9fb5ac]">{w.where}</div>
						</div>
					</div>
					<p class="mt-6 leading-relaxed text-[#c9d8d1]">{w.line}</p>
					<p class="mt-auto pt-7 font-bold text-accent">
						{w.cta} <span aria-hidden="true">→</span>
					</p>
				</a>
			{/each}
		</div>
		<p class="mt-10 text-center text-[15px] text-[#9fb5ac]">
			Questions first? The <a
				href="/faq"
				class="font-semibold text-white underline underline-offset-2">FAQ</a
			>
			and
			<a href="/pricing" class="font-semibold text-white underline underline-offset-2">pricing</a> have
			the answers.
		</p>
	</div>
</section>

<!-- Preview only: switch the draft headline. -->
<div
	class="fixed top-[4.5rem] right-3 z-50 flex items-center gap-1 rounded-full bg-brand-deep/90 p-1 text-[13px] text-[#f4f1e8] shadow-lg ring-1 ring-white/15 backdrop-blur"
	role="group"
	aria-label="Draft headline (preview only)"
>
	<span class="px-2.5 text-[#a9bcb4]">Headline</span>
	{#each Object.entries(headlines) as [k, h] (k)}
		<button
			type="button"
			onclick={() => choose(k as Pick)}
			aria-pressed={pick === k}
			class="min-h-9 rounded-full px-3.5 font-semibold {pick === k
				? 'bg-accent text-brand-deep'
				: 'hover:bg-white/10'}">{h.label}</button
		>
	{/each}
</div>
