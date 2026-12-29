<script lang="ts">
	import Sentences from '#lib/components/Sentences.svelte';
	import { onDestroy } from 'svelte';
	import ConnectFlow from '#lib/components/connect/ConnectFlow.svelte';
	import ConnectHero from '#lib/components/connect/ConnectHero.svelte';
	import ProductLinks from '#lib/components/ProductLinks.svelte';
	import { connectNav } from '#lib/content/surfaces.ts';
	import UseCases from '#lib/components/connect/UseCases.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { connectApp, connectFilmVideo } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { mediaUrl, startOnPicture } from '#lib/media.ts';
	import { band, column, heading, lead, outline, solid, textLink } from '#lib/ui.ts';
	import {
		CHATGPT_APP_URL,
		CLAUDE_CONNECTOR_URL,
		CONNECT_MCP_URL,
		CONNECT_PRIVACY_URL,
		CONNECT_TERMS_URL,
		TRY_CONNECT_HREF
	} from '#lib/links.ts';

	// The page for Editmamei Connect, the hosted product. connect.editmamei.com
	// has the sign-up, setup, the tool list and Connect's own Terms and Privacy
	// Policy; this page shows it and hands off. Two rules: the editor running
	// underneath is never named, and a credit is never defined in public copy.

	let copied = $state(false);
	let copiedTimer = 0;
	onDestroy(() => clearTimeout(copiedTimer));
	async function copyUrl() {
		try {
			await navigator.clipboard.writeText(CONNECT_MCP_URL);
			copied = true;
			track('connect-copy-url');
			clearTimeout(copiedTimer);
			copiedTimer = window.setTimeout(() => (copied = false), 2000);
		} catch {
			/* no clipboard access; the URL is on screen to select */
		}
	}

	// What happens to the photo. Checked against Connect's privacy policy and
	// the product facts (AI is used to select, and to fill where something is
	// removed; everything else is ordinary editing).
	const facts = [
		{
			title: 'Edited, not redrawn',
			body: 'Selections, masks, adjustments and retouching, on the photo you sent. AI finds things in the photo and fills in where you remove something; the rest is ordinary editing.'
		},
		{
			title: 'Deleted after 24 hours',
			body: 'Uploaded photos are deleted 24 hours after upload, and download links stop working after 24 hours.'
		},
		{
			title: 'Your AI checks its work',
			body: 'It gets measurements and small previews of the photo. Your AI app handles a preview like any photo you put in a chat.'
		}
	];

	// Things to ask, by what the photo is for: plain requests, each one something Connect’s tools do.
	const prompts = [
		{
			title: 'Clean it up',
			asks: [
				'Remove the trash can on the left side of the photo.',
				'Clean up the dust spots and small blemishes.',
				'Make it brighter and fix the colors.',
				'Smooth the skin a little. Keep it natural.'
			]
		},
		{
			title: 'Sell it online',
			asks: [
				'Turn this into a product photo for my Etsy shop, on a pure white background.',
				'Show me this shirt in navy, olive and burgundy.',
				'Cut out the product and give me a transparent PNG.',
				'Put the product on a soft gray background.'
			]
		},
		{
			title: 'Post it',
			asks: [
				'Blur the background like portrait mode.',
				'Make it black and white with a dramatic sky.',
				'Split this panorama into an Instagram carousel.',
				'Give it a faded vintage film look.'
			]
		},
		{
			title: 'Have fun',
			asks: [
				'Make a sticker of my dog with a white border.',
				'Turn these photos into a collage.',
				'Make a meme. Top text: “Monday morning”. Bottom text: “Already tired”.',
				'Turn this into a demotivational poster titled “Ambition”.'
			]
		}
	];

	// The mindsets an open request can take on, as Connect names them.
	const mindsets = [
		'Family Photographer',
		'Darkroom Printer',
		'Cinematographer',
		'Documentarian',
		'Explorer',
		'Action Photographer'
	];

	const goodToKnow = [
		{
			title: 'What you get back',
			body: 'The finished photo as JPEG, PNG, WebP or TIFF, or a layered PSD to keep working on.'
		},
		{
			title: 'Up to 50 photos at a time',
			body: 'Send up to 50 photos on one upload link, and crop up to ten at once for the same place, such as Instagram. Very large photos open scaled down to fit.'
		},
		{
			title: 'Raw files',
			body: 'Raw photos need the larger workspace. You can switch to it in your Connect account, and it uses more credits.'
		},
		{
			title: 'Which AI apps',
			body: 'Connect is a hosted MCP server, a connector your AI app signs in to. Edit photos with Claude, ChatGPT, Cursor, VS Code, Muse and others that add connectors.'
		}
	];
</script>

