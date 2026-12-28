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
				strip: '2 months free',
				amount: price('pro-annual'),
				per: 'a year',
				action: {
					label: 'Get Pro yearly',
					href: CHECKOUT.annual,
					track: 'desktop-plan-annual',
					nofollow: true
				},
				note: 'A year for the price of ten months. No trial.'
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
		},
		{
			id: 'pro-plus',
			name: 'Pro Plus',
			tone: 'sage',
			for: 'For editing on the go',
			offer: larger('Works from your phone', price('pro-plus-monthly'), 'Get Pro Plus', 'plus'),
			yearly: larger(
				'2 months free',
				price('pro-plus-annual'),
				'Get Pro Plus yearly',
				'plus-annual'
			),
			plus: 'Everything in Pro, with:',
			gets: gets(
				'Edit the photos on your computer from your phone',
				'In your own Photoshop, or in PhotoCraft',
				'50 GB of photo storage',
				'Your stored photos as a folder on Windows',
				'3,000 credits every month'
			)
		},
		{
			id: 'pro-max',
			name: 'Pro Max',
			tone: 'deep',
			for: 'For editing every day',
			offer: larger('The most room', price('pro-max-monthly'), 'Get Pro Max', 'max'),
			yearly: larger('2 months free', price('pro-max-annual'), 'Get Pro Max yearly', 'max-annual'),
			plus: 'Everything in Pro Plus, with:',
			gets: gets(
				'500 GB of photo storage, ten times the room',
				'12,000 credits every month, four times as many'
			)
		}
	];

	// The account page sells these, since credits and storage belong to an account.
	function larger(strip: string, amount: string, label: string, track: string) {
		const yearly = track.endsWith('-annual');
		return {
			strip,
			amount,
			per: yearly ? 'a year' : 'a month',
			action: { label, href: CONNECT_ACCOUNT_URL, track: `pricing-plan-${track}` },
			note: yearly
				? 'A year for the price of ten months. Sign in to your account to buy.'
				: 'Sign in to your account to buy. No trial.'
		};
	}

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
			a: 'Yes, every plan. A year costs the same as ten months, so two months are free.'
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
	title="Editmamei pricing: free, and plans from $9 a month"
	description="Edit and design free in Photoshop, GIMP or PhotoCraft. Pro is $9 a month. Pro Plus at $20 and Pro Max at $50 add Remote control, photo storage and credits."
	path="/pricing"
	image="/og/pricing-3.jpg"
	imageAlt="Editmamei pricing: free to start, Pro when you need more."
	schema={[desktopApp, engineApp, connectApp, faqPage(questions)]}
/>

<PageHero title="Free to start." lede="Photos and design are free. Move up when you need more." />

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
