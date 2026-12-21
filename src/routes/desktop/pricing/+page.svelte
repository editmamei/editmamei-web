<script lang="ts">
	import '#lib/components/landing/landing.css';
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { PRO_FEATURES } from '#lib/content/pro-features.ts';
	import { toolCounts } from '#lib/content/tools/index.ts';
	import { photoshopFeatureFloor } from '#lib/content/photoshop-features.ts';
	import { desktopApp, engineApp, faqPage } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';

	// ──────────────────────────────────────────────────────────────────────
	// PRODUCTION Polar checkout links (org `editmamei`). Checkout shows
	// the early-adopter prices directly, with no code needed.
	// Created via POST /v1/checkout-links/.
	// ──────────────────────────────────────────────────────────────────────
	const CHECKOUT = {
		monthly: 'https://buy.polar.sh/polar_cl_pgvSZTf2YwHmfTkRJl7ubotud3O59hKmEykhn1L3qZh',
		annual: 'https://buy.polar.sh/polar_cl_ci0ZpYCKh1KNht5eS6xnvHYkRV7TcX1LDh13L1HGBZb',
		perpetual: 'https://buy.polar.sh/polar_cl_Q7TCkUeGqGBmO5qfq2qaLMbtCiMXXKJtL9A014TEJw3'
	};

	const plans = [
		{
			id: 'community',
			name: 'Community',
			price: 'Free',
			cadence: 'no time limit',
			body: `More than ${photoshopFeatureFloor} Photoshop features, plus GIMP. A complete edit of any photo, in Desktop or the Engine.`,
			cta: 'Install free',
			fine: '',
			href: '/desktop/download',
			dark: false
		},
		{
			id: 'monthly',
			name: 'Pro monthly',
			price: price('pro-monthly'),
			cadence: 'a month',
			body: 'Starts with a 7-day free trial.',
			cta: 'Start free trial',
			fine: 'Card required. Becomes the monthly plan unless you cancel within 7 days.',
			href: CHECKOUT.monthly,
			dark: false
		},
		{
			id: 'annual',
			name: 'Pro annual',
			price: price('pro-annual'),
			cadence: 'a year',
			body: `${price('pro-annual-saving')} a year less than paying monthly.`,
			cta: 'Get Pro annual',
			fine: '',
			href: CHECKOUT.annual,
			dark: true
		},
		{
			id: 'perpetual',
			name: 'Pro perpetual',
			price: price('pro-lifetime'),
			cadence: 'once',
			body: 'Pay once, with every future update included.',
			cta: 'Get Pro perpetual',
			fine: '',
			href: CHECKOUT.perpetual,
			dark: false
		}
	] as const;

	// What each tier covers, for Desktop and the Engine alike.
	const freeCovers = [
		'Editing in Photoshop and GIMP',
		'Camera Raw and raw files',
		"The app's own chat, with the AI provider you choose",
		'Setting up Claude Desktop, Claude Code and Cursor',
		'Linking Editmamei Connect'
	];

	const proApp = [
		{
			title: 'Mindsets',
			body: 'Twelve built in, and a builder for your own. Your AI plans each edit the way that kind of photographer would.'
		},
		{
			title: 'Photo sets and whole-folder batches',
			body: 'Edit one hero photo and the rest of the trip follows it, or run the same crop, resize and export across a folder.'
		},
		{
			title: 'Layouts and graphics, in the app',
			body: 'Posters, title cards, social posts and ads, built as named layers; in Photoshop, text comes in as live type wherever it can. Part of Editmamei Desktop.'
		},
		{
			title: 'Video, in the app',
			body: 'Any video you can describe, from an ad to a launch reel, rendered on your computer. Part of Editmamei Desktop.'
		},
		{
			title: 'Music and sound, in the app',
			body: 'Music beds, jingles and sound effects, played on recorded instruments or synthesizers and mixed under your video. Part of Editmamei Desktop.'
		}
	];

	const billingFaqs = [
		{
			q: 'Does one subscription cover Desktop and the Engine?',
			a: 'Yes. One Pro subscription unlocks Pro in both Editmamei Desktop and Editmamei Engine. It is one license, and it works on up to two of your computers.'
		},
		{
			q: 'Does the free trial need a card?',
			a: 'Yes. The 7-day free trial is on the monthly plan, and checkout asks for a card to start it. Unless you cancel during the trial, it turns into the monthly plan automatically.'
		},
		{
			q: 'What does the perpetual license include?',
			a: 'Every future update. You pay once, and the license is not revoked.'
		},
		{
			q: 'What happens if Pro stops validating?',
			a: 'Pro checks its license about once a day. If a subscription lapses, or the check keeps failing for more than seven days, the Pro tools stop and the free Community edition keeps working. Mindsets you made stay on your computer and come back when the license is valid again.'
		}
	];
</script>

