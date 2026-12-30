<script lang="ts">
	import ExpertTile from '#lib/components/ExpertTile.svelte';
	import type { Expert } from '#lib/components/ExpertIcon.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_START_URL, CONNECT_TERMS_URL } from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';
	import { chatApp } from '#lib/seo/schema.ts';
	import { band, column, heading, lead, outline, solid, textLink } from '#lib/ui.ts';

	// The page for Editmamei Chat, the web chat: what it is, what it makes, which AI model to pick and what it costs.
	// A credit is never defined in public copy, so the models are compared by what they do, not by a price.

	// Every one was asked of the chat in these words. The edit and the designs are its own.
	const examples = [
		{
			said: 'Make this feel like golden hour, with a warm orange sky',
			before: '/chat/ride-before.webp',
			beforeAlt: 'A cyclist on a coast road under a pale sky',
			after: '/chat/ride-after.webp',
			afterAlt: 'The same cyclist in warm light under an orange sky',
			width: 640,
			height: 800
		},
		{
			said: 'Make an invitation to Bella’s first birthday, Saturday at 2 in our backyard',
			before: '/chat/puppy.webp',
			beforeAlt: 'A puppy lying in autumn leaves',
			after: '/chat/invite.webp',
			afterAlt: 'An invitation to Bella’s 1st Birthday with the puppy’s photo in a white frame',
			width: 640,
			height: 800
		},
		{
			said: 'Design a tall birthday card for Mia. She’s turning 6 and loves dinosaurs.',
			after: '/chat/card.webp',
			afterAlt: 'A green birthday card for Mia, 6 years, with two dinosaurs',
			width: 560,
			height: 840
		}
	];

	const team: { expert: Expert; what: string }[] = [
		{ expert: 'director', what: 'Picks a look and plans the edit when you leave it open.' },
		{ expert: 'retoucher', what: 'Removes what shouldn’t be there, and repairs what should.' },
		{ expert: 'colorist', what: 'Sets the light and color, in layers.' },
		{
			expert: 'critic',
			what: 'Checks the result against what you asked for, and says what to fix.'
		},
		{
			expert: 'designer',
			what: 'Lays out cards, posters and social posts, with or without a photo.'
		}
	];

	// Where a chat edits. Remote control has no video or sound (the engine's remote policy), so neither place offers them.
	const places = [
		{
			title: 'On our server',
			body: 'Add a photo from your phone or computer. There is nothing to install, and every account can use it.'
		},
		{
			title: 'On your own computer',
			body: 'With Pro, choose My computer when you start a chat. It then edits the photos on that computer, in Photoshop or PhotoCraft. This is Remote control, and it needs Editmamei Desktop on Windows or a Mac.',
			link: { href: '/desktop/remote', text: 'How Remote control works' }
		}
	];

	const steps = [
		{
			title: 'Add a photo, or start from nothing',
			body: 'Up to four photos in a message, 40 MB each. For a card, a poster or a post, words are enough.'
		},
		{
			title: 'Say what you want',
			body: 'You see each step as it happens. The edit goes on when you lock your phone or close the tab.'
		},
		{
			title: 'Download it, or ask for a change',
			body: 'Photos come back as JPEG and designs as PNG. Ask for a PSD to keep the layers.'
		}
	];

	// They can all do the same work with the same editing behind them, so they are described as equals. Time and credits are from our
	// own runs of the same requests on them (2026-12-22, and 2026-12-29 for GPT-6 Luna). What each company keeps is its own policy: check it before changing the words.
	const models = [
		{
			name: 'Claude Haiku',
			pick: 'Every new chat starts here.',
			facts: [
				{
					label: 'Time and credits',
					text: 'It’s quicker, and usually uses fewer credits.'
				},
				{
					label: 'Privacy',
					text: 'Anthropic makes Claude. We send your words and previews with its zero-retention setting on, so they aren’t stored once the model has answered, unless the law requires it or a safety check flags them.',
					link: {
						href: 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention',
						text: 'Anthropic’s data retention page'
					}
				},
				{
					label: 'When it’s busy',
					text: 'It has a limit of its own, so it can be free when Inkling is busy.'
				}
			]
		},
		{
			name: 'GPT-6 Luna',
			pick: 'Takes its time over each step.',
			facts: [
				{
					label: 'Time and credits',
					text: 'It takes longer than Claude Haiku. Many edits use about the same credits, and a harder one can use more.'
				},
				{
					label: 'Privacy',
					text: 'OpenAI makes it. We send your words and previews with zero data retention on, so they aren’t stored once the model has answered, unless the law requires it or a safety check flags a picture.',
					link: {
						href: 'https://developers.openai.com/api/docs/guides/your-data',
						text: 'OpenAI’s data controls page'
					}
				},
				{
					label: 'When it’s busy',
					text: 'It doesn’t share Inkling’s line, so it can be free when Inkling is busy.'
				}
			]
		},
		{
			name: 'Inkling',
			pick: 'Another eye on the same photo.',
			facts: [
				{
					label: 'Time and credits',
					text: 'It reasons more, so it usually takes longer and uses more credits.'
				},
				{
					label: 'Privacy',
					text: 'Cloudflare runs it for us. Its policy is to keep none of your words or previews once the model has answered, and never to train AI on them.',
					link: {
						href: 'https://developers.cloudflare.com/workers-ai/platform/data-usage/',
						text: 'Cloudflare’s policy'
					}
				},
				{
					label: 'When it’s busy',
					text: 'People take turns. The page tells you, and your edit goes on by itself.'
				}
			]
		}
	];

	const facts = [
		{
			title: 'Edited, not redrawn',
			body: 'The chat edits the photo you sent. AI finds things in it and fills in where you remove something; the rest is ordinary editing.'
		},
		{
			title: 'Photos deleted after 24 hours',
			body: 'Uploads and download links last 24 hours. The AI model sees previews of your photo, never the full file.'
		},
		{
			title: 'Past chats stay with you',
			body: 'They’re saved in your own browser, not on our server. Signing out deletes them.'
		}
	];
