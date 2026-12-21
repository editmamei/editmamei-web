<script lang="ts">
	import { onMount } from 'svelte';
	import '#lib/components/landing/landing.css';
	import AppWindow from '#lib/components/landing/AppWindow.svelte';
	import BatchWall from '#lib/components/landing/BatchWall.svelte';
	import CompareLens from '#lib/components/landing/CompareLens.svelte';
	import MindsetGallery from '#lib/components/landing/MindsetGallery.svelte';
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import ProductIcon from '#lib/components/ProductIcon.svelte';
	import ProductLinks from '#lib/components/ProductLinks.svelte';
	import { desktopNav } from '#lib/content/surfaces.ts';
	import Seo from '#lib/components/Seo.svelte';
	import StudioCampaign from '#lib/components/landing/StudioCampaign.svelte';
	import LayerScrubber from '#lib/components/landing/LayerScrubber.svelte';
	import ReelShelf from '#lib/components/landing/ReelShelf.svelte';
	import StudioRange from '#lib/components/landing/StudioRange.svelte';
	import { desktopApp } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';

	const INSTALL_HREF = '/desktop/download';

	// Until Desktop 1.0 this address was the engine's page, and links to its
	// sections are still out there (as is /photoshop#…, which redirects here).
	// Those sections live on /engine now, under the same ids.
	const ENGINE_SECTIONS = new Set(['how', 'edit-flow', 'process', 'gimp', 'limits']);
	onMount(() => {
		const id = location.hash.slice(1);
		if (ENGINE_SECTIONS.has(id) && !document.getElementById(id)) location.replace(`/engine#${id}`);
	});

	// What the app does, one card per part of it, in the order of its sidebar.
	const parts = [
		{
			title: 'Chat',
			body: 'Ask for an edit in plain words. Attach a photo, or name one in your working folder. Plan talks it through first; Edit just does it.'
		},
		{
			title: 'Your AI, your choice',
			body: 'Add a key from Anthropic, OpenAI, Google Gemini or OpenRouter, any OpenAI-compatible service, or run a model on your own computer with Ollama. Switch models mid-chat.'
		},
		{
			title: 'Your other AI apps',
			body: 'Settings → AI apps sets up Claude Desktop, Claude Code and Cursor to edit through the app in one click. Stop using Editmamei Desktop there, or uninstall it on Windows, and they get back the setup they had.'
		},
		{
			title: 'A working folder',
			body: 'Pick the folder your photos live in. Inside it, the AI reads files without asking; anything outside it always asks you first.'
		},
		{
			title: 'Editmamei Connect',
			body: 'Link your Connect account, and the photos you edited from your phone open in your editor, layers and all.'
		},
		{
			title: 'Updates and help, inside',
			body: 'Check for updates installs new versions of the app and the Editmamei engine inside it. Report a problem sends us what went wrong, from inside the app.'
		}
	];

	const pro = [
		{
			title: 'Mindsets',
			body: 'Twelve built in, and a builder for your own. Your AI plans each edit the way that kind of photographer would.'
		},
		{
			title: 'Photo sets and batches',
			body: 'Edit one hero photo and the rest of the trip follows it, or run the same crop, resize and export across a folder.'
		},
		{
			title: 'Layouts and graphics',
			body: 'Posters, title cards, social posts and ads in every size, built in Photoshop or GIMP as named layers. In Photoshop, text comes in as live type wherever it can.'
		},
		{
			title: 'Video',
			body: 'Any video you can describe: an ad, a launch reel, a title sequence, a photo story. Reels up to 45 seconds, wide video up to 90, up to 4K, rendered on your computer.'
		},
		{
			title: 'Music and sound',
			body: 'Music beds, jingles and sound effects up to 3 minutes, written note by note and played on recorded instruments or synthesizers, then evened out for loudness. Mix up to eight tracks under a video.'
		}
	];

	// Checked against /privacy (the Editmamei Desktop section).
	const facts = [
		{
			title: 'The edit happens on your computer.',
			body: 'Photoshop or GIMP does every step on the full-size photo, with its own tools. Nothing is redrawn.'
		},
		{
			title: 'Your AI model sees what you send it.',
			body: 'With a cloud provider, your messages and small previews go to that provider. With Ollama, the chat stays on your computer. You can switch previews off.'
		},
		{
			title: 'Your photos stay with you.',
			body: 'Editmamei receives your photos or previews only if you choose Editmamei AI for the chat, or attach a picture of the app window to a problem report. The app sends content-free usage data you can turn off, checks for updates when you ask, and with Pro checks its license.'
		}
	];

	const systems = [
		['Windows', '10 or 11, 64-bit'],
		['Mac', 'Apple Silicon or Intel, macOS 13.5 or later'],
		['Linux', 'Ubuntu 22.04+, Debian 12+, recent Fedora or NixOS; x86-64 or ARM64'],
		['Editor', 'Photoshop 2026 or later, or GIMP 3.2 (free). On Linux, GIMP 3.2 or later.']
	];
