<script lang="ts">
	import '#lib/components/landing/landing.css';
	import ConnectionDiagram from '#lib/components/desktop/ConnectionDiagram.svelte';
	import DesktopHero from '#lib/components/desktop/DesktopHero.svelte';
	import LayeredFile from '#lib/components/desktop/LayeredFile.svelte';
	import RequestCards from '#lib/components/desktop/RequestCards.svelte';
	import InstallSection from '#lib/components/InstallSection.svelte';
	import ProductLinks from '#lib/components/ProductLinks.svelte';
	import { engineNav } from '#lib/content/surfaces.ts';
	import Seo from '#lib/components/Seo.svelte';
	import { engineApp, desktopHeroVideo } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { toolCounts } from '#lib/content/tools/index.ts';
	import { photoshopFeatureFloor } from '#lib/content/photoshop-features.ts';
	import {
		GITHUB_GIMP_DOCS_URL as GIMP_GUIDE_URL,
		GITHUB_PHOTOCRAFT_DOCS_URL as PHOTOCRAFT_GUIDE_URL,
		PHOTOCRAFT_RELEASES_URL
	} from '#lib/links.ts';
	import { outline, outlineOnDark } from '#lib/ui.ts';

	// What travels where. Checked against /privacy and the public privacy doc.
	const facts = [
		{
			title: 'Edited on your computer',
			body: 'Photoshop, GIMP or PhotoCraft does every step, on the full-size photo, with its own tools. Nothing is redrawn.'
		},
		{
			title: 'Your AI sees small previews',
			body: "So it can check its own work, the same as dropping a photo into a chat. You can switch previews off in Editmamei's settings."
		},
		{
			title: 'Your photos never come to us',
			body: 'Editmamei never sends us your photos or previews. It sends content-free usage data, including which editing features are used, which you can turn off, checks for updates, and with Pro checks its license and asks us for Pro module updates.'
		}
	];

	const pro = [
		{
			title: 'Mindsets',
			body: 'Edits planned the way a kind of photographer would work, or the way you do.'
		},
		{
			title: 'Photo sets',
			body: 'Edit one hero photo, and the rest of the trip or event follows it.'
		},
		{
			title: 'Batch',
			body: 'The same crop, resize and export across a whole folder, in Photoshop, GIMP or PhotoCraft.'
		},
		{
			title: 'Graphics, videos and sound',
			body: 'Posters, short videos and soundtracks, plus warps and marking up the photo.'
		}
	];

	const GIMP_GUIDE_CUSTOM_PATH_URL = `${GIMP_GUIDE_URL}#pointing-at-a-custom-install`;
	const GIMP_GUIDE_PIN_EDITOR_URL = `${GIMP_GUIDE_URL}#pinning-the-editor`;
	const GIMP_DOWNLOAD_URL = 'https://www.gimp.org/downloads/';

	// GIMP, checked against docs/gimp.md (what it covers, and "What it can't do yet").
	const gimpFacts = [
		{
			title: 'Live filters, in a real .xcf',
			body: 'Adjustments and effects go on as GIMP’s own non-destructive filters. The AI can re-edit or remove any of them, and they are still live when you open the file in GIMP.'
		},
		{
			title: 'Previews instead of a window',
			body: 'With no GIMP window to watch, your AI shows rendered previews in the chat and checks its work with histograms and before/after comparisons.'
		},
		{
			title: 'Checkpoints instead of undo',
			body: 'With no GIMP window open there is no undo history, so a checkpoint saves the image with its live filters and restores it later. Save an .xcf for anything you want to keep.'
		}
	];
	const gimpNotYet = [
		'Healing, cloning and content-aware retouching.',
		'AI selection of a subject, sky or object. Selections are geometric, color-based or gradients.',
		'Step-by-step undo. Checkpoints take its place.',
		'Raw camera files without a raw plug-in in GIMP (darktable, RawTherapee or ART).'
	];

	// PhotoCraft, checked against docs/photocraft.md (the two ways to run it, and "What PhotoCraft does differently").
	const photocraftFacts = [
		{
			title: 'Layers you can reopen',
			body: 'Adjustments land as adjustment layers, effects as Smart Filters and masks as real layer masks, so you can open any step in PhotoCraft and change it by hand.'
		},
		{
			title: 'In its window or headless',
			body: 'Open PhotoCraft and allow AI agents, and every edit shows up in the window as it happens. Or leave it closed: Editmamei runs it in the background and you follow the edit through previews in the chat.'
		},
		{
			title: 'Brush strokes and healing',
			body: 'Your AI can paint a stroke with a brush, pencil, eraser, dodge, burn, sponge, blur, sharpen or smudge tool, and heal, clone or spot heal. Both run in PhotoCraft only.'
		}
	];
	const photocraftNotYet = [
		'Generative Remove and sky replacement, which are Photoshop features.',
		'A raw file’s own settings and presets. Raw files open, and develop works on a layer.',
		'Text set on an object, or warped text. Text goes where it is placed.',
		'Actions in a headless session. In the PhotoCraft window, Actions list and play.'
	];

	// Honest limits, checked against the public docs (faq.md, pro-features.md).
	const notYet = [
		{
			title: 'Lightroom',
			body: 'Editmamei works in Photoshop, GIMP and PhotoCraft. It does not drive Lightroom.'
		},
		{
			title: 'Photoshop Elements',
			body: 'Elements does not expose the scripting interface that full Photoshop does, so Editmamei cannot drive it.'
		},
		{
			title: 'Camera Raw’s local masks',
			body: 'The AI sets Camera Raw’s develop sliders, but cannot draw its local masks. When it develops a raw file, masks you made by hand in Camera Raw are carried through untouched.'
		},
		{
			title: 'Developing HEIC before it opens',
			body: 'HEIC photos open and edit as usual. Photoshop opens them by a route that never reads Camera Raw’s settings file, so a develop-before-open request for a HEIC is refused.'
		}
	];
