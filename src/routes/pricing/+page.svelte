<script lang="ts">
	import EditionsTable from '#lib/components/EditionsTable.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import PricingPlans, { type Plan } from '#lib/components/PricingPlans.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import {
		CHAT_URL,
		CONNECT_ACCOUNT_URL,
		CONNECT_BUY_PLANS_URL,
		CONNECT_BUY_PRO_URL,
		CONNECT_PRO_URL,
		CONNECT_TERMS_URL,
		TRY_CONNECT_HREF
	} from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp, engineApp, faqPage } from '#lib/seo/schema.ts';
	import { column, outline, textLink } from '#lib/ui.ts';

	// The one pricing page: the subscriptions first, then credits lower down as an add-on. Under each price is one
	// button and a short list. No plan names an expert: the same one can be free or paid by what is asked of it, so
	// the lists say which tools a plan has, each by the name it has in the app and with a link to where it is shown.
	// Pro Max’s credits and storage take the place of Pro Plus’s and are never added to them, so its list says so. Other pages name a price and lead here. A credit is never defined in
	// public copy (owner rule): what one buys can change as the tools do.

	// Pro is sold in the account alone, by the month and by the year on one page: a checkout begun anywhere else can be
	// paid with an address the account does not know.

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
					track: 'pricing-install'
				},
				note: 'For Windows, Mac and Linux.'
			},
			gets: [
				{
					name: 'Photoshop, GIMP and PhotoCraft',
					what: 'Use the one you have. GIMP and PhotoCraft are free.'
				},
				{
					name: 'Light and color',
					what: 'Exposure, contrast, color, and black and white, in layers you can change later.'
				},
				{ name: 'Selections by name', what: 'Say “the sky” or “the red car” to change only that.' },
				{
					name: 'Retouching',
					what: 'Remove objects, people and spots. In Photoshop and PhotoCraft.'
				},
				{ name: 'Raw files', what: 'Develop raw photos before you edit them.' },
				{
					name: 'Text and layer styles',
					what: 'Add titles, shadows and outlines. Shapes too, in Photoshop and PhotoCraft.'
				},
				{
					name: 'A checklist for every edit',
					what: 'The result is checked against what you asked for.'
				},
				{
					name: 'Your choice of AI',
					what: 'Connect Claude or ChatGPT, use your own key, run a free model on your computer, or use Editmamei AI with credits.'
				}
			],
			all: { text: 'See every tool, free and Pro', href: '/engine/tools' }
		},
		{
			id: 'pro',
			name: 'Pro',
			tone: 'lime',
			for: 'For remote control, video and sound',
			offer: {
				strip: '7 days free',
				amount: price('pro-monthly'),
				per: 'a month',
				action: {
					label: 'Start free trial',
					href: CONNECT_BUY_PRO_URL,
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
					href: CONNECT_BUY_PRO_URL,
					track: 'desktop-plan-annual',
					nofollow: true
				},
				note: 'A year for the price of ten months. No trial.'
			},
			plus: 'Everything in Free, plus:',
			gets: [
				{
					id: 'remote-control',
					name: 'Remote control',
					what: 'Edit the photos on your computer from your phone. For Windows and Mac.',
					href: '/desktop/remote'
				},
				{
					id: 'mindsets',
					name: '16 mindsets',
					what: 'Styles that plan the whole edit, such as the Street Photographer. Or make your own.',
					href: '/desktop#mindsets'
				},
				{
					name: 'Photo sets',
					what: 'Give up to 20 photos the same look.',
					href: '/blog/editing-the-whole-shoot'
				},
				{
					name: 'Posters, ads and social posts',
					what: 'Laid out for you, in layers you can edit.',
					href: '/desktop#layouts'
				},
				{
					name: 'Video',
					what: 'Reels, video ads and titles, in up to 4K. Drawn on your computer, not by a video model.',
					href: '/desktop#reels'
				},
				{
					name: 'Music and sound effects',
					what: 'Up to 3 minutes, alone or under your video. Played on your computer, not by a music model.',
					href: '/desktop#sound'
				},
				{
					name: 'Folder batch',
					what: 'Crop, resize and export a whole folder, from Claude Desktop, Claude Code or Cursor.',
					href: '/engine/tools'
				},
				{ name: 'Two computers', what: 'One license covers both.' }
			]
		},
		{
			id: 'pro-plus',
			name: 'Pro Plus',
			tone: 'sage',
			for: 'For editing anywhere',
			offer: larger('Credits included', price('pro-plus-monthly'), 'Get Pro Plus', 'plus'),
			yearly: larger(
				'2 months free',
				price('pro-plus-annual'),
				'Get Pro Plus yearly',
				'plus-annual'
			),
			plus: 'Everything in Pro, plus:',
			gets: [
				{
					name: '3,000 credits every month',
					what: CHAT_URL
						? 'Edit with nothing to install, in Editmamei Chat, Claude or ChatGPT.'
						: 'Edit with nothing to install, in Claude or ChatGPT.',
					href: '#credits'
				},
				{
					name: '50 GB of photo storage',
					what: 'Keep photos in your account and open them on your phone or in Desktop.',
					href: '/desktop/remote#cloud-photos'
				},
				{
					name: 'Photo folder on Windows',
					what: 'Your stored photos show up in File Explorer.',
					href: '/desktop/remote#file-explorer'
				}
			]
		},
		{
			id: 'pro-max',
			name: 'Pro Max',
			tone: 'deep',
			for: 'For editing every day',
			offer: larger('The most room', price('pro-max-monthly'), 'Get Pro Max', 'max'),
			yearly: larger('2 months free', price('pro-max-annual'), 'Get Pro Max yearly', 'max-annual'),
			plus: 'Everything in Pro Plus, with larger amounts:',
			gets: [
				{ name: '12,000 credits every month', what: 'Instead of 3,000.', href: '#credits' },
				{
					name: '500 GB of photo storage',
					what: 'Instead of 50 GB.',
					href: '/desktop/remote#cloud-photos'
				}
			]
		}
	];

	// The account sells these too. Only Pro has a trial.
	function larger(strip: string, amount: string, label: string, track: string) {
		const yearly = track.endsWith('-annual');
		return {
			strip,
			amount,
			per: yearly ? 'a year' : 'a month',
			action: {
				label,
				href: CONNECT_BUY_PLANS_URL,
				track: `pricing-plan-${track}`,
				nofollow: true
			},
			note: yearly
				? 'A year for the price of ten months. No trial. Bought in your account.'
				: 'No trial. Bought in your account.'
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

	const promises = ['No card to start free', 'Cancel any plan anytime', 'Secure checkout by Polar'];

	const questions = [
		{
			q: 'Which one do I need?',
			a: 'To work on your own computer, in Photoshop, GIMP or PhotoCraft, start with Free and add Pro when you need it. To edit the photos on that computer from your phone, get Pro. To edit a photo that is on your phone, or with nothing to install, use credits: your photo is uploaded, edited on our server and deleted after 24 hours, unless you keep it in photo storage. Credits also pay for Editmamei AI, if you pick it in Desktop’s chat. Pro does not include credits, and credits do not unlock Pro. Pro Plus and Pro Max have both, with photo storage.'
		},
		{
			q: 'Can I edit the photos on my computer from my phone?',
			a: `Yes, with Pro, also during the trial. It is called Remote control. The computer has to be on, with Editmamei Desktop running on Windows or a Mac. You choose the folders it can open, and the work happens there, in Photoshop or in PhotoCraft, which is free. Those edits take no credits, and there is a monthly limit on how many steps AI apps can take.${CHAT_URL ? ' If you ask from Editmamei Chat, its AI does use credits.' : ''}`
		},
		{
			q: 'Do I pay for the AI too?',
			a: `In Claude, ChatGPT and other AI apps, the model runs on your own plan. In Desktop’s chat, you pick: a provider that bills you, a free model on your own computer, or Editmamei AI, paid with your credits.${CHAT_URL ? ' Editmamei Chat uses Editmamei AI, so it takes credits too.' : ''}`
		},
		{
			q: 'How are the videos and the music made?',
			a: 'Your AI writes them, and Editmamei makes them on your computer. A video is written as a page and drawn frame by frame. Music is written as notes, and music and sound effects are played on recorded instruments or synthesizers. No image, video or music model makes them.'
		},
		{
			q: 'Do unused credits carry over?',
			a: 'The credits in Pro Plus and Pro Max start fresh each month, in place of the free monthly ones. What is left does not carry over, and it ends with the plan. Credits you buy in a pack don’t expire while your account is open.'
		},
		{
			q: 'What happens to my stored photos if I stop?',
			a: 'We keep them for at least 30 more days, and you can look at them and download them. We send three reminders by email before we delete them. Photo storage is not a backup, so keep your own copies of photos you care about.'
		},
		{
			q: 'I already pay for Pro. Can I move to Pro Plus or Pro Max?',
			a: 'Yes, from your account. Sign in with the email address you bought Pro with: with another one we can’t find your Pro, and you would pay for both. Your plan changes right away and your license key stays the same. You see the price before you pay, and what you already paid for the time left on Pro is taken off. If you move partway through a month, you get credits for the part that is left, and the full number every month after that. During the free trial there is nothing to take off, so the trial ends and you pay the full price.'
		},
		{
			q: 'What if I pay for Pro by the year, or have cancelled it?',
			a: 'From Pro by the year, choose a yearly plan, and it works as above. A monthly plan is a new purchase with a new license key: nothing is taken off, and your year of Pro runs to its end and does not renew. If you have already cancelled Pro, a larger plan is a new purchase too.'
		},
		{
			q: 'Can I move to a smaller plan?',
			a: 'Yes. You keep the plan you have until the end of the time you paid for, and the smaller one starts then. Pro has no photo storage, so if you move to Pro, we keep your stored photos for at least 30 more days, as when you stop. To move to Pro, open Manage billing in your account.'
		},
		{
			q: 'Can I pay by the year?',
			a: 'Yes, every plan. A year costs the same as ten months, so two months are free.'
		},
		{
			q: 'Does the free trial need a card?',
			a: 'Yes. The 7-day trial is on Pro’s monthly plan, and it turns into that plan automatically unless you cancel during the trial. Pro Plus and Pro Max have no trial.'
		},
		{
			q: 'Can I get a refund?',
			a: 'All purchases are final. We don’t refund plans or credits, used or unused, except where the law requires it. To try Pro first, start the 7-day trial and cancel before it ends, and you pay nothing. You can cancel any plan in your account, and it runs to the end of the time you paid for.'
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
	title="Editmamei pricing: free, and plans from $10 a month"
	description="Edit and design free in Photoshop, GIMP or PhotoCraft. Pro is $10 a month with a 7-day trial. Pro Plus at $20 and Pro Max at $50 add credits and photo storage."
	path="/pricing"
	image="/og/pricing-4.jpg"
	imageAlt="Editmamei pricing: free to start. Photos and design are free."
	schema={[desktopApp, engineApp, connectApp, faqPage(questions)]}
/>

<PageHero
	title="Free to start."
	lede="Photos and design are free. Pro adds video, sound, finished layouts and Remote control, which lets you edit the photos on your computer from your phone."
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
					To edit a photo from your phone, or with nothing to install. One balance works in {CHAT_URL
						? 'Editmamei Chat, '
						: ''}Claude, ChatGPT and other AI apps. Your photo is edited on our server and deleted
					after 24 hours.
				</p>
				<p class="mt-2 text-copy text-brand/85">
					Credits also pay for Editmamei AI in Desktop’s chat. Those edits happen on your computer.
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
				Already have Pro? <a href="/desktop/activate" class={textLink}>Activate it</a>,
				<a href={CONNECT_PRO_URL} class={textLink}>manage your plan</a>, or
				<a href="/desktop/remote" class={textLink}>set up Remote control</a>.
			</p>
			<p class="mt-3 text-copy">
				Before you buy, read the <a href={CONNECT_TERMS_URL} class={textLink}>Terms of Service</a>
				and the <a href="/license" class={textLink}>Pro license</a>.
			</p>
		</section>
		<EditionsTable />
	</div>
</div>