<Seo
	title="Editmamei Pro pricing: free, or Pro from $9 a month"
	description="Free in Photoshop and GIMP, Camera Raw included. One Pro subscription unlocks Desktop and Engine: $9 a month (7-day trial), $79 a year or $199 once."
	path="/desktop/pricing"
	image="/og/desktop-pricing.jpg"
	imageAlt="Editmamei Pro pricing: free, with Pro from $9 a month"
	schema={[desktopApp, engineApp, faqPage(billingFaqs)]}
/>

<PageHero
	crumbs={[{ label: 'Editmamei Desktop', href: '/desktop' }, { label: 'Pricing' }]}
	eyebrow="Pro pricing"
	title="Free in Photoshop and GIMP. Pro for the whole shoot."
	lede="Free covers editing in Photoshop and GIMP, with no time limit. Pro adds mindsets, photo sets, folder batch, graphics, video and sound, in Editmamei Desktop and the Engine. One subscription, one license for both, on up to two of your computers. If it lapses, you're back on Free, never locked out of your work."
>
	<a
		href="/desktop/download"
		data-tracked
		onclick={() => track('desktop-install-pricing-hero')}
		class="inline-flex min-h-13 items-center gap-2 rounded-2xl bg-accent px-7 text-[17px] font-bold text-brand-deep shadow-[0_10px_40px_-12px_rgba(206,255,140,0.55)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
		><InstallLabel /> <span aria-hidden="true">→</span></a
	>
</PageHero>