<Seo
	title="Edit photos with ChatGPT or Claude: Editmamei Connect"
	description="Edit your photos in ChatGPT, Claude or another AI app. Send one from your phone, say what you want, and get it back edited with real tools, not redrawn."
	path="/connect"
	image="/og/connect-3.jpg"
	imageAlt="Editmamei Connect: send a photo, get it back edited. Beside it, red flowers on a lava field before and after, everything else in black and white."
	schema={[connectApp, connectFilmVideo]}
/>

<ConnectHero startHref={TRY_CONNECT_HREF} />

<ProductLinks product={connectNav} class="pb-14 md:pb-20" />

<UseCases />

<!-- How it works. `how-it-works` stays as an alias for older links. -->
<section id="how" class="scroll-mt-16 bg-brand-deep text-paper {band}" aria-labelledby="how-title">
	<span id="how-it-works" class="block"></span>
	<div class={column}>
		<h2 id="how-title" class="{heading} text-white">
			Edited on our server, sent back as a download.
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-paper/80 md:mt-5">
			Your AI plans the edit in the chat. Editmamei’s server does each step on your photo and shows
			your AI a small preview, so it can check its work. The finished photo comes back as a
			download.
		</p>

		<div class="mt-10 md:mt-14">
			<ConnectFlow />
			<p class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-fine text-paper/80">
				<span class="flex items-center gap-2"
					><span class="inline-block w-8 border-t-[3px] border-accent"></span>Your photo, to and
					from Editmamei</span
				>
				<span class="flex items-center gap-2"
					><span class="inline-block w-8 border-t-[3px] border-dashed border-[#ff9b70]"></span>The
					conversation with your AI</span
				>
			</p>
		</div>

		<div class="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
			{#each facts as f (f.title)}
				<div class="border-t border-white/22 pt-4">
					<h3 class="text-card font-bold text-white">{f.title}</h3>
					<p class="mt-2 text-copy text-paper/80">{f.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-copy text-paper/80">
			The details are in
			<a href={CONNECT_PRIVACY_URL} class="font-semibold text-accent underline underline-offset-4"
				>Connect’s chapter of the privacy policy</a
			>.
		</p>
	</div>
</section>

<div class="bg-paper text-brand">
	<!-- The directors (Connect calls them mindsets), and things to ask -->
	<section id="mindsets" class="scroll-mt-16 {band}" aria-labelledby="mindsets-title">
		<div class="{column} grid gap-8 lg:grid-cols-2 lg:gap-16">
			<div>
				<h2 id="mindsets-title" class={heading}>
					Say “make it better,” and a director takes it on.
				</h2>
				<p class={lead}>
					Your AI picks the one that fits the photo: how that kind of photographer would crop it,
					light it and color it. It tells you which one it chose and what it plans to change, then
					waits for your go.
				</p>
			</div>
			<div>
				<ul class="border-b border-brand/20 text-lead font-bold sm:grid sm:grid-cols-2 sm:gap-x-8">
					{#each mindsets as m (m)}<li class="border-t border-brand/20 py-3">The {m}</li>{/each}
				</ul>
				<p class="mt-6 max-w-[42rem] text-copy text-brand/85">
					These are six of the sixteen. Connect calls them mindsets. You can name one, or turn them
					off in your settings.
					<a
						href="/blog/editmamei-connect-mindsets"
						data-tracked
						onclick={() => track('connect-open-mindsets')}
						class={textLink}>Read more about mindsets</a
					>.
				</p>
			</div>
		</div>
	</section>

	<!-- Connect’s own setup page and its old tools page lead here. -->
	<section id="prompts" class="scroll-mt-16 bg-sage {band}" aria-labelledby="prompts-title">
		<div class={column}>
			<h2 id="prompts-title" class={heading}>Or ask for exactly what you want.</h2>
			<p class={lead}>
				Say it like this, with a photo of your own. If it’s not quite right, say “undo that” or
				“make it subtler.”
			</p>
			<div class="mt-8 grid gap-10 md:mt-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
				{#each prompts as group (group.title)}
					<div>
						<h3 class="text-card font-bold">{group.title}</h3>
						<ul class="mt-3 border-b border-brand/20 text-copy">
							{#each group.asks as ask, i (ask)}
								<li class="border-t border-brand/20 py-3 {i > 2 ? 'max-md:hidden' : ''}">
									“{ask}”
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Set up once -->
	<section
		id="start"
		class="scroll-mt-16 bg-accent text-brand-deep {band}"
		aria-labelledby="setup-title"
	>
		<div class={column}>
			<h2 id="setup-title" class={heading}>
				<Sentences text="Set it up once. Then it’s on your phone." />
			</h2>
			<ol class="mt-8 grid gap-9 md:mt-12 lg:grid-cols-3 lg:gap-10">
				<li class="min-w-0 border-t-2 border-brand-deep pt-4">
					<h3 class="text-card font-bold">1. Add Connect</h3>
					<p class="mt-2 text-copy">In Claude or ChatGPT, open Connect’s page and add it.</p>
					<div class="mt-4 flex flex-wrap gap-3">
						<a
							href={CLAUDE_CONNECTOR_URL}
							target="_blank"
							rel="noopener"
							data-track="connect-add-to-claude-clicked"
							class={solid}>Add to Claude</a
						>
						<a
							href={CHATGPT_APP_URL}
							target="_blank"
							rel="noopener"
							data-track="connect-add-to-chatgpt-clicked"
							class={solid}>Add to ChatGPT</a
						>
					</div>
					<p class="mt-5 text-copy">
						Other AI apps take this address as a connector, often called a custom connector.
					</p>
					<div class="mt-3 flex items-center gap-2 rounded-xl bg-white p-1.5 pl-3.5">
						<code class="min-w-0 flex-1 font-mono text-fine break-words"
							>{#each CONNECT_MCP_URL.split(/(?=\/mcp)/) as part (part)}{part}<wbr />{/each}</code
						>
						<button
							type="button"
							data-tracked
							onclick={copyUrl}
							class="min-h-11 flex-none rounded-lg bg-brand px-4 text-fine font-bold text-white"
							>{copied ? 'Copied' : 'Copy'}</button
						><span class="sr-only" aria-live="polite">{copied ? 'Link copied' : ''}</span>
					</div>
				</li>
				<li class="border-t-2 border-brand-deep pt-4">
					<h3 class="text-card font-bold">2. Sign up with your email</h3>
					<p class="mt-2 text-copy">
						Your AI app opens Connect’s sign-in. Confirm your email and you’re in, with 250 free
						credits to start.
					</p>
				</li>
				<li class="border-t-2 border-brand-deep pt-4">
					<h3 class="text-card font-bold">3. Edit from your phone</h3>
					<p class="mt-2 text-copy">
						A connector you add in Claude comes with you to the Claude app on your phone. Ask for an
						edit and Connect sends you a link to add the photo.
					</p>
				</li>
			</ol>

			<!-- The launch film has a soundtrack, so it waits for a click instead of autoplaying. -->
			<figure id="demo" class="m-0 mt-12 scroll-mt-20 md:mt-16">
				<video
					class="aspect-video w-full bg-black"
					controls
					playsinline
					preload="none"
					poster="/connect/connect-launch-poster-2.webp"
					width="1920"
					height="1080"
					onclick={startOnPicture}
					onplay={() => track('connect-video-play')}
					aria-label="The Editmamei Connect launch film: adding Connect to Claude, sending a photo from a phone, the edit steps, and the download link."
				>
					<source
						src={mediaUrl('connect/connect-launch-720.mp4')}
						type="video/mp4"
						media="(max-width: 640px)"
					/>
					<source src={mediaUrl('connect/connect-launch-1080.mp4')} type="video/mp4" />
				</video>
				<figcaption class="mt-3 text-fine">
					A real Connect session, from adding the connector to the download link. 70 seconds, with
					sound.
				</figcaption>
			</figure>
		</div>
	</section>

	<!-- Credits, and good to know -->
	<section class={band} aria-labelledby="credits-title">
		<div class={column}>
			<h2 id="credits-title" class={heading}>
				<Sentences text="Free to start. Pay as you go after that." />
			</h2>
			<p class={lead}>
				250 credits when you sign up, and a top-up of up to 100 more each month on your sign-up
				date. Then 2,000 credits for {price('connect-pack-2000')}, or 5,000 for {price(
					'connect-pack-5000'
				)}. Pack credits don’t expire while your account is open.
			</p>
			<div class="mt-7 flex flex-wrap gap-3">
				<a
					href={TRY_CONNECT_HREF}
					data-tracked
					onclick={() => track('connect-start-setup')}
					class={solid}>Start free</a
				>
				<a href="/pricing#credits" class={outline}>See pricing</a>
			</div>

			<h2 id="know-title" class="sr-only">Good to know</h2>
			<dl class="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 md:gap-10 lg:grid-cols-4">
				{#each goodToKnow as item (item.title)}
					<div class="border-t-2 border-brand pt-4">
						<dt class="text-card font-bold">{item.title}</dt>
						<dd class="mt-2 text-copy text-brand/85">{item.body}</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-12 max-w-[46rem] text-copy text-brand/85">
				Have Photoshop, GIMP or PhotoCraft?
				<a
					href="/desktop"
					data-tracked
					onclick={() => track('connect-xlink-desktop')}
					class={textLink}>Editmamei Desktop</a
				>
				edits on your own computer, and makes design, video and sound too.
			</p>
			<p class="mt-6 text-fine text-brand/75">
				Connect has its own
				<a href={CONNECT_TERMS_URL} class="font-semibold text-brand underline underline-offset-2"
					>Terms of Service</a
				>
				and its own
				<a href={CONNECT_PRIVACY_URL} class="font-semibold text-brand underline underline-offset-2"
					>chapter in our privacy policy</a
				>.
			</p>
		</div>
	</section>
</div>
