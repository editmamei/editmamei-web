<script lang="ts">
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { photoshopFeatureFloor } from '#lib/content/photoshop-features.ts';
	import { toolCounts } from '#lib/content/tools/index.ts';
	import { CHAT_URL, CONNECT_ACCOUNT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp, engineApp, faqPage } from '#lib/seo/schema.ts';
	import { band, column, heading, lead, outline, solid, textLink } from '#lib/ui.ts';

	// The one pricing page: free and Pro on a computer, and credits for Connect and the chat. Other pages name a price
	// and lead here. A credit is never defined in public copy (owner rule): what one buys can change as the tools do.

	// PRODUCTION Polar checkout links (org `editmamei`), made via POST /v1/checkout-links/. Checkout shows the
	// early-adopter prices directly, with no code needed.
	const CHECKOUT = {
		monthly: 'https://buy.polar.sh/polar_cl_pgvSZTf2YwHmfTkRJl7ubotud3O59hKmEykhn1L3qZh',
		annual: 'https://buy.polar.sh/polar_cl_ci0ZpYCKh1KNht5eS6xnvHYkRV7TcX1LDh13L1HGBZb'
	};

	const packs = [
		{ credits: '2,000', cost: price('connect-pack-2000') },
		{ credits: '5,000', cost: price('connect-pack-5000') }
	];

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
			id: 'mindsets',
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

	const questions = [
		{
			q: 'Which one do I need?',
			a: 'To work on your own computer, in Photoshop, GIMP or PhotoCraft, start with Free and add Pro when you need it. To edit on your phone, or with nothing to install, use credits: your photo is uploaded, edited on our server and deleted after 24 hours. The two are separate: Pro does not include credits, and credits do not unlock Pro.'
		},
		{
			q: 'Do I need a card to start?',
			a: 'Not for Free, and not for the 250 free credits. The 7-day Pro trial does ask for a card, and turns into the monthly plan unless you cancel during the trial.'
		},
		{
			q: 'Does one subscription cover Desktop and the Engine?',
			a: 'Yes. One Pro subscription unlocks Pro in both Editmamei Desktop and Editmamei Engine. It is one license, and it works on up to two of your computers.'
		},
		{
			q: 'What happens if Pro stops validating?',
			a: 'Pro checks its license about once a day. If a subscription lapses, or the check keeps failing for more than seven days, the Pro tools stop and everything in Free keeps working. Mindsets you made stay on your computer and come back when the license is valid again.'
		},
		{
			q: 'Where do I buy credits?',
			a: 'In your account at connect.editmamei.com, where you can also see what you have left. You pay once for a pack, and its credits don’t expire while your account is open.'
		}
	];

	const card = 'flex scroll-mt-20 flex-col items-start bg-white p-6 md:p-8';
	const amount = 'mt-3 text-section font-[750]';
	const unit = 'text-lead font-semibold tracking-normal';
	const kicker = 'block text-fine font-semibold text-brand/75';
</script>

<Seo
	title="Editmamei pricing: free, Pro from $9, or credits"
	description="Edit free in Photoshop, GIMP or PhotoCraft. Pro is $9 a month with a 7-day trial. On any device, start with 250 free credits, then packs from $10."
	path="/pricing"
	image="/og/pricing-2.jpg"
	imageAlt="Editmamei pricing: free to start, Pro when you need more."
	schema={[desktopApp, engineApp, connectApp, faqPage(questions)]}
/>

<PageHero
	title="Free to start. Pro when you need more."
	lede="Edit photos free on your own computer, and add Pro for everything else you make. On your phone, start with free credits and pay as you go."
/>