<section class="bg-paper px-4 py-16 md:py-20">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
			{#each plans as p (p.id)}
				<div
					class="flex flex-col rounded-[22px] p-7 {p.dark
						? 'bg-brand text-white'
						: 'bg-white ring-1 ring-brand/10'}"
				>
					<div class="flex items-center justify-between gap-3">
						<h2 class="text-lg font-bold {p.dark ? 'text-accent' : 'text-terracotta-ink'}">
							{p.name}
						</h2>
						{#if p.dark}
							<span class="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-brand-deep"
								>Best value</span
							>
						{/if}
					</div>
					<p class="mt-4 text-4xl font-bold tracking-[-0.03em] {p.dark ? '' : 'text-brand'}">
						{p.price}
					</p>
					<p class="mt-1 text-sm {p.dark ? 'text-white/70' : 'text-neutral-500'}">{p.cadence}</p>
					<p
						class="mt-5 mb-7 text-[16px] leading-relaxed {p.dark
							? 'text-white/85'
							: 'text-neutral-800'}"
					>
						{p.body}
					</p>
					<a
						href={p.href}
						rel="nofollow"
						data-tracked
						onclick={() => track(`desktop-plan-${p.id}`)}
						class="mt-auto inline-flex min-h-12 items-center justify-center rounded-2xl px-5 text-[16px] font-bold transition-transform hover:-translate-y-0.5 motion-reduce:transition-none {p.dark
							? 'bg-accent text-brand-deep'
							: 'bg-brand text-white hover:bg-brand-light'}"
						>{#if p.href === '/desktop/download'}<InstallLabel
								computer={p.cta}
							/>{:else}{p.cta}{/if}</a
					>
					<!-- Same slot on every card, so the buttons line up across the row. -->
					<p class="mt-2.5 min-h-10 text-center text-xs leading-relaxed text-neutral-500">
						{p.fine}
					</p>
				</div>
			{/each}
		</div>
		<p class="mt-6 flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-700">
			<span aria-hidden="true" class="mt-2 size-2 flex-none rounded-full bg-terracotta"></span>
			<span
				><strong class="font-semibold text-brand">Early-adopter pricing.</strong> A monthly or annual
				subscription keeps the rate it started at for as long as it stays active.</span
			>
		</p>
	</div>
</section>

<section class="bg-white px-4 py-16 md:py-20" aria-labelledby="covers-title">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
			<div class="rounded-[22px] bg-paper p-7 ring-1 ring-brand/10">
				<p class="lp-eyebrow text-terracotta-ink">Free</p>
				<h2 id="covers-title" class="mt-3 text-2xl font-bold text-brand">What Free covers</h2>
				<ul class="mt-5 grid gap-2.5 text-[16px] leading-relaxed text-neutral-800">
					{#each freeCovers as item (item)}
						<li class="flex gap-3">
							<span aria-hidden="true" class="mt-2.5 size-1.5 flex-none rounded-full bg-brand"
							></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>
			<div class="rounded-[22px] bg-brand p-7 text-white">
				<p class="lp-eyebrow text-accent">Pro</p>
				<h2 class="mt-3 text-2xl font-bold">What Pro adds</h2>
				<ul class="mt-5 grid gap-5 sm:grid-cols-2">
					{#each proApp as p (p.title)}
						<li>
							<p class="font-bold text-accent">{p.title}</p>
							<p class="mt-1 text-[14.5px] leading-relaxed text-white/80">{p.body}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<EditionsTable />

<section class="bg-paper px-4 py-20 md:py-24" aria-labelledby="when-title">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-[42rem]">
			<p class="lp-eyebrow text-terracotta-ink">Community or Pro</p>
			<h2 id="when-title" class="lp-h2 mt-4 text-brand">When do you need Pro?</h2>
			<p class="mt-6 text-lg leading-relaxed text-neutral-700">
				Community covers a complete edit of one photo: Camera Raw and raw files, layers, adjustment
				layers, masks, selections including Select Subject and Select Sky, sky replacement,
				content-aware retouching, filters, text and shapes, with previews and histograms to check
				the result. Pro earns its place when you want the AI to edit the way a photographer would,
				or one look across a whole shoot. Mindsets work in GIMP too, and so do photo sets, folder
				batch, graphics, video and sound; only warp and scripting are for Photoshop alone.
			</p>
		</div>
		<ul class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
			{#each PRO_FEATURES as feature (feature.title)}
				<li class="rounded-[22px] bg-white p-6 ring-1 ring-brand/10">
					<h3 class="text-lg leading-snug font-bold text-brand">{feature.title}</h3>
					<p class="mt-2 text-[15px] leading-relaxed text-neutral-700">{feature.detail}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-[15px]">
			<a
				href="/engine/tools?edition=pro"
				class="font-semibold text-brand underline underline-offset-2"
				>See all {toolCounts.pro} Pro tools <span aria-hidden="true">→</span></a
			>
		</p>
	</div>
</section>

<section id="mindsets" class="scroll-mt-20 bg-white px-4 py-20 md:py-24">
	<div class="mx-auto max-w-3xl">
		<p class="lp-eyebrow text-terracotta-ink">Mindsets</p>
		<h2 class="lp-h2 mt-4 text-brand">How mindsets work.</h2>
		<div class="mt-8 grid gap-5 text-[17px] leading-relaxed text-neutral-700">
			<p>
				A mindset is a way of editing, not a filter. Ask for something open, like "make it better,"
				and the AI looks at the photo and takes on the mindset that fits it: how the Family
				Photographer, the Darkroom Printer or the Street Photographer would crop it, light it and
				color it. Twelve are built in. Name one yourself, or say what the photo is for.
			</p>
			<p>
				Before it edits, the AI tells you which mindset it chose and what it plans to change. As it
				works, Editmamei measures each step and tells the AI where the photo is drifting from the
				plan, and at the end the AI reviews the result against it.
			</p>
			<p>
				You can make a mindset of your own by answering a few questions: what you look at first, how
				you crop, the looks you like and how far you push them. In AI apps that show panels, the
				questions open as a form. Your mindset is saved as a file on your computer, so you can keep
				it, share it, or use one a friend sent you.
			</p>
			<p>
				For a whole shoot, photo sets and folder batch do different jobs. A photo set carries the
				look: the AI edits a hero photo with a mindset, then fits the rest of the set to it, each
				with its own values. Folder batch handles the mechanical steps (crop, resize, rotate and
				export) across a folder in one Photoshop pass.
			</p>
		</div>
	</div>
</section>

<section id="billing" class="scroll-mt-20 bg-paper px-4 py-20 md:py-24">
	<div class="mx-auto max-w-3xl">
		<p class="lp-eyebrow text-terracotta-ink">Billing</p>
		<h2 class="lp-h2 mt-4 text-brand">Billing questions.</h2>
		<dl class="mt-8 divide-y divide-[#ddd6c4] border-y border-[#ddd6c4]">
			{#each billingFaqs as { q, a } (q)}
				<div class="py-6">
					<dt class="text-lg font-bold text-brand">{q}</dt>
					<dd class="mt-2.5 text-[16px] leading-relaxed text-neutral-700">{a}</dd>
				</div>
			{/each}
		</dl>
		<p class="mt-6 text-[15px] text-neutral-700">
			Already have a key? Activating it is on
			<a href="/desktop/activate" class="font-semibold text-brand underline underline-offset-2"
				>Activate Pro</a
			>.
		</p>
	</div>
</section>

<section class="bg-paper px-4 pb-24">
	<div
		class="lp-stage lp-grain mx-auto max-w-6xl overflow-hidden rounded-[28px] px-6 py-16 text-center md:py-20"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-[1]"
			style="background: radial-gradient(45% 70% at 50% 120%, rgba(206,255,140,0.22), transparent 70%);"
			aria-hidden="true"
		></div>
		<h2 class="lp-h2 text-[#f7f4ec]">Not sure yet? Start free.</h2>
		<p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#c3d2cb]">
			Install Editmamei Desktop, or add the Engine to your AI app with npm. Add Pro whenever you're
			ready, with nothing to reinstall.
		</p>
		<a
			href="/desktop/download"
			data-tracked
			onclick={() => track('desktop-install-pricing-footer')}
			class="mt-8 inline-flex min-h-13 items-center gap-2 rounded-2xl bg-accent px-7 text-[17px] font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
			><InstallLabel /> <span aria-hidden="true">→</span></a
		>
	</div>
</section>
