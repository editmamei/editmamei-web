<script lang="ts">
	import '#lib/components/landing/landing.css';
	import AppWindow from '#lib/components/landing/AppWindow.svelte';
	import BatchWall from '#lib/components/landing/BatchWall.svelte';
	import CompareLens from '#lib/components/landing/CompareLens.svelte';
	import ConversationBuild from '#lib/components/landing/ConversationBuild.svelte';
	import HeroStage from '#lib/components/landing/HeroStage.svelte';
	import MindsetGallery from '#lib/components/landing/MindsetGallery.svelte';
	import ProductIcon from '#lib/components/ProductIcon.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import StudioCampaign from '#lib/components/landing/StudioCampaign.svelte';
	import ReelShelf from '#lib/components/landing/ReelShelf.svelte';
	import StudioRange from '#lib/components/landing/StudioRange.svelte';
	import { connectApp, desktopApp, faqPage } from '#lib/seo/schema.ts';
	import { homeMindsetIds } from '#lib/content/mindsets.ts';
	import { price } from '#lib/pricing/price.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import type { ProductId } from '#lib/content/surfaces.ts';

	// Desktop is the front door: the hero and the closing band send people to its
	// download page. Every way-in click is counted by product and by where on the
	// page it was made, so the split of interest can be read directly.
	const DOWNLOAD_HREF = '/desktop/download';
	const CONNECT_HREF = '/connect';
	const fork = (product: ProductId, where: string) => () => track(`fork-${product}-${where}`);

	const appPoints = [
		{
			title: 'Chat with the AI you choose',
			body: 'Bring a key from Anthropic, OpenAI, Google Gemini or OpenRouter, or run a model on your own computer with Ollama.'
		},
		{
			title: 'Or keep the AI app you use',
			body: 'One click sets up Claude Desktop, Claude Code and Cursor to edit through the app, and puts them back if you remove it.'
		},
		{
			title: 'Photos, layouts, video and sound',
			body: 'Edits and layouts land in Photoshop or GIMP as layers you can change by hand. Video and music render on your computer.'
		}
	];

	const ways: {
		id: ProductId;
		name: string;
		where: string;
		facts: [string, string][];
		cta: string;
		href: string;
	}[] = [
		{
			id: 'desktop',
			name: 'Editmamei Desktop',
			where: 'The app, on your computer',
			facts: [
				['Edits in', 'Photoshop or GIMP, on your computer'],
				['AI', 'Its own chat with the model you choose, or your AI app'],
				['You get', 'A layered file you can keep editing by hand'],
				['Price', 'Free. Pro adds mindsets, whole shoots, layouts, video and sound.']
			],
			cta: 'Download Desktop',
			href: DOWNLOAD_HREF
		},
		{
			id: 'connect',
			name: 'Editmamei Connect',
			where: 'From any device, nothing to install',
			facts: [
				['Edits in', "Editmamei's editor, on our server"],
				['AI', 'Claude, ChatGPT and other apps that add connectors'],
				['You get', 'The finished photo, or a layered PSD'],
				['Price', `150 free credits to start, then packs from ${price('connect-pack-750')}`]
			],
			cta: 'See Connect',
			href: CONNECT_HREF
		},
		{
			id: 'engine',
			name: 'Editmamei Engine',
			where: 'The MCP server on its own',
			facts: [
				['Edits in', 'Photoshop or GIMP, on your computer'],
				['AI', 'Claude Code, Cursor and other MCP apps'],
				['You get', 'The same editing tools, with no app around them'],
				['Price', 'Free. The same Pro subscription unlocks Pro.']
			],
			cta: 'See Engine',
			href: '/engine'
		}
	];

	const faqs = [
		{
			q: 'Is it only for photos?',
			a: 'No. Photo editing is where most people start, but with Pro your AI also lays out posters, social posts and ads as real layers, makes videos from reels to wide spots, and writes music and sound effects for them. All of it happens in Editmamei Desktop, on your computer.'
		},
		{
			q: 'Do I need Photoshop?',
			a: 'No. Editmamei Desktop works with Photoshop 2026 or later, or with GIMP 3.2, which is free. Connect needs no editor at all: it edits on Editmamei’s server.'
		},
		{
			q: 'What does it cost?',
			a: `Editmamei Desktop is free, Camera Raw included. Pro adds mindsets, photo sets edited as one, whole-folder batches, and the design tools for layouts, video and music, for ${price('pro-monthly')} a month (early-adopter rate), ${price('pro-annual')} a year, or ${price('pro-lifetime')} once. Connect starts you with 150 free credits, plus up to 50 more each month on your sign-up date; after that, credit packs start at ${price('connect-pack-750')}.`
		},
		{
			q: 'Which AI does it use?',
			a: 'The one you choose. The app’s chat works with a key from Anthropic, OpenAI, Google Gemini or OpenRouter, or a model on your own computer through Ollama. It can also set up Claude Desktop, Claude Code and Cursor to use it. Connect works in apps that add connectors, like Claude and ChatGPT.'
		},
		{
			q: 'Do my photos leave my computer?',
			a: 'With Desktop, the edit happens in your editor on your computer, and your photos never come to us. Your AI model sees small previews so it can check its work, and you can switch previews off. With Connect, your photo goes to Editmamei’s server and is deleted 24 hours after upload.'
		}
	];