</script>

<Seo
	title="Editmamei Engine: Photoshop, GIMP and PhotoCraft MCP server"
	description="Add Photoshop, GIMP and PhotoCraft to Claude Code, Cursor and other MCP apps. Your AI edits on your computer, in layers you can keep editing. Free, with Pro."
	path="/engine"
	image="/og/engine.jpg"
	imageAlt="Editmamei Engine: Photoshop, GIMP and PhotoCraft, inside the AI app you already use. A real session in Claude Desktop beside Photoshop."
	schema={[engineApp, desktopHeroVideo]}
/>

<DesktopHero />

<ProductLinks product={engineNav} />

<!-- Pointer to the app, which sets the Engine up for you. -->
<section class="bg-paper px-4 pt-3 pb-10 sm:pt-4 md:pb-14" aria-label="Editmamei Desktop">
	<div class="mx-auto max-w-[78rem]">
		<a
			href="/desktop"
			data-track="engine-desktop-card-clicked"
			class="group flex items-center justify-between gap-4 bg-white px-5 py-4 transition-colors hover:bg-sage sm:p-6"
		>
			<span>
				<span class="block text-copy font-bold text-brand">Want an app with its own chat?</span>
				<span class="mt-1 block text-copy text-brand/85"
					>Editmamei Desktop sets this up for you.</span
				>
			</span>
			<span
				aria-hidden="true"
				class="text-card text-brand transition-transform group-hover:translate-x-1">→</span
			>
		</a>
	</div>
</section>

<!-- How it works. `edit-flow` and `process` stay as aliases for older links. -->
<section
	id="how"
	class="relative scroll-mt-16 overflow-hidden bg-brand-deep px-4 py-16 text-paper md:px-10 md:py-28"
	aria-labelledby="how-title"
