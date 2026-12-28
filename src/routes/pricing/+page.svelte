<script lang="ts">
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import PricingPlans, { type PlanGroup } from '#lib/components/PricingPlans.svelte';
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
	import { column, textLink } from '#lib/ui.ts';

	// The one pricing page, made to be compared at a glance: two ways to work, each with a free start and one thing to
	// pay for, and under each price one button and a short list. Other pages name a price and lead here. A credit is
	// never defined in public copy (owner rule): what one buys can change as the tools do.

	// PRODUCTION Polar checkout links (org `editmamei`), made via POST /v1/checkout-links/. Checkout shows the
	// early-adopter prices directly, with no code needed.
	const CHECKOUT = {
		monthly: 'https://buy.polar.sh/polar_cl_pgvSZTf2YwHmfTkRJl7ubotud3O59hKmEykhn1L3qZh',
		annual: 'https://buy.polar.sh/polar_cl_ci0ZpYCKh1KNht5eS6xnvHYkRV7TcX1LDh13L1HGBZb'
	};

	const gets = (...items: string[]) => items.map((text) => ({ text }));

	const groups: PlanGroup[] = [
		{
			id: 'computer',
			title: 'Plans',
			plans: [
				{
					name: 'Free',
					tone: 'celadon',
					for: 'For editing your photos',
					team: { title: 'Two of the team', experts: ['retoucher', 'colorist'] },
					offer: {
						strip: 'No account needed',
						amount: price('free'),
						per: 'with no time limit',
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
						'Retouching in Photoshop and PhotoCraft',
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
					for: 'For design and video too',
					team: {
						title: 'The whole team',
						experts: [
							'director',
							'retoucher',
							'colorist',
							'critic',
							'designer',
							'filmmaker',
							'composer',
							'producer'
						]
					},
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
					plus: 'Everything in Free, plus:',
					gets: [
						{ text: 'Twelve directors to plan the edit, or teach it your style', id: 'mindsets' },
						...gets(
							'A critic that checks the result',
							'One look across up to 20 photos',
							'Posters, ads and social posts, in layers',
							'Video ads, reels and titles',
							'Music and sound effects',
							'One license for two computers'
						)
					]
				},
				{
					id: 'pro-plus',
					name: 'Pro Plus',
					tone: 'sage',
					for: 'For your phone too',
					team: {
						title: 'Five of them on any device',
						experts: ['director', 'retoucher', 'colorist', 'critic', 'designer']
					},
					offer: plan('3,000 credits a month', price('pro-plus-monthly'), 'Get Pro Plus', 'plus'),
					plus: 'Everything in Pro, plus:',
					gets: gets(
						'Edit the photos on your computer from your phone',
						'In your own Photoshop, or in PhotoCraft',
						'3,000 credits every month',
						'50 GB of photo storage',
						'Your stored photos as a folder on Windows'
					)
				},
				{
					id: 'pro-max',
					name: 'Pro Max',
					tone: 'deep',
					for: 'For editing every day',
					offer: plan('12,000 credits a month', price('pro-max-monthly'), 'Get Pro Max', 'max'),
					plus: 'Everything in Pro Plus, with:',
					gets: gets(
						'12,000 credits every month, four times as many',
						'500 GB of photo storage, ten times the room'
					)
				}
			]
		},
		{
			id: 'credits',
			title: 'Only credits, no plan',
			// A phone can't install Desktop, so there this half comes first.
			phoneFirst: true,
			plans: [
				{
					name: 'Free credits',
					tone: 'ochre',
					for: 'For trying it on any device',
					team: {
						title: 'Five of the team',
						experts: ['director', 'retoucher', 'colorist', 'critic', 'designer']
					},
					offer: {
						strip: 'No card needed',
						amount: price('free'),
						per: 'for your first 250 credits',
						action: {
							label: 'Start free',
							href: TRY_CONNECT_HREF,
							track: 'pricing-credits-start'
						},
						note: 'All you need is your email.'
					},
					gets: gets(
						'Topped back up to 100 every month',
						'On your phone or your computer',
						CHAT_URL
							? 'In your browser, Claude, ChatGPT and other AI apps'
							: 'In Claude, ChatGPT and other AI apps',
						'Photos, cards, posters, stories, collages and stickers',
						'Uploads deleted after 24 hours'
					)
				},
				{
					name: 'Credit packs',
					tone: 'terracotta',
					offer: pack('Pay once', price('connect-pack-2000'), 'for 2,000 credits'),
					sizes: {
						legend: 'Credits in the pack',
						labels: ['2,000', '5,000'],
						more: [pack('Pay once, best value', price('connect-pack-5000'), 'for 5,000 credits')]
					},
					gets: gets(
						'The same five experts',
						'No subscription',
						'Don’t expire while your account is open',
						...(CHAT_URL
							? [
									'One balance for Editmamei Chat and Connect',
									'Pays for the AI in Editmamei Chat too'
								]
							: ['Use them in every AI app you connect'])
					)
				}
			]
		}
	];

	// The account page sells the plans, since credits and storage belong to an account.
	function plan(strip: string, amount: string, label: string, track: string) {
		return {
			strip,
			amount,
			per: 'a month',
			action: { label, href: CONNECT_ACCOUNT_URL, track: `pricing-plan-${track}` },
			note: 'Sign in to your account to buy. Paid by the month, no trial.'
		};
	}

	function pack(strip: string, amount: string, per: string) {
		return {
			strip,
			amount,
			per,
			action: { label: 'Buy credits', href: CONNECT_ACCOUNT_URL, track: 'pricing-credits-buy' },
			note: 'Sign in to your account to buy.'
		};
	}

	const promises = [
		'No card to start free',
		'Cancel any plan anytime',
		'Secure checkout by Polar',
		'Your Pro price stays the same while you subscribe'
	];

	const questions = [
		{
			q: 'Which one do I need?',
			a: 'To work on your own computer, in Photoshop, GIMP or PhotoCraft, start with Free and add Pro when you need it. To edit on your phone, or with nothing to install, use credits: your photo is uploaded, edited on our server and deleted after 24 hours. Pro does not include credits, and credits do not unlock Pro. For both, get Pro Plus or Pro Max: each has everything in Pro, credits every month, photo storage, and Remote control.'
		},
		{
			q: 'Do I pay for the AI too?',
			a: `In Claude, ChatGPT and other AI apps, the model runs on your own plan. In Desktop’s chat, you pick the provider, or run a free model on your own computer.${CHAT_URL ? ' Editmamei Chat brings its own AI, paid with your credits.' : ''}`
		},
		{
			q: 'What is Remote control?',
			a: 'It lets you edit the photos on your own computer from your phone, or from an AI app on another device. The computer has to be on, with Editmamei Desktop running. You choose the folders it can open, and the work happens in your own Photoshop, or in PhotoCraft. Those edits take no credits. If you ask from Editmamei Chat, its AI still does. It comes with Pro Plus and Pro Max.'
		},
		{
			q: 'Do unused credits carry over?',
			a: 'The credits in Pro Plus and Pro Max start fresh each time the plan renews, and what is left does not carry over. Credits you buy in a pack don’t expire while your account is open.'
		},
		{
			q: 'What happens to my stored photos if I stop?',
			a: 'We keep them for at least 30 more days, and you can look at them and download them. We send three reminders by email before we delete them. Photo storage is not a backup, so keep your own copies of photos you care about.'
		},
		{
			q: 'I already pay for Pro. Can I move to Pro Plus or Pro Max?',
			a: 'Yes, from your account. Your Pro plan then ends on the date it is paid to and does not renew, because the new plan includes Pro. The time left on it is not paid back by itself.'
		},
		{
			q: 'Can I pay by the year?',
			a: 'Pro, yes. Pro Plus and Pro Max are paid by the month.'
		},
		{
			q: 'Does the free trial need a card?',
			a: 'Yes. The 7-day trial is on Pro’s monthly plan, and it turns into that plan automatically unless you cancel during the trial.'
		},
		{
			q: 'Does one subscription cover Desktop and the Engine?',
			a: 'Yes. Pro, Pro Plus or Pro Max unlocks Pro in both Editmamei Desktop and Editmamei Engine. It is one license, and it works on up to two of your computers.'
		},
		{
			q: 'What happens if Pro stops validating?',
			a: 'Pro checks its license about once a day. If a subscription lapses, or the check keeps failing for more than seven days, the Pro tools stop and everything in Free keeps working. Mindsets you made stay on your computer and come back when the license is valid again.'
		}
	];
</script>

<Seo
	title="Editmamei pricing: free, plans from $9, or credits"
	description="Edit free in Photoshop, GIMP or PhotoCraft. Pro is $9 a month. Pro Plus at $20 and Pro Max at $50 add credits, photo storage and Remote control."
	path="/pricing"
	image="/og/pricing-3.jpg"
	imageAlt="Editmamei pricing: free to start, Pro when you need more."
	schema={[desktopApp, engineApp, connectApp, faqPage(questions)]}
/>

<PageHero
	title="Free to start. Pay when you make more."
	lede="Pick who’s on your team, on your own computer or on any device."
/>

<div class="bg-paper text-brand">
	<div class="{column} pt-9 pb-12 md:pt-12"><PricingPlans {groups} /></div>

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
