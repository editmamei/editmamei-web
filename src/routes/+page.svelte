<script lang="ts">
	// The Design Studio home, short on purpose. The first screen says what Editmamei is
	// and how to get it, with no demo. Then the team, the comparison with a redraw, what the team makes and the products.
	// No Pro labels here: Home describes the team, and /desktop and /pricing say what each plan has
	// (maint#776). So the first screen, beside Install free, promises no plan and no check.
	// A phone is promised only what it can use there: photos and social posts, through
	// Connect or the web chat. Video, sound and layouts need the desktop app.
	import ExpertIcon, { type Expert } from '#lib/components/ExpertIcon.svelte';
	import ScoreLanes from '#lib/components/home/ScoreLanes.svelte';
	import SpotMusic from '#lib/components/home/SpotMusic.svelte';
	import StudioRing from '#lib/components/home/StudioRing.svelte';
	import CompareLens from '#lib/components/landing/CompareLens.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { lazyPoster } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { CHAT_PAGE, CHAT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { mediaUrl, startOnPicture } from '#lib/media.ts';
	import { spotScoreNote } from '#lib/content/studio.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp } from '#lib/seo/schema.ts';
	import { heading, outline, solid, textLink } from '#lib/ui.ts';

	// One page for everyone. Only the button differs: a computer installs Desktop, a
	// phone or tablet can't, so there it says Get started and leads to Connect. Where the
	// build has the web chat, a computer is offered it as a text link beside Install.
	const INSTALL_HREF = '/desktop/download';

	const caption = 'pt-3 text-fine text-brand/85';
	const picture =
		'block w-full object-cover lg:h-[min(412px,calc((100vw-140px)*0.3466))] lg:aspect-auto';

	// The critic's own boxes, as percentages of the photo.
	const marks = [
		{ n: 1, left: 63.1, top: 53.5, width: 10.2, height: 41.9 },
		{ n: 2, left: 0.3, top: 60.7, width: 34.1, height: 16.7 }
	];
	const notes = [
		'The rider holds 9% of the attention. This style wants 30%.',
		'The wall pulls 19%. Darken it or crop past it.'
	];
	// The experts' cards share one shape: a picture of the expert's own work, the name, what they do,
	// and a line about that picture. Every frame has the proportions of the cyclist photo, so the
	// critic's boxes land where the critic drew them.
	const frame = 'relative aspect-[1400/912] overflow-hidden';
	const fill = 'absolute inset-0 h-full w-full object-cover';
	const card = 'flex min-w-0 flex-col';
	const role = 'mt-4 flex items-center gap-3 text-card font-bold text-white';
	const does = 'mt-1.5 text-copy text-paper/80';
	const about = 'mt-3 border-l-2 border-accent pl-3.5 text-fine text-paper';

	// One photo and one request, given to two models (the runs of 2026-12-20, maint#196).
	const request =
		'Bring back some depth in the mountains and the fog, and make the boats and houses pop a little. Keep it natural and moody.';
	const results = [
		{ id: 'photo', name: 'The photo', alt: 'A harbor town under foggy mountains, as shot' },
		{
			id: 'haiku',
			name: 'Claude Haiku 5.5',
			alt: 'The harbor edited by Claude Haiku: darker mountains, brighter boats and houses'
		},
		{
			id: 'deepseek',
			name: 'DeepSeek V4.1 Flash',
			alt: 'The harbor edited by DeepSeek: almost the same picture'
		}
	];

	// What Connect gives every account, on a phone too. Its layout maker is open to everyone.
	const connectMakes = 'Photos, cards, posters, stories, collages and stickers.';
	const cardLink = `${outline} mt-auto`;
	const tools = 'mt-1.5 block text-copy text-brand/85';
</script>

<Seo
	title="Editmamei: AI design team for Photoshop, GIMP, PhotoCraft"
	description="Say what you need, and a team of experts does the work in Photoshop, GIMP or PhotoCraft, in layers you can edit. Free to start on Windows, Mac and Linux."
	path="/"
	schema={[desktopApp, connectApp]}
/>

