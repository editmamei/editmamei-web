<script lang="ts">
	import Sentences from '#lib/components/Sentences.svelte';
	import { onMount } from 'svelte';
	import AppWindow from '#lib/components/landing/AppWindow.svelte';
	import CompareLens from '#lib/components/landing/CompareLens.svelte';
	import MindsetGallery from '#lib/components/landing/MindsetGallery.svelte';
	import ExpertTile from '#lib/components/ExpertTile.svelte';
	import type { Expert } from '#lib/components/ExpertIcon.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import StudioCampaign from '#lib/components/landing/StudioCampaign.svelte';
	import ReelShelf from '#lib/components/landing/ReelShelf.svelte';
	import { desktopApp } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { column, heading, lead, outline, solid, textLink } from '#lib/ui.ts';

	// The app's page, in the home page's format: what it is, that it edits and does not
	// redraw, what it makes, the mindsets, what is free and what is Pro, then the install.
	const INSTALL_HREF = '/desktop/download';

	// Until Desktop 1.0 this address was the engine's page, and links to its
	// sections are still out there (as is /photoshop#…, which redirects here).
	// Those sections live on /engine now, under the same ids.
	const ENGINE_SECTIONS = new Set(['how', 'edit-flow', 'process', 'gimp', 'limits']);
	onMount(() => {
		const id = location.hash.slice(1);
		if (ENGINE_SECTIONS.has(id) && !document.getElementById(id)) location.replace(`/engine#${id}`);
	});

	// Who does what, with no word on plans: the lists after it say what each plan does.
	const team: { expert: Expert; what: string }[] = [
		{ expert: 'director', what: 'Picks the look and plans the edit.' },
		{ expert: 'retoucher', what: 'Removes what shouldn’t be there, and repairs what should.' },
		{ expert: 'colorist', what: 'Sets the light and color, in layers.' },
		{
			expert: 'critic',
			what: 'Checks the result against what you asked for, and says what to fix.'
		},
		{ expert: 'designer', what: 'Lays out posters, cards and ads.' },
		{ expert: 'filmmaker', what: 'Makes reels, titles and video ads.' },
		{ expert: 'composer', what: 'Writes the music and sound effects.' },
		{ expert: 'producer', what: 'Gives a whole set of photos one look.' }
	];

	const free = [
		'Light, color and Camera Raw',
		'Selections and masks',
		'Retouching and removing things, in Photoshop and PhotoCraft',
		'New skies, in Photoshop',
		'Design with text and layer styles, and shapes in Photoshop and PhotoCraft',
		'A checklist for every edit, checked again when you save',
		'The app’s chat, with any AI model you pick'
	];
	const pro = [
		[
			'Mindsets',
			'Twelve ways to plan a photo edit and four for designs, and a builder for your own. The critic holds the result to that style and corrects small slips.'
		],
		[
			'Whole shoots',
			'Edit one photo, and up to 19 more follow its look. From Claude Code, Cursor or Claude Desktop, run one job on a whole folder.'
		],
		[
			'Finished layouts',
			'Posters, title cards, social posts and ads laid out for you in every size, in layers.'
		],
		['Video', 'Reels up to 45 seconds and wide video up to 90, in up to 4K.'],
		['Sound', 'Music, jingles and effects up to 3 minutes, mixed under your video.'],
		[
			'Remote control',
			'Edit the photos on this computer from your phone. Needs Windows or a Mac, with Photoshop or PhotoCraft.'
		]
	];

	// Checked against /privacy (the Editmamei Desktop section).
	const yours = [
		{
			title: 'Your computer',
			body: 'The work happens there, on the full-size photo, and we don’t get a copy unless you send one to your account. Photoshop’s own generative tools use Adobe’s servers, and Editmamei asks you first.'
		},
		{
			title: 'Your AI',
			body: 'Sign in to your Editmamei account and the chat is ready, with Editmamei AI, paid with your credits, and no key to paste. Or use a key from Anthropic, OpenAI, Google Gemini or OpenRouter, or a model on your own computer with Ollama. It’s separate from Pro. A cloud provider sees your messages, what you attach, previews, and details such as file names and where a photo was taken. You can switch the previews off. If you use Editmamei AI, that provider is us.'
		},
		{
			title: 'Your files',
			body: 'Pick the folder you work in. The AI reads files there without asking, and asks you before it opens anything else.'
		},
		{
			title: 'Your other AI apps',
			body: 'Set up Claude Desktop, Claude Code, Cursor or the ChatGPT desktop app in one click, and they get the same tools.'
		}
	];

	const systems = [
		['Windows', '10 or 11, 64-bit'],
		['Mac', 'Apple Silicon or Intel, macOS 13.5 or later'],
		[
			'Linux',
			'Ubuntu 22.04+, Debian 12+, recent Fedora; x86-64 or ARM64. NixOS has its own package'
		],
		[
			'For photos',
			'Photoshop 2026 or later, or GIMP 3.2 or PhotoCraft, which are both free. On Linux, GIMP or PhotoCraft.'
		]
	];