</script>

<Seo
	title="Editmamei Design Studio · Your AI in Photoshop and GIMP"
	description="Your AI edits the real photo in Photoshop or GIMP, then lays out the ads, makes the video and writes the music. Editmamei Desktop, free on Windows, Mac, Linux."
	path="/"
	schema={[desktopApp, connectApp, faqPage(faqs)]}
/>

<HeroStage desktopHref={DOWNLOAD_HREF} connectHref={CONNECT_HREF} />

<CompareLens />

<StudioCampaign />

<StudioRange />

<ReelShelf />

<!-- The app -->
<section
	id="app"
	class="relative isolate overflow-hidden bg-brand-deep px-4 py-24 text-paper md:py-32"
	aria-labelledby="app-title"
>
	<div
		class="pointer-events-none absolute inset-0 -z-10"
		style="background: radial-gradient(50% 45% at 80% 20%, rgba(206,255,140,0.12), transparent 70%), radial-gradient(40% 50% at 10% 90%, rgba(255,128,64,0.07), transparent 70%);"
		aria-hidden="true"
	></div>
	<div
		class="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,10fr)_minmax(0,13fr)] lg:gap-16"
	>
		<div>
			<p class="lp-eyebrow text-accent">Editmamei Desktop</p>
			<h2 id="app-title" class="lp-h2 lp-rise mt-4" use:reveal>
				<span><span>One app between</span></span>
				<span><span>your AI and your editor.</span></span>
			</h2>
			<p class="mt-6 max-w-[34em] text-lg leading-relaxed text-[#c9d8d1]">
				Install it once. It brings everything it needs, finds Photoshop or GIMP, and gives your AI
				the tools to use them.
			</p>
			<ul class="mt-10 grid gap-7">
				{#each appPoints as p (p.title)}
					<li class="border-l-2 border-accent/60 pl-5">
						<p class="text-lg font-bold text-[#f7f4ec]">{p.title}</p>
						<p class="mt-1.5 leading-relaxed text-[#b9c9c2]">{p.body}</p>
					</li>
				{/each}
			</ul>
			<a
				href="/desktop"
				data-track="home-app-see-desktop-clicked"
				class="mt-10 inline-flex min-h-12 items-center gap-2 rounded-2xl border-[1.5px] border-accent/50 px-6 text-[16px] font-bold text-white transition-colors hover:bg-brand-light"
				>See what’s in the app <span aria-hidden="true">→</span></a
			>
		</div>
		<div class="lp-fade" use:reveal><AppWindow /></div>
	</div>
</section>

<!-- Mindsets -->
<section id="mindsets" class="bg-cream px-4 py-24 md:py-32" aria-labelledby="mindsets-title">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-[44rem]">
			<p class="lp-eyebrow flex items-center gap-2.5 text-terracotta-ink">
				Mindsets
				<span class="rounded-full bg-accent px-2 py-0.5 text-[11px] tracking-normal text-brand-deep"
					>PRO</span
				>
			</p>
			<h2 id="mindsets-title" class="lp-h2 lp-rise mt-4 text-brand" use:reveal>
				<span><span>Not a style.</span></span>
				<span><span>An editor.</span></span>
			</h2>
			<p class="mt-6 text-lg leading-relaxed text-neutral-700">
				A mindset is a way of seeing a photo: what to look at first, where the light should go, what
				to leave alone. Pick one, or build your own, and your AI plans the edit the way that kind of
				photographer would.
			</p>
		</div>
		<div class="mt-14">
			<MindsetGallery ids={homeMindsetIds} />
		</div>
		<p class="mt-10 text-[15px] text-neutral-600">
			Twelve built in, and you can build your own.
			<a
				href="/desktop#mindsets"
				class="font-semibold text-brand underline underline-offset-2"
				data-track="home-mindsets-see-all-clicked">See them all</a
			>.
		</p>
	</div>
</section>

<ConversationBuild />

<BatchWall />

<!-- Three ways in. `fork` and `install` stay as aliases so older links land here. -->
<section
	id="ways"
	class="relative isolate overflow-hidden bg-brand-deep px-4 pt-24 pb-28 text-paper md:pt-32 md:pb-36"
	aria-labelledby="ways-title"
>
	<span id="fork" class="block"></span>
	<span id="install" class="block"></span>
	<div
		class="pointer-events-none absolute inset-0 -z-10"
		style="background: radial-gradient(50% 40% at 50% 0%, rgba(206,255,140,0.14), transparent 70%), radial-gradient(40% 50% at 15% 80%, rgba(255,128,64,0.08), transparent 70%);"
		aria-hidden="true"
	></div>
	<div class="mx-auto max-w-6xl">
		<div class="text-center">
			<p class="lp-eyebrow text-accent">Three ways in</p>
			<h2 id="ways-title" class="lp-h2 lp-rise mt-4" use:reveal>
				<span><span>Start with the app.</span></span>
			</h2>
			<p class="mx-auto mt-5 max-w-[36em] text-lg text-[#c9d8d1] md:text-xl">
				Most people want Desktop. No editor, or on your phone? Connect edits on our server. Happy
				with the AI app you have? The Engine plugs straight into it.
			</p>
		</div>

		<div class="mt-16 grid gap-6 lg:grid-cols-[1.15fr_1fr_1fr]">
			{#each ways as w (w.id)}
				{@const lead = w.id === 'desktop'}
				<div
					class="relative flex flex-col rounded-[22px] p-7 {lead
						? 'bg-[#163d35] shadow-[0_30px_80px_-30px_rgba(206,255,140,0.35)] ring-2 ring-accent/70'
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
					<dl class="mt-7 grid grid-cols-[76px_1fr] gap-x-4 gap-y-3 text-[15px] leading-snug">
						{#each w.facts as [k, v] (k)}
							<dt class="text-[#9fb5ac]">{k}</dt>
							<dd>{v}</dd>
						{/each}
					</dl>
					<div class="mt-auto pt-8">
						<a
							href={w.href}
							data-tracked
							onclick={fork(w.id, 'cards')}
							class="flex min-h-12 items-center justify-center gap-2 rounded-2xl text-[16px] font-bold transition-transform hover:-translate-y-0.5 motion-reduce:transition-none {lead
								? 'bg-accent text-brand-deep'
								: 'border-[1.5px] border-accent/40 bg-brand text-white hover:bg-brand-light'}"
							>{w.cta} <span aria-hidden="true">→</span></a
						>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- First questions, then the way in once more. -->
<section class="bg-paper px-4 pt-24 pb-28" aria-labelledby="faq-title">
	<div class="mx-auto max-w-[860px]">
		<h2 id="faq-title" class="lp-h2 text-brand">Questions people ask first.</h2>
		<div class="mt-10 border-t border-[#ddd6c4]">
			{#each faqs as f, i (f.q)}
				<details class="group border-b border-[#ddd6c4] py-6" open={i === 0}>
					<summary
						class="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold text-brand md:text-2xl [&::-webkit-details-marker]:hidden"
					>
						{f.q}
						<span
							aria-hidden="true"
							class="grid size-9 flex-none place-items-center rounded-full border border-brand/20 text-xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
							>+</span
						>
					</summary>
					<p class="mt-4 max-w-[44em] text-[17px] leading-relaxed text-neutral-700">{f.a}</p>
				</details>
			{/each}
		</div>
		<p class="mt-6 text-[15px] text-neutral-600">
			More in the <a href="/faq" class="font-semibold text-brand underline underline-offset-2"
				>FAQ</a
			>
			and on the
			<a href="/pricing" class="font-semibold text-brand underline underline-offset-2"
				>pricing page</a
			>.
		</p>
	</div>

	<div
		class="lp-stage lp-grain mx-auto mt-24 max-w-6xl overflow-hidden rounded-[28px] px-6 py-16 text-center md:py-24"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-[1]"
			style="background: radial-gradient(45% 70% at 50% 120%, rgba(206,255,140,0.22), transparent 70%);"
			aria-hidden="true"
		></div>
		<h2 class="lp-h2 lp-rise text-[#f7f4ec]" use:reveal>
			<span><span>Start with a photo.</span></span>
			<span><span>Finish the campaign.</span></span>
		</h2>
		<div class="mt-10 flex flex-col-reverse justify-center gap-3 sm:flex-row">
			<a
				href={CONNECT_HREF}
				data-tracked
				onclick={fork('connect', 'footer')}
				class="inline-flex min-h-13 items-center justify-center rounded-2xl border-[1.5px] border-accent/50 bg-brand px-7 text-[17px] font-bold text-white shadow-[0_10px_40px_-14px_rgba(206,255,140,0.4)] transition-transform hover:-translate-y-0.5 hover:bg-brand-light motion-reduce:transition-none"
				>Edit from any device →</a
			>
			<a
				href={DOWNLOAD_HREF}
				data-tracked
				onclick={fork('desktop', 'footer')}
				class="inline-flex min-h-13 items-center justify-center rounded-2xl bg-accent px-7 text-[17px] font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
				>Download Editmamei Desktop →</a
			>
		</div>
	</div>
</section>