</script>

<Seo
	title="Editmamei Chat: edit photos in your browser by asking"
	description="Add a photo, say what you want and download the result. Editmamei Chat edits photos and makes cards and posters in your browser. 250 free credits to start."
	path="/chat"
	schema={[chatApp]}
/>

<div class="bg-paper text-brand">
	<section
		class="{column} grid grid-cols-[minmax(0,1fr)] items-center gap-10 pt-10 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[minmax(0,12fr)_minmax(0,10fr)] lg:gap-16"
		aria-labelledby="chat-title"
	>
		<div>
			<p class="text-copy font-bold text-brand/75">Editmamei Chat</p>
			<h1 id="chat-title" class="mt-3 text-display font-[780] text-balance md:mt-4">
				<span class="inline-block">Add a photo.</span>
				<span class="inline-block">Say what you want.</span>
			</h1>
			<p class="mt-5 max-w-[34rem] text-lead text-brand/85 md:mt-7">
				Edit photos and make cards, posters and social posts in your browser, on your phone or your
				computer. Nothing to install, and no other AI app needed.
			</p>
			<div class="mt-7 flex flex-wrap gap-3 md:mt-9">
				<a href={CHAT_START_URL} data-track="chat-hero-open" class={solid}>Start free</a>
				<a href="#models" data-track="chat-hero-models" class={outline}>Which AI model?</a>
			</div>
			<p class="mt-5 max-w-[34rem] text-copy text-brand/75">
				250 free credits to start, and up to 100 more each month on your sign-up date.
			</p>
		</div>
		<figure class="m-0 bg-sage p-4 md:p-6">
			{@render said('Make a poster for our classic car show, June 14 at Riverside Park')}
			<div class="mt-4 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-end gap-3 md:gap-4">
				<div>
					<img
						src="/chat/car.webp"
						alt="An old orange Mercedes parked on a street"
						width="640"
						height="800"
						class="block h-auto w-full"
					/>
					<p class="mt-2 text-fine">The photo</p>
				</div>
				<div>
					<img
						src="/chat/poster.webp"
						alt="A poster: Classic Car Show, June 14, Riverside Park, over the orange Mercedes"
						width="640"
						height="800"
						class="block h-auto w-full"
					/>
					<p class="mt-2 text-fine">The chat’s poster</p>
				</div>
			</div>
		</figure>
	</section>

	<section class="bg-sage {band}" aria-labelledby="examples-title">
		<div class={column}>
			<h2 id="examples-title" class={heading}>Ask the way you’d ask a friend.</h2>
			<p class={lead}>
				Real requests, word for word, with the edits and designs the chat came up with.
			</p>
			<ul class="mt-8 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-6">
				{#each examples as x (x.said)}
					<li class="flex flex-col gap-4 bg-white p-4 md:p-5">
						{@render said(x.said)}
						<div class="mt-auto grid items-end gap-3 {x.before ? 'grid-cols-2' : 'px-[25%]'}">
							{#if x.before}
								<img
									src={x.before}
									alt={x.beforeAlt}
									width={x.width}
									height={x.height}
									loading="lazy"
									class="block h-auto w-full"
								/>
							{/if}
							<img
								src={x.after}
								alt={x.afterAlt}
								width={x.width}
								height={x.height}
								loading="lazy"
								class="block h-auto w-full"
							/>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="{band} pb-0 md:pb-0" aria-labelledby="team-title">
		<div class={column}>
			<h2 id="team-title" class={heading}>Who works on your photo.</h2>
			<p class={lead}>
				Leave it open and they plan it together. Ask for something exact, like a crop, and you get
				just that.
			</p>
			<ul class="mt-8 grid gap-7 sm:grid-cols-2 md:mt-12 md:gap-10 lg:grid-cols-5 lg:gap-8">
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
			<p class="mt-8 max-w-[42rem] text-copy text-brand/85 md:mt-10">
				Video and music are made in <a href="/desktop#team" class={textLink}>Editmamei Desktop</a>,
				where the whole team of eight works.
			</p>
		</div>
	</section>

	<section class="{band} pb-0 md:pb-0" aria-labelledby="places-title">
		<div class={column}>
			<h2 id="places-title" class={heading}>Two places it can edit.</h2>
			<div class="mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
				{#each places as p (p.title)}
					<div class="border-t-2 border-brand pt-4">
						<h3 class="text-card font-bold">{p.title}</h3>
						<p class="mt-2 text-copy text-brand/85">{p.body}</p>
						{#if p.link}<p class="mt-3 text-copy">
								<a href={p.link.href} class={textLink}>{p.link.text}</a>
							</p>{/if}
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class={band} aria-labelledby="how-title">
		<div class={column}>
			<h2 id="how-title" class={heading}>How it works.</h2>
			<ol class="mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
				{#each steps as s, i (s.title)}
					<li class="border-t-2 border-brand pt-4">
						<h3 class="text-card font-bold">{i + 1}. {s.title}</h3>
						<p class="mt-2 text-copy text-brand/85">{s.body}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section
		id="models"
		class="scroll-mt-16 bg-brand-deep text-paper {band}"
		aria-labelledby="models-title"
	>
		<div class={column}>
			<h2 id="models-title" class="{heading} text-white">Three AI models. The same studio.</h2>
			<p class="mt-4 max-w-[42rem] text-lead text-paper/80 md:mt-5">
				The model reads your request, looks at the photo and works the editing tools. All three can
				do everything the chat does, and they don’t always make the same choices. If one doesn’t
				give you what you pictured, ask another.
			</p>
			<div class="mt-8 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-8 lg:gap-12">
				{#each models as m (m.name)}
					<div class="border-t-2 border-accent pt-5">
						<h3 class="text-card font-bold text-white">{m.name}</h3>
						<p class="mt-2 text-lead text-paper">{m.pick}</p>
						<dl class="mt-6 grid gap-4 text-copy">
							{#each m.facts as f (f.label)}
								<div>
									<dt class="font-bold text-white">{f.label}</dt>
									<dd class="mt-0.5 text-paper/80">
										{f.text}
										{#if f.link}
											<a
												href={f.link.href}
												rel="noopener noreferrer"
												class="text-paper underline underline-offset-4 hover:text-white"
												>{f.link.text}</a
											>
										{/if}
									</dd>
								</div>
							{/each}
						</dl>
					</div>
				{/each}
			</div>
			<p class="mt-10 max-w-[46rem] text-copy text-paper/80">
				<strong class="text-white">Editmamei doesn’t log your conversation with any of them.</strong
				>
				The chat you have open is held on our server so your edit can finish, and it’s deleted 24 hours
				after you last use it.
			</p>
			<p class="mt-4 max-w-[46rem] text-copy text-paper/80">
				You pick the model under the message box. A chat stays on the model it started with, so
				picking another one starts a new chat.
			</p>
			<p class="mt-8 max-w-[46rem] text-fine text-paper/75">
				Editmamei is an independent product, not affiliated with OpenAI or Anthropic.
			</p>
		</div>
	</section>

	<section class={band} aria-labelledby="credits-title">
		<div class={column}>
			<h2 id="credits-title" class={heading}>One balance pays for all of it.</h2>
			<p class={lead}>
				The AI and the editing both use credits. How many depends on the model you pick and how much
				work the edit takes. Your account in the chat shows what you have left and where this
				month’s went.
			</p>
			<p class="mt-4 max-w-[42rem] text-copy text-brand/85">
				It’s the same account and the same credits as Editmamei Connect. After the free ones, 2,000
				credits are {price('connect-pack-2000')} and 5,000 are {price('connect-pack-5000')}.
				<a href="/pricing#credits" data-track="chat-pricing" class={textLink}>See the prices</a>.
			</p>
			<div class="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
				{#each facts as f (f.title)}
					<div class="border-t-2 border-brand pt-4">
						<h3 class="text-card font-bold">{f.title}</h3>
						<p class="mt-2 text-copy text-brand/85">{f.body}</p>
					</div>
				{/each}
			</div>
			<p class="mt-8 text-copy text-brand/85">
				The details are in <a href="/privacy#chat" class={textLink}
					>the chat’s chapter of the privacy policy</a
				>
				and the <a href={CONNECT_TERMS_URL} class={textLink}>Terms of Service</a>.
			</p>
		</div>
	</section>

	<section class="bg-accent text-brand-deep {band}" aria-labelledby="open-title">
		<div class={column}>
			<h2 id="open-title" class={heading}>Try it on a photo of yours.</h2>
			<a href={CHAT_START_URL} data-track="chat-closing-open" class="{solid} mt-7">Start free</a>
			<p class="mt-8 max-w-[46rem] text-copy">
				Already use Claude or ChatGPT?
				<a href="/connect" data-track="chat-xlink-connect" class={textLink}>Add Editmamei Connect</a
				>
				and edit there. Want video and sound too, or to work in your own Photoshop?
				<a href="/desktop" data-track="chat-xlink-desktop" class={textLink}>See Editmamei Desktop</a
				>.
			</p>
		</div>
	</section>
</div>

{#snippet said(words: string)}
	<p
		class="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-sm border border-prompt-border bg-cream px-4 py-3 text-copy text-brand"
	>
		{words}
	</p>
{/snippet}
