<script lang="ts">
	// The Design Studio home, short on purpose. The first screen says what Editmamei is
	// and how to get it, with no demo. Then what the tools make, the products and the experts.
	// A phone is promised only what it can use there: photos and social posts, through
	// Connect or the web chat. Video, sound and layouts need the desktop app.
	import ScoreLanes from '#lib/components/home/ScoreLanes.svelte';
	import StudioRing from '#lib/components/home/StudioRing.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { lazyPoster } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { CHAT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { mediaUrl, startOnPicture } from '#lib/media.ts';
	import { ads, spotScoreNote } from '#lib/content/studio.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp } from '#lib/seo/schema.ts';
	import { heading, outline, solid, textLink } from '#lib/ui.ts';

	// One page for everyone. Only the button differs: a computer installs Desktop, a
	// phone or tablet can't, so there it says Get started and leads to Connect. Where the
	// build has the web chat, a computer is offered it as a text link beside Install.
	const INSTALL_HREF = '/desktop/download';

	const caption = 'pt-3 text-fine text-brand/85';
	const pro =
		'inline-block rounded-full bg-accent px-2 py-0.5 align-middle text-fine font-bold text-brand-deep';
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
	const billboard = ads[0]!;
	const role = 'text-card font-bold text-white';
	const does = 'mt-1.5 text-copy text-paper/80';

	// What Connect gives every account, on a phone too. Its layout maker is not open to everyone, so no posters here.
	const connectMakes = 'Photos, product shots, stories, collages and stickers.';
	const cardLink = `${outline} mt-auto`;
	const tools = 'mt-1.5 block text-copy text-brand/85';
</script>

<Seo
	title="Editmamei Design Studio · Your AI in Photoshop and GIMP"
	description="One set of AI tools for photos, design, video and sound. Your AI edits in Photoshop, GIMP or PhotoCraft, in layers, not redrawn. Free on Windows, Mac and Linux."
	path="/"
	schema={[desktopApp, connectApp]}
/>