>
	<span id="edit-flow" class="block"></span>
	<span id="process" class="block"></span>
	<div class="mx-auto max-w-[78rem]">
		<div class="max-w-[42rem]">
			<h2 id="how-title" class="text-section font-[750] text-balance">
				Your photo stays on your computer.
			</h2>
			<p class="mt-4 text-lead text-paper/80 md:mt-5">
				Editmamei connects your AI app to the editor on your own machine. Your AI decides each step,
				Editmamei carries it out in Photoshop, GIMP or PhotoCraft, and a small preview comes back so
				your AI can see what changed.
			</p>
		</div>

		<div class="mt-14">
			<ConnectionDiagram />
			<p class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-fine text-paper/80">
				<span class="flex items-center gap-2"
					><span class="inline-block w-8 border-t-[3px] border-accent"></span>Stays on your computer</span
				>
				<span class="flex items-center gap-2"
					><span class="inline-block w-8 border-t-[3px] border-dashed border-[#ff9b70]"></span>Goes
					to the AI model</span
				>
			</p>
		</div>

		<div class="mt-14 grid gap-8 md:grid-cols-3">
			{#each facts as f (f.title)}
				<div>
					<h3 class="text-card font-bold text-white">{f.title}</h3>
					<p class="mt-2 text-copy text-paper/80">{f.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-fine text-paper/80">
			Every request is listed on the
			<a href="/privacy" class="font-semibold text-accent underline underline-offset-4"
				>privacy page</a
			>.
		</p>
	</div>
</section>

<RequestCards />

<LayeredFile />

<!-- What you need, with an honest word on time -->
<section class="bg-paper px-4 py-16 md:px-10 md:py-28" aria-labelledby="need-title">
	<div class="mx-auto max-w-[78rem]">
		<h2 id="need-title" class="text-section font-[750] text-balance text-brand">
			Three things, and a little patience.
		</h2>
		<div class="mt-12 grid gap-5 md:grid-cols-3">
			<div class="bg-white p-6">
				<h3 class="text-card font-bold">1. An editor</h3>
				<p class="mt-3 text-copy text-brand/85">
					Photoshop 2026 or later on Windows or macOS. Or
					<a href="#gimp" class="font-semibold text-brand underline underline-offset-4">GIMP 3.2</a
					>, which is free and also runs on Linux, or
					<a href="#photocraft" class="font-semibold text-brand underline underline-offset-4"
						>PhotoCraft</a
					>, which is free and open source.
				</p>
			</div>
			<div class="bg-white p-6">
				<h3 class="text-card font-bold">2. An AI app on your computer</h3>
				<p class="mt-3 text-copy text-brand/85">
					Claude Desktop, Cursor and VS Code install it in one click. The ChatGPT desktop app,
					Claude Code and other apps that support MCP, the standard way AI apps plug into other
					software, work too. Editmamei brings no chat model of its own, so edits use your AI app's
					plan.
				</p>
			</div>
			<div class="bg-white p-6">
				<h3 class="text-card font-bold">3. A few minutes</h3>
				<p class="mt-3 text-copy text-brand/85">
					A first edit takes a while: the three requests above took 4 to 8 minutes, because your AI
					looks, plans and checks at every step. With Pro, a look you've saved goes onto the next
					photo in a few steps.
				</p>
			</div>
		</div>
		<p class="mt-6 text-fine text-brand/85">
			Setting up a different AI app? The
			<a href="/photoshop-mcp-server" class="font-semibold text-brand underline underline-offset-4"
				>Photoshop MCP server setup</a
			>
			has the config for each one. Curious what an edit costs in usage?
			<a
				href="/blog/what-an-edit-costs"
				class="font-semibold text-brand underline underline-offset-4">We measured it</a
			>.
		</p>
	</div>
</section>

<!-- Free and Pro -->
<section class="bg-white px-4 py-16 md:px-10 md:py-28" aria-labelledby="pro-title">
	<div class="mx-auto max-w-[78rem]">
		<h2 id="pro-title" class="text-section font-[750] text-balance text-brand">
			Free for the edit. Pro for the whole shoot.
		</h2>
		<div class="mt-12 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
			<div class="flex flex-col bg-paper p-7">
				<div class="flex items-baseline justify-between gap-4">
					<h3 class="text-card font-bold text-brand">Free</h3>
					<span class="text-copy font-semibold text-brand">{price('free')}</span>
				</div>
				<p class="mt-4 mb-6 text-copy text-brand/85">
					More than {photoshopFeatureFloor} Photoshop features, plus GIMP and PhotoCraft: adjustment layers,
					masks, selections, Select Subject and Select Sky, sky replacement, retouching, filters and text.
					Enough for a full edit of any photo.
				</p>
				<a
					href="#install"
					data-tracked
					onclick={() => track('desktop-install-free')}
					class="{outline} mt-auto self-start">Install free</a
				>
			</div>
			<div class="bg-brand p-7 text-white">
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="text-card font-bold">Pro</h3>
					<span class="text-copy text-white/80"
						><span class="text-copy font-semibold text-white">{price('pro-monthly')}</span>/month or
						{price('pro-annual')}/year</span
					>
				</div>
				<p class="mt-4 text-copy text-white/85">
					Everything in Free, for when one photo turns into a whole shoot.
				</p>
				<ul class="mt-5 grid gap-4 sm:grid-cols-2">
					{#each pro as p (p.title)}
						<li>
							<p class="font-bold text-accent">{p.title}</p>
							<p class="mt-1 text-copy text-white/80">{p.body}</p>
						</li>
					{/each}
				</ul>
				<a
					href="/desktop/pricing"
					data-tracked
					onclick={() => track('desktop-pricing')}
					class="{outlineOnDark} mt-7">See Pro, with a 7-day trial</a
				>
			</div>
		</div>
		<p class="mt-6 text-fine text-brand/85">
			<a
				href="/engine/tools"
				data-tracked
				onclick={() => track('desktop-tools-link')}
				class="font-semibold text-brand underline underline-offset-4"
				>See every tool, with what each one does</a
			>
		</p>
	</div>
</section>

<!-- GIMP: everything the old /gimp page told a GIMP user, checked against docs/gimp.md. -->
<section
	id="gimp"
	class="scroll-mt-20 bg-paper px-4 py-16 md:px-10 md:py-28"
	aria-labelledby="gimp-title"
>
	<div class="mx-auto max-w-[78rem]">
		<h2 id="gimp-title" class="text-section font-[750] text-balance text-brand">
			No Photoshop? GIMP works too.
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-brand/85 md:mt-5">
			Editmamei runs GIMP 3.2 in the background, with no window and nothing installed into GIMP. You
			follow the edit through previews in the chat, then open the saved .xcf in GIMP with every
			adjustment still live. {toolCounts.gimp} of the {toolCounts.total} tools run in GIMP, on Windows,
			macOS and Linux, and Pro's mindsets and batch runs work there too.
		</p>

		<div class="mt-12 grid gap-5 md:grid-cols-3">
			{#each gimpFacts as f (f.title)}
				<div class="bg-white p-6">
					<h3 class="text-card font-bold text-brand">{f.title}</h3>
					<p class="mt-2 text-copy text-brand/85">{f.body}</p>
				</div>
			{/each}
		</div>

		<div class="mt-10 grid gap-8 lg:grid-cols-2">
			<div>
				<h3 class="text-card font-bold text-brand">Set it up</h3>
				<ol class="mt-4 grid gap-3 text-copy text-brand/85">
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>1</span
						>
						<span
							>Install GIMP 3.2 from <a
								href={GIMP_DOWNLOAD_URL}
								class="font-semibold text-brand underline underline-offset-4">gimp.org</a
							>, or on Linux from your distribution or the Flathub Flatpak.</span
						>
					</li>
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>2</span
						>
						<span
							>Install Editmamei with the <a
								href="#install"
								class="font-semibold text-brand underline underline-offset-4">steps below</a
							>. It's the same install for both editors; on Linux, use npm.</span
						>
					</li>
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>3</span
						>
						<span
							>Restart your AI app and ask “Is GIMP ready?” The first start can take a few minutes
							while GIMP builds its font cache; after that it starts in seconds.</span
						>
					</li>
				</ol>
				<p class="mt-5 text-fine text-brand/85">
					GIMP somewhere unusual? <a
						href={GIMP_GUIDE_CUSTOM_PATH_URL}
						class="font-semibold text-brand underline underline-offset-4">Point Editmamei at it</a
					>. Have both editors and want GIMP only?
					<a
						href={GIMP_GUIDE_PIN_EDITOR_URL}
						class="font-semibold text-brand underline underline-offset-4">Pin the editor</a
					>. Everything else is in the
					<a href={GIMP_GUIDE_URL} class="font-semibold text-brand underline underline-offset-4"
						>GIMP guide</a
					>.
				</p>
			</div>
			<div class="bg-white p-6">
				<h3 class="text-card font-bold text-brand">Not in GIMP yet</h3>
				<ul class="mt-4 grid gap-2.5 text-copy text-brand/85">
					{#each gimpNotYet as item (item)}
						<li class="flex gap-3">
							<span aria-hidden="true" class="mt-2.5 size-1.5 flex-none rounded-full bg-neutral-400"
							></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<!-- PhotoCraft, checked against docs/photocraft.md. -->
<section
	id="photocraft"
	class="scroll-mt-20 bg-white px-4 py-16 md:px-10 md:py-28"
	aria-labelledby="photocraft-title"
>
	<div class="mx-auto max-w-[78rem]">
		<h2 id="photocraft-title" class="text-section font-[750] text-balance text-brand">
			Adjustment layers, in an open-source editor.
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-brand/85 md:mt-5">
			PhotoCraft is a free, open-source photo editor, and Editmamei drives it with the same tools as
			Photoshop and GIMP. {toolCounts.photocraft} of the {toolCounts.total} tools run in PhotoCraft, and
			Pro's mindsets, photo sets, batches, warps and scripts work there too, on Windows, macOS and Linux.
		</p>

		<div class="mt-12 grid gap-5 md:grid-cols-3">
			{#each photocraftFacts as f (f.title)}
				<div class="bg-paper p-6">
					<h3 class="text-card font-bold text-brand">{f.title}</h3>
					<p class="mt-2 text-copy text-brand/85">{f.body}</p>
				</div>
			{/each}
		</div>

		<div class="mt-10 grid gap-8 lg:grid-cols-2">
			<div>
				<h3 class="text-card font-bold text-brand">Set it up</h3>
				<ol class="mt-4 grid gap-3 text-copy text-brand/85">
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>1</span
						>
						<span
							>Install PhotoCraft from <a
								href={PHOTOCRAFT_RELEASES_URL}
								class="font-semibold text-brand underline underline-offset-4"
								>its releases on GitHub</a
							>, the official download.</span
						>
					</li>
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>2</span
						>
						<span
							>Install Editmamei with the <a
								href="#install"
								class="font-semibold text-brand underline underline-offset-4">steps below</a
							>. It's the same install for every editor.</span
						>
					</li>
					<li class="flex gap-3">
						<span
							class="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
							>3</span
						>
						<span
							>Restart your AI app and ask “Is PhotoCraft ready?” Editmamei finds PhotoCraft on its
							own. To watch the edits in its window, allow AI agents in the ArtCraft Launcher
							(Settings › AI agents). The <a
								href={PHOTOCRAFT_GUIDE_URL}
								class="font-semibold text-brand underline underline-offset-4">PhotoCraft guide</a
							> has the optional settings.</span
						>
					</li>
				</ol>
			</div>
			<div class="bg-paper p-6">
				<h3 class="text-card font-bold text-brand">Not in PhotoCraft</h3>
				<ul class="mt-4 grid gap-2.5 text-copy text-brand/85">
					{#each photocraftNotYet as item (item)}
						<li class="flex gap-3">
							<span aria-hidden="true" class="mt-2.5 size-1.5 flex-none rounded-full bg-neutral-400"
							></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<InstallSection />

<section id="limits" class="scroll-mt-20 bg-paper px-4 py-16 md:px-10 md:py-28">
	<div class="mx-auto max-w-[78rem]">
		<h2 class="text-section font-[750] text-balance text-brand">What it doesn't do.</h2>
		<ul class="mt-10 grid gap-5 sm:grid-cols-2">
			{#each notYet as item (item.title)}
				<li class="bg-white p-6">
					<h3 class="text-card font-bold text-brand">{item.title}</h3>
					<p class="mt-2 text-copy text-brand/85">{item.body}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-copy text-brand/85">
			More answers are in the
			<a href="/faq#engine" class="font-semibold text-brand underline underline-offset-4">FAQ</a>.
		</p>

		<div class="mt-14">
			<a
				href="/connect"
				data-tracked
				onclick={() => track('desktop-xlink-connect')}
				class="group flex items-center justify-between gap-4 bg-brand p-6 text-white transition-colors hover:bg-sage"
			>
				<span>
					<span class="block text-copy font-bold">Rather edit from your phone?</span>
					<span class="mt-1 block text-copy text-white/80"
						>Editmamei Connect: nothing to install.</span
					>
				</span>
				<span aria-hidden="true" class="text-card transition-transform group-hover:translate-x-1"
					>→</span
				>
			</a>
		</div>
	</div>
</section>