</script>

<Seo
	title="Editmamei Desktop: your AI in Photoshop, GIMP and PhotoCraft"
	description="The app for Windows, Mac and Linux. Your AI edits and designs in Photoshop, GIMP or PhotoCraft for free. Pro adds video, sound and layouts for $10 a month."
	path="/desktop"
	image="/og/desktop-4.jpg"
	imageAlt="Editmamei Desktop: your AI design team, on your computer. Beside it, a photo of a cyclist on a coast road and the billboard made from it."
	schema={[desktopApp]}
/>

<div class="bg-paper text-brand">
	<!-- The first screen, then the app itself -->
	<section class="{column} pt-12 pb-10 md:pt-20 md:pb-0" aria-labelledby="desktop-title">
		<div class="flex flex-col items-center text-center">
			<p class="text-copy font-bold text-brand/75">Editmamei Desktop</p>
			<h1
				id="desktop-title"
				class="mt-3 max-w-[58rem] text-display font-[780] text-balance md:mt-4"
			>
				Your AI design team, on your computer.
			</h1>
			<p class="mt-5 max-w-[42rem] text-lead text-balance text-brand/85 md:mt-7">
				Say what you need in your own words. The app does the work with the Photoshop, GIMP or
				PhotoCraft you already have, and gives you a file you can keep changing by hand.
			</p>
			<div class="mt-7 flex w-full flex-col items-center justify-center gap-3 md:mt-9 md:flex-row">
				<a
					href={INSTALL_HREF}
					data-tracked
					onclick={() => track('desktop-hero-download')}
					class={solid}>Install free</a
				>
				<a href="#team" class={outline}>Who’s on the team</a>
			</div>
			<p class="mt-5 text-copy text-balance text-brand/75">
				For Windows, Mac and Linux. Free, and Pro is {price('pro-monthly')} a month with a 7-day trial.
			</p>
		</div>
		<div class="mx-auto mt-12 max-w-[60rem] md:mt-16"><AppWindow /></div>
	</section>

	<!-- Folded sections keep their ids here, so older links land on the part that covers them. -->
	<span id="layers"></span>
	<CompareLens />

	<span id="studio-range"></span><span id="layouts"></span><span id="video"></span><span id="sound"
	></span>
	<StudioCampaign />

	<!-- Mindsets -->
	<section id="mindsets" class="scroll-mt-16 py-16 md:py-32" aria-labelledby="mindsets-title">
		<div class={column}>
			<h2 id="mindsets-title" class={heading}>Pick a mindset, or make your own.</h2>
			<p class={lead}>
				A mindset is a way to edit a photo: what to look at first, where the light should go and
				what to leave alone. The edit is planned that way, and the result is measured against the
				plan.
			</p>
			<div class="mt-8 md:mt-13"><MindsetGallery /></div>
			<p class="mt-8 text-fine text-brand/75">
				You can look through them for free. Editing with them, and making your own, is Pro.
			</p>
		</div>
	</section>

	<ReelShelf />

	<section id="team" class="scroll-mt-16 pt-16 md:pt-32" aria-labelledby="team-title">
		<div class={column}>
			<h2 id="team-title" class={heading}>Meet the team.</h2>
			<ul class="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 md:mt-13 lg:grid-cols-4 lg:gap-y-10">
				{#each team as { expert, what } (expert)}
					<li class="flex gap-4 lg:flex-col">
						<ExpertTile {expert} class="size-16" />
						<div>
							<h3 class="text-card font-bold">The {expert}</h3>
							<p class="mt-1 text-copy text-brand/85">{what}</p>
						</div>
					</li>
				{/each}
			</ul>
			<p class="mt-8 max-w-[46rem] text-copy text-brand/85 md:mt-10">
				Set how each one works: how strong the edits are, how strict the critic is, your usual fonts
				and colors. What you ask for always comes first.
			</p>
		</div>
	</section>

	<!-- What is free, and what Pro adds -->
	<section id="pro" class="scroll-mt-16 py-16 md:py-32" aria-labelledby="pro-title">
		<div class={column}>
			<h2 id="pro-title" class={heading}>
				<Sentences text="Photos and design are free. Pro adds the rest." />
			</h2>
			<div class="mt-8 grid gap-10 md:mt-13 lg:grid-cols-[2fr_3fr] lg:gap-16">
				<div class="border-t-2 border-brand pt-5">
					<h3 class="text-card font-bold">Free</h3>
					<ul class="mt-4 grid gap-2.5 text-copy text-brand/85">
						{#each free as item (item)}<li>{item}</li>{/each}
					</ul>
				</div>
				<div class="border-t-2 border-brand pt-5">
					<h3 class="text-card font-bold">Pro, {price('pro-monthly')} a month</h3>
					<dl class="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
						{#each pro as [name, what] (name)}
							<div>
								<dt class="text-copy font-bold">{name}</dt>
								<dd class="mt-1 text-copy text-brand/85">{what}</dd>
							</div>
						{/each}
					</dl>
					<p class="mt-6 text-copy text-brand/85">
						Everything in Free, with a 7-day trial. Or {price('pro-annual')} a year.
					</p>
					<p class="mt-3 text-copy text-brand/85">
						<a href="/pricing#pro-plus" class={textLink}
							>Pro Plus, {price('pro-plus-monthly')} a month</a
						>, has everything in Pro, with credits every month and photo storage.
					</p>
				</div>
			</div>
			<p class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-copy">
				<a href="/pricing#pro" class={outline}>See pricing</a>
				<a href="/desktop/activate" class="inline-flex min-h-11 items-center {textLink}"
					>Have a key? Activate Pro</a
				>
				<a href="/desktop/remote" class="inline-flex min-h-11 items-center {textLink}"
					>How Remote control works</a
				>
			</p>
		</div>
	</section>

	<!-- What stays yours -->
	<section id="app" class="scroll-mt-16 bg-accent text-brand-deep" aria-labelledby="yours-title">
		<div class="{column} py-16 md:py-32">
			<h2 id="yours-title" class="max-w-[60rem] text-display font-[780] text-balance">
				<Sentences text="Your computer. Your AI. Your files." />
			</h2>
			<div class="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
				{#each yours as y (y.title)}
					<div class="border-t-2 border-brand-deep pt-4">
						<h3 class="text-card font-bold">{y.title}</h3>
						<p class="mt-2 text-copy">{y.body}</p>
					</div>
				{/each}
			</div>
			<p class="mt-8 text-copy">
				What the app sends, and how to turn it off, is on the
				<a href="/privacy" class="font-semibold underline underline-offset-4">privacy page</a>.
			</p>
		</div>
	</section>

	<!-- Install -->
	<section id="install" class="{column} scroll-mt-16 py-16 md:py-32" aria-labelledby="need-title">
		<div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
			<div>
				<h2 id="need-title" class={heading}>One line installs it.</h2>
				<p class={lead}>
					Copy it, paste it into PowerShell or Terminal, and it installs. We show you where. The app
					is free. Its chat can use Editmamei AI, paid with credits, a provider that bills you, or a
					free model on your computer.
				</p>
				<a
					href={INSTALL_HREF}
					data-tracked
					onclick={() => track('desktop-install-download')}
					class="{solid} mt-7">Install free</a
				>
			</div>
			<dl class="grid content-start gap-y-4 text-copy">
				{#each systems as [k, v] (k)}
					<div class="grid gap-x-5 border-t border-brand/20 pt-4 sm:grid-cols-[8rem_1fr]">
						<dt class="font-bold">{k}</dt>
						<dd class="text-brand/85">{v}</dd>
					</div>
				{/each}
			</dl>
		</div>
		<p class="mt-12 max-w-[46rem] text-copy text-brand/85 md:mt-16">
			On your phone, or without Photoshop, GIMP or PhotoCraft?
			<a href="/connect" class={textLink}>Editmamei Connect</a> edits photos in the AI app you
			already use. Only want the MCP server? That’s the
			<a href="/engine" class={textLink}>Editmamei Engine</a>.
		</p>
	</section>
</div>
