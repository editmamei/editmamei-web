<script lang="ts">
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { toolCounts } from '#lib/content/tools/index.ts';
	import { photoshopFeatureFloor } from '#lib/content/photoshop-features.ts';
	import { desktopApp, engineApp, faqPage } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { band, column, heading, lead, outline, solid, textLink } from '#lib/ui.ts';

	// ──────────────────────────────────────────────────────────────────────
	// PRODUCTION Polar checkout links (org `editmamei`). Checkout shows
	// the early-adopter prices directly, with no code needed.
	// Created via POST /v1/checkout-links/.
	// ──────────────────────────────────────────────────────────────────────
	const CHECKOUT = {
		monthly: 'https://buy.polar.sh/polar_cl_pgvSZTf2YwHmfTkRJl7ubotud3O59hKmEykhn1L3qZh',
		annual: 'https://buy.polar.sh/polar_cl_ci0ZpYCKh1KNht5eS6xnvHYkRV7TcX1LDh13L1HGBZb'
	};

	const plans = [
		{
			id: 'community',
			name: 'Community',
			price: 'Free',
			cadence: 'no time limit',
			body: `More than ${photoshopFeatureFloor} Photoshop features, plus GIMP and PhotoCraft. A complete edit of any photo.`,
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
		}
	] as const;

	// What each tier covers, for Desktop and the Engine alike.
	const freeCovers = [
		'Light, color, Camera Raw and raw files',
		'Selections, masks and layers',
		'Retouching and removing things, in Photoshop and PhotoCraft',
		'New skies, in Photoshop',
		'Text, shapes and layer styles',
		'Desktop’s own chat, with any AI model you pick',
		'The same tools in Claude Desktop, Claude Code, Cursor and the ChatGPT desktop app'
	];

	const proAdds = [
		{
			title: 'The directors',
			body: 'Twelve styles, and a builder for your own. Each one plans the edit, and the critic checks the result.'
		},
		{
			title: 'Whole shoots',
			body: 'Edit one photo, and up to 19 more follow its look. From another AI app, such as Claude Code or Cursor, run the same crop, resize and export on a whole folder.'
		},
		{
			title: 'Design',
			body: 'Posters, title cards, social posts and ads, built as named layers in Photoshop or GIMP. In Photoshop, text comes in as live type wherever it can.'
		},
		{
			title: 'Video',
			body: 'Ads, reels and title sequences, up to 45 seconds tall or 90 seconds wide, made on your computer.'
		},
		{
			title: 'Sound',
			body: 'Music, jingles and effects, played on recorded instruments or synthesizers and mixed under your video.'
		},
		{
			title: 'Finer control',
			body: 'Point at the part of the photo you mean, in AI apps that show panels. Bend a layer to fit a surface, and, from another AI app, run scripts when no tool fits.'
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
			q: 'What happens if Pro stops validating?',
			a: 'Pro checks its license about once a day. If a subscription lapses, or the check keeps failing for more than seven days, the Pro tools stop and the free Community edition keeps working. Mindsets you made stay on your computer and come back when the license is valid again.'
		}
	];
</script>

<Seo
	title="Editmamei Pro pricing: free, or Pro from $9 a month"
	description="Free in Photoshop, GIMP and PhotoCraft, Camera Raw included. One Pro subscription covers Desktop and Engine: $9 a month (7-day trial) or $79 a year."
	path="/desktop/pricing"
	image="/og/desktop-pricing-2.jpg"
	imageAlt="Editmamei Pro: editing is free, Pro makes the rest. Beside it, a photo of a cyclist on a coast road and the billboard made from it."
	schema={[desktopApp, engineApp, faqPage(billingFaqs)]}
/>

<PageHero
	crumbs={[{ label: 'Editmamei Desktop', href: '/desktop' }, { label: 'Pricing' }]}
	title="Editing is free. Pro makes the rest."
	lede="One Pro license works in Editmamei Desktop and the Engine, on up to two of your computers. If it lapses you’re back on Free, never locked out of your work."
/>

