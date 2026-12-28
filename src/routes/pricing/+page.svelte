<script lang="ts">
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import PricingPlans, { type Plan } from '#lib/components/PricingPlans.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { photoshopFeatureFloor } from '#lib/content/photoshop-features.ts';
	import {
		CHAT_URL,
		CONNECT_ACCOUNT_URL,
		CUSTOMER_PORTAL_URL,
		TRY_CONNECT_HREF
	} from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp, engineApp, faqPage } from '#lib/seo/schema.ts';
	import { column, outline, textLink } from '#lib/ui.ts';

	// The one pricing page: the subscriptions first, then credits lower down as an add-on. Under each price is one
	// button and a short list. No plan names an expert: the same one can be free or paid by what is asked of it, so
	// the lists say which tools a plan has. Other pages name a price and lead here. A credit is never defined in
	// public copy (owner rule): what one buys can change as the tools do.

	// PRODUCTION Polar checkout links (org `editmamei`), made via POST /v1/checkout-links/. Checkout shows the
	// early-adopter prices directly, with no code needed.
	const CHECKOUT = {
		monthly: 'https://buy.polar.sh/polar_cl_pgvSZTf2YwHmfTkRJl7ubotud3O59hKmEykhn1L3qZh',
		annual: 'https://buy.polar.sh/polar_cl_ci0ZpYCKh1KNht5eS6xnvHYkRV7TcX1LDh13L1HGBZb'
	};

	const gets = (...items: string[]) => items.map((text) => ({ text }));

	const plans: Plan[] = [
		{
			name: 'Free',
			tone: 'celadon',
			for: 'For photos and design',
			offer: {
				strip: 'No account needed',
				amount: price('free'),
				per: 'no time limit',
				action: {
					label: 'Install free',
					href: '/desktop/download',
					track: 'pricing-install',
					installs: true
				},
				note: 'For Windows, Mac and Linux.'
			},
			gets: gets(
				'Works in Photoshop, GIMP or PhotoCraft',
				'Design with text and layer styles',
				'Shapes and retouching in Photoshop and PhotoCraft',
				`More than ${photoshopFeatureFloor} Photoshop features`,
				'Light, color and raw files',
				'Selections, masks and layers',
				'Any AI model you pick',
				'Photos edited on your computer'
			)
		},
		{
			id: 'pro',
			name: 'Pro',
			tone: 'lime',
			for: 'For video, sound and layouts',
			offer: {
				strip: '7 days free',
				amount: price('pro-monthly'),
				per: 'a month',
				action: {
					label: 'Start free trial',
					href: CHECKOUT.monthly,
					track: 'desktop-plan-monthly',
					nofollow: true
				},
				note: 'Needs a card. Becomes the monthly plan unless you cancel within 7 days.'
			},
			yearly: {
				strip: `Save ${price('pro-annual-saving')}`,
				amount: price('pro-annual'),
				per: 'a year',
				action: {
					label: 'Get Pro yearly',
					href: CHECKOUT.annual,
					track: 'desktop-plan-annual',
					nofollow: true
				},
				note: `${price('pro-annual-saving')} less than twelve months of the monthly plan. No trial.`
			},
			plus: 'Everything in Free, with:',
			gets: [
				{ text: 'Edits planned in one of twelve styles, or your own', id: 'mindsets' },
				...gets(
					'Results measured against the plan',
					'One look across up to 20 photos',
					'Posters, ads and posts laid out for you, in layers',
					'Video ads, reels and titles',
					'Music and sound effects',
					'One license for two computers'
				)
			]
		}
	];

	// The add-on: one short list, so it never reads as another plan.
	const credits = [
		{
			name: '250 to start',
			what: 'Topped back up to 100 every month. All you need is your email.',
			amount: 'Free',
			action: { label: 'Start free', href: TRY_CONNECT_HREF, track: 'pricing-credits-start' }
		},
		{
			name: '2,000 credits',
			what: 'Pay once. They don’t expire while your account is open.',
			amount: price('connect-pack-2000'),
			action: { label: 'Buy credits', href: CONNECT_ACCOUNT_URL, track: 'pricing-credits-buy' }
		},
		{
			name: '5,000 credits',
			what: 'Pay once, at the best value. They don’t expire either.',
			amount: price('connect-pack-5000'),
			action: { label: 'Buy credits', href: CONNECT_ACCOUNT_URL, track: 'pricing-credits-buy' }
		}
	];

	const promises = [
		'No card to start free',
		'Cancel Pro anytime',
		'Secure checkout by Polar',
		'Your Pro price stays the same while you subscribe'
	];

	const questions = [
		{
			q: 'Which one do I need?',
			a: 'To work on your own computer, in Photoshop, GIMP or PhotoCraft, start with Free and add Pro when you need it. To edit on your phone, or with nothing to install, use credits: your photo is uploaded, edited on our server and deleted after 24 hours. The two are separate: Pro does not include credits, and credits do not unlock Pro.'
		},
		{
			q: 'Do I pay for the AI too?',
			a: `In Claude, ChatGPT and other AI apps, the model runs on your own plan. In Desktop’s chat, you pick the provider, or run a free model on your own computer.${CHAT_URL ? ' Editmamei Chat brings its own AI, paid with your credits.' : ''}`
		},
		{
			q: 'Does the free trial need a card?',
			a: 'Yes. The 7-day trial is on the monthly plan, and it turns into that plan automatically unless you cancel during the trial.'
		},
		{
			q: 'Does one subscription cover Desktop and the Engine?',
			a: 'Yes. One Pro subscription unlocks Pro in both Editmamei Desktop and Editmamei Engine. It is one license, and it works on up to two of your computers.'
		},
		{
			q: 'What happens if Pro stops validating?',
			a: 'Pro checks its license about once a day. If a subscription lapses, or the check keeps failing for more than seven days, the Pro tools stop and everything in Free keeps working. Mindsets you made stay on your computer and come back when the license is valid again.'
		}
	];