{#snippet named(expert: Expert)}
	<h3 class={role}><ExpertIcon {expert} class="-ml-1.5 size-16 sm:size-14" />The {expert}</h3>
{/snippet}

{#snippet pair(id: string, alt: string)}
	<div class="{frame} grid grid-cols-2 gap-0.5">
		{#each ['Before', 'After'] as name (name)}
			<div class="relative">
				<img
					src="/landing/experts/{id}-{name.toLowerCase()}.webp"
					alt="{alt}, {name.toLowerCase()}"
					loading="lazy"
					class={fill}
				/>
				<span
					class="lp-glass absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-fine font-semibold text-white"
					>{name}</span
				>
			</div>
		{/each}
	</div>
{/snippet}

<div class="bg-paper text-brand">
	<!-- The first screen: with the header above it, one screen high. A phone's is measured without its browser's
	     bars (lvh), which float over the page, so the next section does not show behind them. -->
	<section
		class="relative isolate flex flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-18 text-center max-md:min-h-[calc(100lvh-4rem)] md:min-h-[min(calc(100svh-4rem),52rem)] md:px-10 md:pt-24 md:pb-24 [@media(max-height:480px)]:pt-8"
	>
		<div
			class="absolute inset-0 -z-10 [mask-image:linear-gradient(black_45%,transparent_90%)]"
			aria-hidden="true"
		>
			<StudioRing />
		</div>
		<p
			class="font-headline text-[clamp(3.1rem,17.4vw,9.75rem)] leading-none font-extrabold tracking-[-0.01em] [@media(max-height:480px)]:text-[4.5rem]"
		>
			Editmamei
		</p>
		<h1
			class="mt-6 max-w-[21.25rem] text-section font-bold text-balance md:mt-8 md:max-w-[47.5rem]"
		>
			Your AI design team.
		</h1>
		<p class="mt-4 max-w-[20.6rem] text-lead text-balance text-brand/85 md:mt-5 md:max-w-[36rem]">
			Say what you need. A team of experts does the work in real design software, so you can still
			edit the result by hand.
		</p>
		<div class="mt-7 mb-5 flex w-full flex-wrap justify-center gap-3 md:mt-10 md:mb-6">
			<a href={INSTALL_HREF} data-track="home-hero-install" class="{solid} phone:hidden"
				>Install free</a
			>
			<span class="hidden phone:contents">
				<a href={TRY_CONNECT_HREF} data-track="home-hero-get-started" class={solid}>Get started</a>
			</span>
			<a href="#team" data-track="home-hero-meet-team" class={outline}>Meet the team</a>
		</div>
		<p class="text-copy text-balance text-brand/75">
			<span class="phone:hidden"
				>For Windows, Mac and Linux. Works with the Photoshop, GIMP or PhotoCraft you already have{#if CHAT_URL}.
					Or
					<a href={CHAT_PAGE} data-track="home-hero-chat" class={textLink}>edit in your browser</a
					>.{:else}.{/if}</span
			>
			<span class="hidden phone:inline"
				>{#if CHAT_URL}Photos and social posts, right on your phone.{:else}Photos and social posts
					on your phone, in ChatGPT, Claude or another AI app.{/if}<br /><a
					href="/desktop"
					data-track="home-hero-see-desktop"
					class="inline-flex min-h-11 items-center {textLink}"
					>Get the desktop app for video and sound</a
				></span
			>
		</p>
	</section>

	<!-- The experts: what each one does, beside a piece of its own work. -->
	<section id="team" class="scroll-mt-16 bg-brand-deep text-paper" aria-labelledby="experts-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-32">
			<h2 id="experts-title" class="{heading} max-w-[52rem] text-white">Meet the team.</h2>
			<p class="mt-4 max-w-[42rem] text-lead text-paper/80 md:mt-5">
				Each expert has one job, from planning the edit to checking the result. Here is a real piece
				of work from each.
			</p>
			<ul class="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 md:gap-y-16 xl:grid-cols-4">
				<li class={card}>
					{@render pair('director', 'A mountain lake')}
					{@render named('director')}
					<p class={does}>Picks the look and plans the work. Sixteen styles, or teach it yours.</p>
					<p class={about}>
						This style is the Darkroom Printer. It starts with where the light falls.
					</p>
				</li>
				<li class={card}>
					{@render pair('retoucher', 'A headland behind a boat’s wire')}
					{@render named('retoucher')}
					<p class={does}>Removes what shouldn’t be there, and repairs what should.</p>
					<p class={about}>The boat’s wire took three tries. It threw out the first two.</p>
				</li>
				<li class={card}>
					{@render pair('colorist', 'A cyclist on a coast road')}
					{@render named('colorist')}
					<p class={does}>Sets the light and color, in layers you can change.</p>
					<p class={about}>
						Five layers: clear the haze, punch, golden hour, bluer sea, warm highlights.
					</p>
				</li>
				<li class={card}>
					<div class={frame}>
						<img
							src="/landing/studio/ride-after-800.webp"
							width="800"
							height="521"
							alt="The same cyclist, with two areas boxed and numbered by the critic"
							loading="lazy"
							class={fill}
						/>
						{#each marks as m (m.n)}
							<div
								class="absolute border-2 border-accent"
								style="left: {m.left}%; top: {m.top}%; width: {m.width}%; height: {m.height}%"
								aria-hidden="true"
							>
								<span
									class="absolute bottom-full -left-0.5 min-w-6 bg-accent px-1.5 text-center text-fine font-bold text-brand-deep"
									>{m.n}</span
								>
							</div>
						{/each}
					</div>
					{@render named('critic')}
					<p class={does}>Measures the result against the plan, and says what to fix.</p>
					<ol class="{about} grid gap-1.5">
						{#each notes as note, i (note)}
							<li class="flex gap-2">
								<span class="flex-none font-bold text-accent">{i + 1}</span>
								<span>{note}</span>
							</li>
						{/each}
					</ol>
				</li>
				<li class={card}>
					<div class="{frame} flex items-start gap-1.5 bg-white/6 p-3">
						<img
							src="/landing/studio/ad-shelter-360.webp"
							width="360"
							height="540"
							alt="A bus shelter poster for cycling tours: Ride the long way"
							loading="lazy"
							class="block h-full w-auto"
						/>
						<div class="flex h-full min-w-0 flex-1 flex-col gap-1.5">
							<img
								src="/landing/studio/ad-billboard-800.webp"
								width="1440"
								height="480"
								alt="The same ad as a billboard"
								loading="lazy"
								class="block h-auto w-full"
							/>
							<!-- Shared out by their proportions, so both come out equally tall. -->
							<div class="flex items-start gap-1.5">
								<div class="min-w-0 flex-[1_1_0%]">
									<img
										src="/landing/studio/ad-feed-450.webp"
										width="450"
										height="450"
										alt="The same ad as a feed post"
										loading="lazy"
										class="block h-auto w-full"
									/>
								</div>
								<div class="min-w-0 flex-[0.5625_1_0%]">
									<img
										src="/landing/studio/ad-story-300.webp"
										width="300"
										height="533"
										alt="The same ad as a story"
										loading="lazy"
										class="block h-auto w-full"
									/>
								</div>
							</div>
						</div>
					</div>
					{@render named('designer')}
					<p class={does}>Turns a photo into posters and ads, with every piece on its own layer.</p>
					<p class={about}>
						The cyclist in four sizes: billboard, bus shelter, story and feed post.
					</p>
				</li>
				<li class={card}>
					<div class="{frame} flex items-center bg-black">
						<!-- No speech, so no captions: the line it shows is in the label. -->
						<video
							controls
							playsinline
							preload="none"
							use:lazyPoster={'/landing/studio/spot-line-800.webp'}
							width="1280"
							height="692"
							class="block h-auto w-full"
							aria-label="The video ad, eight seconds with music: Some roads are worth the long way"
							onclick={startOnPicture}
							onplay={() => track('home-film-played')}
						>
							<source src={mediaUrl('desktop/studio-spot-1280.mp4')} type="video/mp4" />
						</video>
					</div>
					{@render named('filmmaker')}
					<p class={does}>Makes the video, frame by frame, on your computer.</p>
					<p class={about}>The cyclist’s ad: eight seconds, 192 frames. Press play.</p>
				</li>
				<li class={card}>
					<div class="{frame} bg-white/6"><SpotMusic /></div>
					{@render named('composer')}
					<p class={does}>Writes the music to fit the video, note by note.</p>
					<p class={about}>The ad’s music, as its composer planned it: “{spotScoreNote}”</p>
				</li>
				<li class={card}>
					<div class="{frame} grid grid-cols-2 gap-0.5">
						{#each ['A fjord in autumn', 'A fishing village under a rainbow', 'A red house on an island', 'Red cabins below a mountain'] as alt, i (alt)}
							<div class="relative">
								<img
									src="/landing/experts/producer-{i + 1}.webp"
									{alt}
									loading="lazy"
									class={fill}
								/>
								{#if i === 0}
									<span
										class="absolute top-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-fine font-bold text-brand-deep"
										>Edited first</span
									>
								{/if}
							</div>
						{/each}
					</div>
					{@render named('producer')}
					<p class={does}>
						Carries one look across a set of up to 20 photos, each with its own settings.
					</p>
					<p class={about}>One photo was edited. The rest of the trip follows it.</p>
				</li>
			</ul>
			<p class="mt-12 max-w-[60rem] text-fine text-paper/70">
				The cycling company is made up. The critic’s notes are its own, shortened. Photos on
				Unsplash: Adam Vradenburg, Margo Evardson, Joshua Kettle.
			</p>
		</div>
	</section>

	<!-- Edited, not redrawn: the same comparison as on /desktop. -->
	<CompareLens layersTrack="home-layers-link" />

	<!-- The set of tools, and something made with each kind. -->
	<section
		id="work"
		class="mx-auto max-w-[83rem] scroll-mt-16 px-4 pt-6 pb-12 md:px-10 md:pt-6 md:pb-20"
		aria-labelledby="work-title"
	>
		<h2 id="work-title" class={heading}>What the team can make.</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-brand/85 md:mt-5">
			Ask the same way, whether the work happens in Photoshop, GIMP or PhotoCraft.
		</p>
		<div
			class="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-13 md:gap-5 lg:grid-cols-[420fr_293fr_248fr_307fr]"
		>
			<figure class="m-0 max-lg:col-span-2">
				<div class="grid grid-cols-2 gap-1">
					{#each [{ n: 0, name: 'Before', alt: 'A lake at sunset as shot, almost black' }, { n: 8, name: 'After', alt: 'The same lake after the edit, with the water back and the sky glowing' }] as shot (shot.name)}
						<div class="relative">
							<img
								src="/landing/sunset/{shot.n}.webp"
								srcset="/landing/sunset/{shot.n}-800.webp 800w, /landing/sunset/{shot.n}-1100.webp 1100w, /landing/sunset/{shot.n}.webp 1600w"
								sizes="(max-width: 1023px) 85vw, 660px"
								width="1600"
								height="1067"
								alt={shot.alt}
								loading="lazy"
								class="{picture} aspect-[4/5]"
							/>
							<span
								class="lp-glass absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-fine font-semibold text-white"
								>{shot.name}</span
							>
						</div>
					{/each}
				</div>
				<figcaption class={caption}>
					<h3 class="text-card font-bold text-brand">Photos</h3>
					<span class={tools}
						>Fix the light and color, select, mask and develop raw files. Retouch in Photoshop and
						PhotoCraft, and change the sky in Photoshop.</span
					>
				</figcaption>
			</figure>
			<figure class="m-0">
				<img
					src="/landing/studio/ad-shelter.webp"
					srcset="/landing/studio/ad-shelter-360.webp 360w, /landing/studio/ad-shelter-520.webp 520w, /landing/studio/ad-shelter.webp 640w"
					sizes="(max-width: 480px) min(45vw, 170px), (max-width: 767px) 45vw, 293px"
					width="640"
					height="960"
					alt="A bus shelter poster for a cycling tour company: Ride the long way"
					loading="lazy"
					class="{picture} aspect-[2/3]"
				/>
				<figcaption class={caption}>
					<h3 class="text-card font-bold text-brand">Design</h3>
					<span class={tools}>Posters, title cards, social posts and ads, in layers.</span>
				</figcaption>
			</figure>
			<figure class="m-0">
				<img
					src="/landing/studio/orbit-poster.webp"
					srcset="/landing/studio/orbit-poster-360.webp 360w, /landing/studio/orbit-poster.webp 540w"
					sizes="(max-width: 767px) 45vw, 248px"
					width="540"
					height="960"
					alt="A still from an app ad: notification cards pile up around a red ring"
					loading="lazy"
					class="{picture} aspect-[2/3] object-[center_45%]"
				/>
				<figcaption class={caption}>
					<h3 class="text-card font-bold text-brand">Video</h3>
					<span class={tools}>Ads, reels and title sequences, made on your computer.</span>
				</figcaption>
			</figure>
			<figure class="m-0 max-lg:col-span-2">
				<div class="lg:h-[min(412px,calc((100vw-140px)*0.3466))]"><ScoreLanes /></div>
				<figcaption class={caption}>
					<h3 class="text-card font-bold text-brand">Sound</h3>
					<span class={tools}>Music, jingles and effects, written note by note.</span>
				</figcaption>
			</figure>
		</div>
		<p class="mt-7 text-fine text-brand/75 md:mt-13">
			Everything here was made with Editmamei. Lungomare and the app in the ad are made up. Photos:
			Signature Edits, and Margo Evardson on Unsplash.
		</p>
	</section>

	<!-- The products: where you work, what each one makes, what it costs. -->
	<section
		id="ways"
		class="mx-auto max-w-[83rem] scroll-mt-16 px-4 pt-6 pb-16 md:px-10 md:pt-6 md:pb-32"
		aria-labelledby="ways-title"
	>
		<h2 id="ways-title" class={heading}>Pick where you work.</h2>
		<div class="mt-7 grid gap-4 md:mt-13 md:gap-5 {CHAT_URL ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}">
			<div class="flex flex-col items-start bg-white p-6 md:p-8 phone:order-last">
				<h3 class="text-card font-bold">
					<span class="block text-fine font-semibold text-brand/75">On your computer</span>
					Editmamei Desktop
				</h3>
				<p class="mt-3 text-copy text-brand/85">
					The app for Windows, Mac and Linux. It works with the Photoshop, GIMP or PhotoCraft you
					already have, and gives you a file you can keep changing. Your photos stay on your
					computer, and your AI sees previews.
				</p>
				<p class="mt-4 text-copy"><strong>Photos, design, video and sound.</strong></p>
				<p class="mt-1 mb-6 text-copy text-brand/85">
					Free to start. <a href="/pricing" data-track="home-ways-pricing" class={textLink}
						>See what each plan includes</a
					>.
				</p>
				<a href={INSTALL_HREF} data-track="home-ways-install" class="{cardLink} phone:hidden"
					>Install free</a
				>
				<span class="mt-auto hidden phone:block"
					><a href="/desktop" data-track="home-ways-see-desktop" class={cardLink}
						>See the desktop app</a
					></span
				>
			</div>
			<div class="flex flex-col items-start bg-white p-6 md:p-8">
				<h3 class="text-card font-bold">
					<span class="block text-fine font-semibold text-brand/75"
						>In the AI app you already use</span
					>
					Editmamei Connect
				</h3>
				<p class="mt-3 text-copy text-brand/85">
					Adds the tools to Claude, ChatGPT and other AI apps, on your phone or your computer.
					Nothing to install, and uploads are deleted after 24 hours.
				</p>
				<p class="mt-4 text-copy"><strong>{connectMakes}</strong></p>
				<p class="mt-1 mb-6 text-copy text-brand/85">
					250 free credits to start, then packs from {price('connect-pack-2000')}.
				</p>
				<a href="/connect" data-track="home-ways-connect" class={cardLink}>See Connect</a>
			</div>
			{#if CHAT_URL}
				<div class="flex flex-col items-start bg-white p-6 md:p-8 phone:order-first">
					<h3 class="text-card font-bold">
						<span class="block text-fine font-semibold text-brand/75">In your browser</span>
						Editmamei Chat
					</h3>
					<p class="mt-3 text-copy text-brand/85">
						Open the page, add a photo and say what you want. No other AI app, and nothing to
						install.
					</p>
					<p class="mt-4 text-copy"><strong>{connectMakes}</strong></p>
					<p class="mt-1 mb-6 text-copy text-brand/85">The same account and credits as Connect.</p>
					<a href={CHAT_PAGE} data-track="home-ways-chat" class={cardLink}>About the chat</a>
				</div>
			{/if}
		</div>
		<p class="mt-6 text-copy text-brand/85">
			Want only the <a href="/photoshop-mcp-server" data-track="home-ways-mcp" class={textLink}
				>MCP server</a
			>
			for Claude Code, Cursor or another AI app? That’s the
			<a href="/engine" data-track="home-ways-engine" class={textLink}>Editmamei Engine</a>.
		</p>
	</section>

	<!-- What stays the same: one photo and one request, two models. -->
	<section class="bg-accent text-brand-deep" aria-labelledby="constant-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-32">
			<h2 id="constant-title" class="max-w-[73.75rem] text-display font-[780] text-balance">
				AI models change. <br /><span class="inline-block">How your photo is edited shouldn’t.</span
				>
			</h2>
			<p class="mt-6 max-w-[42.5rem] text-lead text-pretty md:mt-9">
				Pick any model you like. The tools stay the same, and the critic measures what can be
				measured, with no AI model.
			</p>
			<p class="mt-5 max-w-[46rem] text-copy">
				Here is one photo and one request, given to two of them: “{request}” Both worked in
				Photoshop, in layers, with the same tools.
			</p>
			<div class="mt-9 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-5">
				{#each results as r (r.id)}
					<figure class="m-0">
						<img
							src="/landing/models/harbor-{r.id}-1000.webp"
							srcset="/landing/models/harbor-{r.id}-640.webp 640w, /landing/models/harbor-{r.id}-1000.webp 1000w"
							sizes="(max-width: 767px) min(92vw, 420px), 410px"
							width="1000"
							height="667"
							alt={r.alt}
							loading="lazy"
							class="block h-auto w-full"
						/>
						<figcaption class="mt-3 text-card font-bold">{r.name}</figcaption>
					</figure>
				{/each}
			</div>
			<p class="mt-7 max-w-[46rem] text-fine">
				One run each, not touched up. Models make their own choices, so not every photo comes out
				this close. Photo: Joshua Kettle on Unsplash.
			</p>
		</div>
	</section>

	<!-- Install. `fork` and `install` stay so older links land here. -->
	<section
		id="install"
		class="mx-auto flex max-w-[56.25rem] flex-col items-center px-4 pt-16 pb-16 text-center md:px-10 md:pt-34 md:pb-24"
		aria-labelledby="start-title"
	>
		<span id="fork"></span>
		<h2 id="start-title" class={heading}>Open the studio.</h2>
		<a
			href={INSTALL_HREF}
			data-track="home-closing-install"
			class="{solid} mt-7 md:mt-9 phone:hidden">Install free</a
		>
		<span class="hidden phone:contents">
			<a href={TRY_CONNECT_HREF} data-track="home-closing-get-started" class="{solid} mt-7 md:mt-9"
				>Get started</a
			>
		</span>
		<p class="mt-6 max-w-[30rem] text-copy text-balance text-brand/75">
			<span class="phone:hidden"
				>For photos you need Photoshop, or GIMP or PhotoCraft, which are both free. For the AI, use
				Editmamei AI, paid with your account’s credits. Or connect an AI app or provider you already
				have, on your own plan with them.</span
			>
			<span class="hidden phone:inline"
				>{#if CHAT_URL}On your phone, edit right in your browser or in the AI app you already use.{:else}On
					your phone you need only the AI app you already use.{/if} On a computer, the studio works in
				your own Photoshop, GIMP or PhotoCraft.</span
			>
		</p>
		{#if CHAT_URL}
			<p class="mt-3 text-copy text-brand/75 phone:hidden">
				No Photoshop, GIMP or PhotoCraft? <a
					href={CHAT_PAGE}
					data-track="home-closing-chat"
					class={textLink}>Edit in your browser</a
				>.
			</p>
		{/if}
		<p class="mt-8 text-copy">
			<a
				href="/pricing"
				data-track="home-closing-pricing"
				class="font-semibold underline underline-offset-[3px]">See all prices</a
			>
		</p>
	</section>
</div>