</script>

<Seo
	title="Editmamei Desktop: your AI, working in Photoshop and GIMP"
	description="An app for Windows, Mac and Linux: your AI edits photos in Photoshop or GIMP, then makes the layouts, video and sound. Free; Pro adds the design tools."
	path="/desktop"
	schema={[desktopApp]}
/>

<!-- Hero -->
<section class="lp-stage lp-grain overflow-hidden" aria-labelledby="desktop-title">
	<div
		class="pointer-events-none absolute inset-0 -z-[1]"
		style="background: radial-gradient(45% 55% at 72% 45%, rgba(206,255,140,0.12), transparent 70%);"
		aria-hidden="true"
	></div>
	<div
		class="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,10fr)_minmax(0,13fr)] lg:pt-20 lg:pb-24"
	>
		<div>
			<p class="lp-eyebrow flex items-center gap-2 text-accent">
				<ProductIcon id="desktop" class="size-4" /> Editmamei Desktop
			</p>
			<h1
				id="desktop-title"
				class="mt-4 text-[clamp(2.6rem,5vw,4.3rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[#f7f4ec]"
			>
				Your AI, working in your Photoshop<span class="text-accent">.</span>
			</h1>
			<p class="mt-6 max-w-[31em] text-lg leading-relaxed text-[#c3d2cb] md:text-xl">
				An app for Windows, Mac and Linux. Tell it what you want and your AI does it in Photoshop or
				GIMP, step by step, in layers you can keep editing by hand. With Pro it makes the rest too:
				the ads, the video and the music under it.
			</p>
			<div class="mt-9 flex flex-col gap-3 sm:flex-row">
				<a
					href={INSTALL_HREF}
					data-tracked
					onclick={() => track('desktop-hero-download')}
					class="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-accent px-7 text-[17px] font-bold text-brand-deep shadow-[0_10px_40px_-12px_rgba(206,255,140,0.55)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
					><InstallLabel /> <span aria-hidden="true">→</span></a
				>
				<a
					href="#pro"
					class="inline-flex min-h-13 items-center justify-center rounded-2xl border-[1.5px] border-accent/40 px-7 text-[17px] font-bold text-white transition-colors hover:bg-brand-light"
					>What Pro adds</a
				>
			</div>
			<p class="mt-5 text-[14px] text-[#a9bcb4]">
				Free. Pro from {price('pro-monthly')} a month, with a 7-day trial.
			</p>
		</div>
		<AppWindow />
	</div>
</section>

<ProductLinks product={desktopNav} class="pb-10 md:pb-14" />

<CompareLens />