<div class="bg-paper text-brand">
	<section class="{column} pt-10 pb-16 md:pt-14 md:pb-28" aria-label="Plans">
		<div class="grid gap-4 md:gap-5 lg:grid-cols-3">
			<div class={card}>
				<h2 class="text-card font-bold">
					<span class={kicker}>On your computer</span>
					Free
				</h2>
				<p class={amount}>{price('free')}</p>
				<p class="mt-3 mb-6 text-copy text-brand/85">
					More than {photoshopFeatureFloor} Photoshop features, plus GIMP and PhotoCraft, with no time
					limit. In Editmamei Desktop, or in the AI app you already use.
				</p>
				<a href="/desktop/download" data-track="pricing-install" class="{outline} mt-auto"
					><InstallLabel /></a
				>
			</div>
			<div id="pro" class={card}>
				<h2 class="text-card font-bold">
					<span class={kicker}>On your computer</span>
					Pro
				</h2>
				<p class={amount}>{price('pro-monthly')} <span class={unit}>a month</span></p>
				<p class="mt-3 text-copy text-brand/85">
					Everything in Free, plus the directors and the critic, whole shoots, design, video and
					sound. Or pay {price('pro-annual')} a year and save {price('pro-annual-saving')}.
				</p>
				<p class="mt-3 mb-6 text-fine text-brand/75">
					The trial needs a card, and becomes the monthly plan unless you cancel within 7 days.
				</p>
				<div class="mt-auto flex flex-wrap gap-3">
					<a
						href={CHECKOUT.monthly}
						rel="nofollow"
						data-tracked
						onclick={() => track('desktop-plan-monthly')}
						class={solid}>Start free trial</a
					>
					<a
						href={CHECKOUT.annual}
						rel="nofollow"
						data-tracked
						onclick={() => track('desktop-plan-annual')}
						class={outline}>Pay yearly</a
					>
				</div>
			</div>
			<div id="credits" class={card}>
				<h2 class="text-card font-bold">
					<span class={kicker}
						>{CHAT_URL ? 'In your browser or your AI app' : 'In your AI app, on any device'}</span
					>
					Credits
				</h2>
				<p class={amount}>250 <span class={unit}>free credits</span></p>
				<p class="mt-3 text-copy text-brand/85">
					For {CHAT_URL ? 'Editmamei Chat and Connect' : 'Editmamei Connect'}. If you have fewer
					than 100 free credits left on your monthly sign-up date, we top you back up to 100.
				</p>
				<dl class="mt-4 mb-6 w-full text-copy">
					{#each packs as p (p.credits)}
						<div class="flex justify-between gap-4 border-t border-brand/20 py-2.5">
							<dt>{p.credits} more credits</dt>
							<dd class="font-bold">{p.cost}</dd>
						</div>
					{/each}
				</dl>
				<div class="mt-auto flex flex-wrap gap-3">
					<a href={TRY_CONNECT_HREF} data-track="pricing-credits-start" class={solid}>Start free</a>
					<a href={CONNECT_ACCOUNT_URL} data-track="pricing-credits-buy" class={outline}
						>Buy credits</a
					>
				</div>
			</div>
		</div>
		<div class="mt-8 grid max-w-[46rem] gap-3 text-copy text-brand/85">
			<p>
				<strong class="text-brand">Your AI is separate.</strong> In Claude, ChatGPT and other AI
				apps, the model runs on your own plan. In Desktop’s chat, you pick the provider{#if CHAT_URL}.
					Editmamei Chat brings its own, paid with your credits.{:else}.{/if}
			</p>
			<p>
				<strong class="text-brand">Early-adopter pricing.</strong> A monthly or yearly Pro subscription
				keeps the rate it started at for as long as it stays active.
			</p>
		</div>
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
							<div id={p.id} class="scroll-mt-20">
								<dt class="text-copy font-bold">{p.title}</dt>
								<dd class="mt-1 text-copy text-brand/85">
									{p.body}
									{#if p.id}<a href="/desktop#mindsets" class={textLink}>How a director works</a
										>{/if}
								</dd>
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

	<section id="billing" class="scroll-mt-16 bg-white {band}" aria-labelledby="billing-title">
		<div class={column}>
			<h2 id="billing-title" class={heading}>Before you pay.</h2>
			<dl class="mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
				{#each questions as { q, a } (q)}
					<div class="border-t-2 border-brand pt-4">
						<dt class="text-card font-bold">{q}</dt>
						<dd class="mt-2 text-copy text-brand/85">{a}</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-10 text-copy text-brand/85">
				Already have a key? <a href="/desktop/activate" class={textLink}>Activate Pro</a>. Not sure
				which one fits? <a href="/faq" class={textLink}>The FAQ compares them</a>.
			</p>
		</div>
	</section>
</div>