<div class="bg-paper text-brand">
	<section class="{column} pt-10 pb-16 md:pt-14 md:pb-28" aria-label="Plans">
		<div class="grid gap-4 md:gap-5 lg:grid-cols-3">
			{#each plans as p (p.id)}
				<div class="flex flex-col items-start p-6 md:p-8 {p.dark ? 'bg-accent' : 'bg-white'}">
					<h2 class="text-card font-bold">{p.name}</h2>
					<p class="mt-3 text-section font-[750]">
						{p.price} <span class="text-lead font-semibold tracking-normal">{p.cadence}</span>
					</p>
					<p class="mt-3 mb-6 text-copy text-brand/85">{p.body}</p>
					<a
						href={p.href}
						rel="nofollow"
						data-tracked
						onclick={() => track(`desktop-plan-${p.id}`)}
						class="{p.id === 'community' ? outline : solid} mt-auto"
						>{#if p.href === '/desktop/download'}<InstallLabel
								computer={p.cta}
							/>{:else}{p.cta}{/if}</a
					>
					<!-- Same slot on every card, so the buttons line up across the row. -->
					<p class="mt-3 text-fine text-brand/75 lg:min-h-[4.1rem]">{p.fine}</p>
				</div>
			{/each}
		</div>
		<p class="mt-6 max-w-[46rem] text-copy text-brand/85">
			<strong class="text-brand">Early-adopter pricing.</strong> A monthly or yearly subscription keeps
			the rate it started at for as long as it stays active. Your AI is separate: your own plan or key,
			or a free model on your own computer.
		</p>
	</section>

	<section class="bg-sage {band}" aria-labelledby="covers-title">
		<div class={column}>
			<h2 id="covers-title" class={heading}>When do you need Pro?</h2>
			<p class={lead}>
				Free covers a complete edit of any one photo. Pro is for a whole shoot, your own style, and
				everything you make beyond the photo.
			</p>
			<div class="mt-8 grid gap-10 md:mt-13 lg:grid-cols-[2fr_3fr] lg:gap-16">
				<div class="border-t-2 border-brand pt-5">
					<h3 class="text-card font-bold">Free</h3>
					<ul class="mt-4 grid gap-2.5 text-copy text-brand/85">
						{#each freeCovers as item (item)}<li>{item}</li>{/each}
					</ul>
				</div>
				<div class="border-t-2 border-brand pt-5">
					<h3 class="text-card font-bold">What Pro adds</h3>
					<dl class="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
						{#each proAdds as p (p.title)}
							<div>
								<dt class="text-copy font-bold">{p.title}</dt>
								<dd class="mt-1 text-copy text-brand/85">{p.body}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>
			<p class="mt-8 text-copy">
				<a href="/engine/tools?edition=pro" class={textLink}>See all {toolCounts.pro} Pro tools</a>
			</p>
		</div>
	</section>

	<EditionsTable />

	<section id="mindsets" class="scroll-mt-20 {band}" aria-labelledby="mindsets-title">
		<div class="{column} grid gap-8 lg:grid-cols-2 lg:gap-16">
			<h2 id="mindsets-title" class={heading}>How a director works.</h2>
			<div class="grid gap-5 text-copy text-brand/85">
				<p>
					The app calls them mindsets. A mindset is a way of editing, not a filter. Ask for
					something open, like “make it better,” and your AI picks the one that fits the photo: how
					the Family Photographer, the Darkroom Printer or the Explorer would crop it, light it and
					color it. Or name one yourself.
				</p>
				<p>
					Before it edits, it tells you which one it chose and what it plans to change. As it works,
					Editmamei measures each step and says where the photo is drifting from the plan. At the
					end it reviews the result.
				</p>
				<p>
					Make your own by answering a few questions: what you look at first, how you crop, the
					looks you like and how far you push them. It’s saved as a file on your computer, so you
					can keep it, share it, or use one a friend sent you.
				</p>
			</div>
		</div>
	</section>

	<section id="billing" class="scroll-mt-20 bg-white {band}" aria-labelledby="billing-title">
		<div class={column}>
			<h2 id="billing-title" class={heading}>Billing questions.</h2>
			<dl class="mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
				{#each billingFaqs as { q, a } (q)}
					<div class="border-t-2 border-brand pt-4">
						<dt class="text-card font-bold">{q}</dt>
						<dd class="mt-2 text-copy text-brand/85">{a}</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-10 text-copy text-brand/85">
				Already have a key? <a href="/desktop/activate" class={textLink}>Activate Pro</a>.
			</p>
		</div>
	</section>

	<section class="{column} {band} text-center">
		<h2 class={heading}>Not sure yet? Start free.</h2>
		<p class="mx-auto mt-4 max-w-[36rem] text-lead text-balance text-brand/85">
			Add Pro whenever you’re ready, with nothing to reinstall.
		</p>
		<a
			href="/desktop/download"
			data-tracked
			onclick={() => track('desktop-install-pricing-footer')}
			class="{solid} mt-7"><InstallLabel /></a
		>
	</section>
</div>