<!-- The parts of the app -->
<section id="app" class="bg-cream px-4 py-24 md:py-28" aria-labelledby="parts-title">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-[42rem]">
			<p class="lp-eyebrow text-terracotta-ink">In the app</p>
			<h2 id="parts-title" class="lp-h2 lp-rise mt-4 text-brand" use:reveal>
				<span><span>Everything between</span></span>
				<span><span>you and the edit.</span></span>
			</h2>
			<p class="mt-6 text-lg leading-relaxed text-neutral-700">
				The app brings the Editmamei engine with it, finds your editor and keeps both up to date.
				You talk; it handles the wiring.
			</p>
		</div>
		<div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each parts as p (p.title)}
				<div class="rounded-[20px] bg-white p-6 ring-1 ring-brand/10">
					<p class="text-lg font-bold text-brand">{p.title}</p>
					<p class="mt-2 leading-relaxed text-neutral-700">{p.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<StudioCampaign />

<StudioRange />

<ReelShelf />

<LayerScrubber />

<!-- Mindsets -->
<section
	id="mindsets"
	class="scroll-mt-16 bg-brand-deep px-4 py-24 text-paper md:py-32"
	aria-labelledby="mindsets-title"
>
	<div class="mx-auto max-w-6xl">
		<div class="max-w-[44rem]">
			<p class="lp-eyebrow flex items-center gap-2.5 text-accent">
				Mindsets
				<span class="rounded-full bg-accent px-2 py-0.5 text-[11px] tracking-normal text-brand-deep"
					>PRO</span
				>
			</p>
			<h2 id="mindsets-title" class="lp-h2 lp-rise mt-4" use:reveal>
				<span><span>Twelve ways of seeing.</span></span>
				<span><span>Then yours.</span></span>
			</h2>
			<p class="mt-6 text-lg leading-relaxed text-[#c9d8d1]">
				Each mindset knows what it looks at first, where the light should go and what to leave
				alone. Your AI plans the edit with it, does it, then checks the result against it. Answer a
				few questions in the builder and the app makes one that edits the way you do.
			</p>
		</div>
		<div class="mt-14"><MindsetGallery tone="dark" /></div>
		<p class="mt-10 text-[15px] text-[#a9bcb4]">
			On the free plan you can look through every mindset and try the builder; planning and editing
			with them is Pro.
		</p>
	</div>
</section>

<!-- Pro -->
<section id="pro" class="scroll-mt-16 bg-cream px-4 py-24 md:py-28" aria-labelledby="pro-title">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
			<div>
				<p class="lp-eyebrow text-terracotta-ink">Editmamei Pro</p>
				<h2 id="pro-title" class="lp-h2 lp-rise mt-4 text-brand" use:reveal>
					<span><span>More than</span></span>
					<span><span>one photo.</span></span>
				</h2>
				<p class="mt-6 text-lg leading-relaxed text-neutral-700">
					Free covers the editing itself, Camera Raw included. Pro is for whole shoots, your own way
					of editing, and everything you make beyond the photo: layouts, video and sound.
				</p>
				<p class="mt-6 text-[17px] text-brand">
					<strong class="text-2xl">{price('pro-monthly')}</strong> a month (early-adopter rate),
					{price('pro-annual')} a year, or {price('pro-lifetime')} once. One subscription covers Desktop
					and the Engine.
				</p>
				<div class="mt-8 flex flex-wrap gap-3">
					<a
						href="/desktop/pricing"
						class="inline-flex min-h-12 items-center rounded-2xl bg-brand px-6 text-[16px] font-bold text-white transition-colors hover:bg-brand-light"
						>See pricing</a
					>
					<a
						href="/desktop/activate"
						class="inline-flex min-h-12 items-center rounded-2xl px-4 text-[16px] font-semibold text-brand underline underline-offset-4"
						>Have a key? Activate Pro</a
					>
				</div>
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				{#each pro as p, i (p.title)}
					<div
						class="rounded-[20px] bg-white p-6 ring-1 ring-brand/10 {i === pro.length - 1 &&
						pro.length % 2
							? 'sm:col-span-2'
							: ''}"
					>
						<p class="flex items-center gap-2 text-lg font-bold text-brand">
							{p.title}
							<span
								class="rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-brand-deep"
								>PRO</span
							>
						</p>
						<p class="mt-2 leading-relaxed text-neutral-700">{p.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<BatchWall />

<!-- Privacy, in three lines -->
<section class="bg-paper px-4 py-24 md:py-28" aria-labelledby="facts-title">
	<div class="mx-auto max-w-6xl">
		<p class="lp-eyebrow text-terracotta-ink">Where things go</p>
		<h2 id="facts-title" class="lp-h2 lp-rise mt-4 max-w-[18ch] text-brand" use:reveal>
			<span><span>Your photo stays</span></span>
			<span><span>on your computer.</span></span>
		</h2>
		<div class="mt-12 grid gap-8 md:grid-cols-3">
			{#each facts as f (f.title)}
				<div class="border-t-2 border-brand/15 pt-5">
					<p class="text-lg font-bold text-brand">{f.title}</p>
					<p class="mt-2 leading-relaxed text-neutral-700">{f.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-[15px] text-neutral-600">
			The details are on the <a
				href="/privacy"
				class="font-semibold text-brand underline underline-offset-2">privacy page</a
			>.
		</p>
	</div>
</section>

<!-- What you need, then the install line -->
<section
	id="install"
	class="scroll-mt-16 bg-brand-deep px-4 py-24 text-paper md:py-28"
	aria-labelledby="need-title"
>
	<div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
		<div>
			<p class="lp-eyebrow text-accent">What you need</p>
			<h2 id="need-title" class="lp-h2 mt-4">A computer and an editor.</h2>
			<dl class="mt-10 grid grid-cols-[84px_1fr] gap-x-5 gap-y-4 text-[16px] leading-snug">
				{#each systems as [k, v] (k)}
					<dt class="text-[#9fb5ac]">{k}</dt>
					<dd>{v}</dd>
				{/each}
			</dl>
		</div>
		<div class="rounded-[24px] bg-[#163d35] p-8 ring-2 ring-accent/60 md:p-10">
			<p class="text-2xl font-bold tracking-[-0.02em]">One line installs it.</p>
			<p class="mt-3 leading-relaxed text-[#c9d8d1]">
				Paste it into PowerShell or Terminal. It downloads the app, checks its fingerprint and opens
				it, with no download warning to click through. npm works too.
			</p>
			<a
				href={INSTALL_HREF}
				data-tracked
				onclick={() => track('desktop-install-download')}
				class="mt-7 inline-flex min-h-13 items-center gap-2 rounded-2xl bg-accent px-7 text-[17px] font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
				><InstallLabel computer="Get the install line" /> <span aria-hidden="true">→</span></a
			>
		</div>
	</div>
</section>

<!-- The other two ways in -->
<section class="bg-paper px-4 py-20" aria-label="Other ways to use Editmamei">
	<div class="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
		<a
			href="/connect"
			class="group flex items-start gap-4 rounded-[20px] bg-white p-6 ring-1 ring-brand/10 transition-shadow hover:ring-brand/30"
		>
			<span class="grid size-11 flex-none place-items-center rounded-xl bg-brand text-accent"
				><ProductIcon id="connect" class="size-6" /></span
			>
			<span>
				<span class="block text-lg font-bold text-brand">No editor, or on your phone?</span>
				<span class="mt-1 block leading-relaxed text-neutral-700"
					>Editmamei Connect edits on our server, from Claude, ChatGPT and other apps.</span
				>
			</span>
		</a>
		<a
			href="/engine"
			class="group flex items-start gap-4 rounded-[20px] bg-white p-6 ring-1 ring-brand/10 transition-shadow hover:ring-brand/30"
		>
			<span
				class="grid size-11 flex-none place-items-center rounded-xl bg-cream text-brand ring-1 ring-brand/15"
				><ProductIcon id="engine" class="size-6" /></span
			>
			<span>
				<span class="block text-lg font-bold text-brand">Only want the MCP server?</span>
				<span class="mt-1 block leading-relaxed text-neutral-700"
					>Editmamei Engine adds the same editing tools to Claude Code, Cursor and other MCP apps,
					with no app around them.</span
				>
			</span>
		</a>
	</div>
</section>