{#snippet proTag()}<span class={pro}>Pro</span>{/snippet}

<div class="bg-paper text-brand">
	<!-- The first screen. The header sits over the top of it, with no bar of its own. -->
	<section
		class="relative isolate flex flex-col items-center justify-center overflow-hidden px-5 pt-36 pb-18 text-center md:min-h-[min(100svh,56rem)] md:px-10 md:pt-28 md:pb-24 [@media(max-height:480px)]:pt-20"
	>
		<div
			class="absolute inset-0 -z-10 [mask-image:linear-gradient(black_45%,transparent_90%)]"
			aria-hidden="true"
		>
			<StudioRing />
		</div>
		<p
			class="text-[clamp(3.1rem,17.4vw,9.75rem)] leading-none font-extrabold tracking-[-0.02em] [@media(max-height:480px)]:text-[4.5rem]"
		>
			Editmamei
		</p>
		<h1
			class="mt-6 max-w-[21.25rem] text-section font-bold text-balance md:mt-8 md:max-w-[47.5rem]"
		>
			One set of AI tools for photos, design, video and sound.
		</h1>
		<p class="mt-4 max-w-[20.6rem] text-lead text-balance text-brand/85 md:mt-5 md:max-w-[36rem]">
			Say what you need in your own words. Your photos are edited in layers, not redrawn.
		</p>
		<div class="mt-7 mb-5 flex w-full flex-wrap justify-center gap-3 md:mt-10 md:mb-6">
			<a href={INSTALL_HREF} data-track="home-hero-install" class="{solid} phone:hidden"
				>Install free</a
			>
			<span class="hidden phone:contents">
				<a href={TRY_CONNECT_HREF} data-track="home-hero-get-started" class={solid}>Get started</a>
			</span>
			<a href="#work" data-track="home-hero-see-work" class={outline}>See what it makes</a>
		</div>
		<p class="text-copy text-balance text-brand/75">
			<span class="phone:hidden"
				>For Windows, Mac and Linux. Works with the Photoshop, GIMP or PhotoCraft you already have{#if CHAT_URL}.
					Or
					<a href={CHAT_URL} data-track="home-hero-chat" class={textLink}>edit in your browser</a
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

	<!-- The set of tools, and something made with each kind. -->
	<section
		id="work"
		class="mx-auto max-w-[83rem] scroll-mt-4 px-4 pt-6 pb-12 md:px-10 md:pt-0 md:pb-20"
		aria-labelledby="work-title"
	>
		<h2 id="work-title" class={heading}>What the tools can do.</h2>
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
					<h3 class="text-card font-bold text-brand">Design {@render proTag()}</h3>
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
					<h3 class="text-card font-bold text-brand">Video {@render proTag()}</h3>
					<span class={tools}>Ads, reels and title sequences, made on your computer.</span>
				</figcaption>
			</figure>
			<figure class="m-0 max-lg:col-span-2">
				<div class="lg:h-[min(412px,calc((100vw-140px)*0.3466))]"><ScoreLanes /></div>
				<figcaption class={caption}>
					<h3 class="text-card font-bold text-brand">Sound {@render proTag()}</h3>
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
		class="mx-auto max-w-[83rem] scroll-mt-4 px-4 pt-6 pb-16 md:px-10 md:pt-6 md:pb-32"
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
					Photo editing is free. Pro adds the rest for {price('pro-monthly')} a month, with a 7-day trial.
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
					150 free credits to start, then packs from {price('connect-pack-750')}.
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
					<a href={CHAT_URL} data-track="home-ways-chat" class={cardLink}>Open the chat</a>
				</div>
			{/if}
		</div>
		<p class="mt-6 text-copy text-brand/85">
			Want a <a href="/photoshop-mcp-server" data-track="home-ways-mcp" class={textLink}
				>Photoshop MCP server</a
			>
			for Claude Code, Cursor or another AI app? That’s the
			<a href="/engine" data-track="home-ways-engine" class={textLink}>Editmamei Engine</a>.
		</p>
	</section>

	<!-- The experts: one real campaign, from the photo to its music, and who did each part. -->
	<section class="bg-brand-deep text-paper" aria-labelledby="experts-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-32">
			<h2 id="experts-title" class="{heading} max-w-[52rem] text-white">
				A studio of experts, working on your project.
			</h2>
			<p class="mt-4 max-w-[40rem] text-lead text-paper/80 md:mt-5">
				The tools do the work. The experts know what to do with them. Here is one campaign, and what
				each of them does.
			</p>
			<div class="mt-8 grid gap-10 md:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-14">
				<div>
					<div class="relative">
						<img
							src="/landing/studio/ride-after.webp"
							srcset="/landing/studio/ride-after-800.webp 800w, /landing/studio/ride-after-1100.webp 1100w, /landing/studio/ride-after.webp 1400w"
							sizes="(max-width: 480px) min(92vw, 360px), (max-width: 1023px) 92vw, 720px"
							width="1400"
							height="912"
							alt="A cyclist on a coast road at golden hour, with two areas marked by the critic"
							loading="lazy"
							class="block h-auto w-full"
						/>
						{#each marks as m (m.n)}
							<div
								class="absolute border-2 border-accent md:border-[3px]"
								style="left: {m.left}%; top: {m.top}%; width: {m.width}%; height: {m.height}%"
								aria-hidden="true"
							>
								<span
									class="absolute bottom-full -left-0.5 min-w-6 bg-accent px-1.5 text-center text-fine font-bold text-brand-deep md:-left-[3px]"
									>{m.n}</span
								>
							</div>
						{/each}
					</div>
					<div class="mt-6 grid gap-7 md:grid-cols-3 md:gap-8">
						<div>
							<h3 class={role}>The director {@render proTag()}</h3>
							<p class={does}>
								Picks the look and plans the work before anything changes. Choose from twelve
								styles, or teach it yours.
							</p>
						</div>
						<div>
							<h3 class={role}>The colorist</h3>
							<p class={does}>Sets the light and color, in layers you can change.</p>
						</div>
						<div>
							<h3 class={role}>The critic {@render proTag()}</h3>
							<p class={does}>Measures the result against the plan, and says what to fix.</p>
						</div>
					</div>
					<ol class="mt-6 grid gap-x-8 text-fine text-paper/80 md:grid-cols-2">
						{#each notes as note, i (note)}
							<li class="flex gap-2.5 border-t border-white/22 py-2.5">
								<span class="flex-none font-bold text-accent">{i + 1}</span>
								<span>{note}</span>
							</li>
						{/each}
					</ol>
				</div>
				<div class="grid content-start gap-9">
					<div>
						<img
							src="/landing/studio/ad-{billboard.id}.webp"
							srcset="/landing/studio/ad-{billboard.id}-800.webp 800w, /landing/studio/ad-{billboard.id}-1100.webp 1100w, /landing/studio/ad-{billboard.id}.webp 1440w"
							sizes="(max-width: 480px) min(92vw, 360px), (max-width: 1023px) 92vw, 480px"
							width={billboard.img[0]}
							height={billboard.img[1]}
							alt="A billboard for the cycling tours: Ride the long way"
							loading="lazy"
							class="block h-auto w-full"
						/>
						<h3 class="mt-4 {role}">The designer {@render proTag()}</h3>
						<p class={does}>
							Turns it into posters and ads, with every piece on its own layer. This billboard crops
							in closer on the rider.
						</p>
					</div>
					<div>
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
						<h3 class="mt-4 {role}">The filmmaker {@render proTag()}</h3>
						<p class={does}>Makes the video, frame by frame, on your computer.</p>
					</div>
					<div class="border-t border-white/22 pt-5">
						<h3 class={role}>The composer {@render proTag()}</h3>
						<p class={does}>
							Writes the music to fit it. Play the video to hear it. From its own notes:
						</p>
						<blockquote class="mt-3 border-l-2 border-accent pl-4 text-copy text-paper">
							{spotScoreNote}
						</blockquote>
					</div>
				</div>
			</div>
			<div class="mt-10 grid gap-7 border-t border-white/22 pt-7 md:mt-14 md:grid-cols-2 md:gap-14">
				<div>
					<h3 class={role}>The retoucher</h3>
					<p class={does}>Removes what shouldn’t be there, and repairs what should.</p>
				</div>
				<div>
					<h3 class={role}>The producer {@render proTag()}</h3>
					<p class={does}>
						Carries one look across a set of up to 20 photos, each with its own settings.
					</p>
				</div>
			</div>
			<p class="mt-10 text-fine text-paper/70">
				Pro is for Editmamei on your computer. With Connect, the director, the colorist, the critic
				and the retoucher work on your credits, with no Pro. The campaign was made with Editmamei
				for a made-up company. The critic’s notes are its own, from the finished photo, shortened.
				Photo: Margo Evardson on Unsplash.
			</p>
		</div>
	</section>

	<!-- What stays the same -->
	<section class="bg-accent text-brand-deep" aria-labelledby="constant-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-36">
			<h2 id="constant-title" class="max-w-[73.75rem] text-display font-[780] text-balance">
				AI models change. <br /><span class="inline-block">How your photo is edited shouldn’t.</span
				>
			</h2>
			<p class="mt-6 max-w-[42.5rem] text-lead text-pretty md:mt-9">
				Pick any model you like. The tools stay the same, and the critic checks the result by
				measuring it, with no AI model.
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
				>For photos you need Photoshop, or GIMP or PhotoCraft, which are both free. For the AI,
				connect the app you already use, or pick a provider in Editmamei Desktop. Whoever provides
				the AI bills you for it, not us.</span
			>
			<span class="hidden phone:inline"
				>{#if CHAT_URL}On your phone, edit right in your browser or in the AI app you already use.{:else}On
					your phone you need only the AI app you already use.{/if} On a computer, the studio works in
				your own Photoshop, GIMP or PhotoCraft.</span
			>
		</p>
		{#if CHAT_URL}
			<p class="mt-3 text-copy text-brand/75 phone:hidden">
				No Photoshop or GIMP? <a href={CHAT_URL} data-track="home-closing-chat" class={textLink}
					>Edit in your browser</a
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