</script>

<Seo
	title="Editmamei pricing: free, and Pro from $9 a month"
	description="Edit and design free in Photoshop, GIMP or PhotoCraft. Pro is $9 a month with a 7-day trial. On any device, start with 250 free credits, then packs from $10."
	path="/pricing"
	image="/og/pricing-3.jpg"
	imageAlt="Editmamei pricing: free to start, Pro when you need more."
	schema={[desktopApp, engineApp, connectApp, faqPage(questions)]}
/>

<PageHero
	title="Free to start."
	lede="Photos and design are free. Pro adds video, sound and finished layouts."
/>

<div class="bg-paper text-brand">
	<div class="{column} pt-6 pb-10 sm:pt-9 sm:pb-12 md:pt-12"><PricingPlans {plans} /></div>

	<div class="border-y border-brand/20">
		<ul
			class="{column} grid gap-x-8 gap-y-2.5 py-5 text-copy font-semibold sm:grid-cols-2 xl:flex xl:justify-between"
		>
			{#each promises as p (p)}
				<li class="flex items-center gap-2.5">
					<span class="size-2 flex-none rounded-full bg-terracotta" aria-hidden="true"></span>{p}
				</li>
			{/each}
		</ul>
	</div>

	<section id="credits" class="scroll-mt-20" aria-labelledby="credits-title">
		<div class="{column} grid gap-7 pt-14 md:pt-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
			<div>
				<h2 id="credits-title" class="text-card font-bold">Add credits</h2>
				<p class="mt-2 text-copy text-brand/85">
					To edit on your phone, or with nothing to install. One balance works in {CHAT_URL
						? 'Editmamei Chat, '
						: ''}Claude, ChatGPT and other AI apps. Your photo is edited on our server and deleted
					after 24 hours.
				</p>
			</div>
			<ul class="border-b border-brand/20">
				{#each credits as { name, what, amount, action } (name)}
					<li
						class="grid grid-cols-[1fr_auto_8.5rem] items-center gap-x-4 gap-y-2 border-t border-brand/20 py-4 sm:grid-cols-[1fr_4rem_10rem] sm:gap-x-6"
					>
						<!-- On a phone the name, the price and the button share a line, with the words under them. -->
						<div class="contents sm:block">
							<h3 class="text-copy font-bold">{name}</h3>
							<p class="col-span-3 text-copy text-brand/85 max-sm:order-last">{what}</p>
						</div>
						<p class="text-right text-copy font-bold sm:text-card">{amount}</p>
						<a
							href={action.href}
							data-track={action.track}
							class="{outline} whitespace-nowrap max-sm:px-3">{action.label}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<div class="{column} grid gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
		<section id="billing" class="scroll-mt-20" aria-labelledby="billing-title">
			<h2 id="billing-title" class="text-card font-bold">Questions</h2>
			<div class="mt-4 border-b border-brand/20">
				{#each questions as { q, a } (q)}
					<details class="group border-t border-brand/20">
						<summary
							class="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-copy font-semibold [&::-webkit-details-marker]:hidden"
							>{q}<span
								aria-hidden="true"
								class="text-card leading-none font-normal group-open:rotate-45">+</span
							></summary
						>
						<p class="pb-5 text-copy text-brand/85">{a}</p>
					</details>
				{/each}
			</div>
			<p class="mt-6 text-copy">
				Already have Pro? <a href="/desktop/activate" class={textLink}>Activate it</a>, or
				<a href={CUSTOMER_PORTAL_URL} rel="noopener" class={textLink}>manage your plan</a>.
			</p>
		</section>
		<EditionsTable />
	</div>
</div>
