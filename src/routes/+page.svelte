<script lang="ts">
	// The Design Studio home, short on purpose: about 250 words and five sections.
	// The first screen says what Editmamei is and how to get it, with no demo.
	// The work, the experts and the prices come after it.
	import ScoreLanes from '#lib/components/home/ScoreLanes.svelte';
	import StudioRing from '#lib/components/home/StudioRing.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { ads, spotScoreNote } from '#lib/content/studio.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp } from '#lib/seo/schema.ts';

	// One page for everyone. Only the button differs: a computer installs Desktop, a
	// phone or tablet can't, so there it says Get started and leads to Connect. Where the
	// build has the web chat, a computer is offered it as a text link beside Install.
	const INSTALL_HREF = '/desktop/download';
	const textLink = 'font-semibold text-brand underline underline-offset-4';

	const button =
		'inline-flex min-h-12 items-center justify-center rounded-xl px-5 text-copy font-bold transition-colors md:px-6';
	const solid = `${button} bg-brand text-white hover:bg-brand-light`;
	const heading = 'text-section font-[750] text-balance';
	const caption = 'pt-3 text-fine text-brand/85';
	const pro =
		'inline-block rounded-full bg-accent px-2 py-0.5 align-middle text-fine font-bold text-brand-deep';
	const picture = 'block w-full object-cover md:h-[440px] md:aspect-auto';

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

	const plans = [
		{
			name: 'Free',
			cost: price('free'),
			body: 'Photo editing in Photoshop and GIMP.'
		},
		{
			name: 'Pro',
			cost: `${price('pro-monthly')} a month`,
			body: 'The critic, photo sets, layouts, video and sound. 7-day trial.'
		}
	];
</script>

<Seo
	title="Editmamei Design Studio · Your AI in Photoshop and GIMP"
	description="One design studio for projects from start to finish. Say what you need and get consistent results in Photoshop, GIMP and PhotoCraft. Free to install."
	path="/"
	schema={[desktopApp, connectApp]}
/>

{#snippet proTag()}<span class={pro}>Pro</span>{/snippet}

<div class="bg-paper text-brand">
	<!-- The first screen. The header sits over the top of it, with no bar of its own. -->
	<section
		class="relative isolate flex flex-col items-center justify-center overflow-hidden px-5 pt-36 pb-18 text-center md:min-h-[min(100svh,56rem)] md:px-10 md:pt-28 md:pb-24"
	>
		<div
			class="absolute inset-0 -z-10 [mask-image:linear-gradient(black_45%,transparent_90%)]"
			aria-hidden="true"
		>
			<StudioRing />
		</div>
		<p class="text-[clamp(3.1rem,17.4vw,9.75rem)] leading-none font-extrabold tracking-[-0.02em]">
			Editmamei
		</p>
		<h1
			class="mt-6 max-w-[21.25rem] text-section font-bold text-balance md:mt-8 md:max-w-[47.5rem]"
		>
			One design studio for projects from start to finish.
		</h1>
		<p class="mt-4 max-w-[20.6rem] text-lead text-balance text-brand/85 md:mt-5 md:max-w-[36rem]">
			Say what you need in your own words. Get consistent results, whatever you’re making.
		</p>
		<div class="mt-7 mb-5 flex w-full flex-wrap justify-center gap-3 md:mt-10 md:mb-6">
			<a href={INSTALL_HREF} data-track="home-hero-install" class="{solid} phone:hidden"
				>Install free</a
			>
			<span class="hidden phone:contents">
				<a href={TRY_CONNECT_HREF} data-track="home-hero-get-started" class={solid}>Get started</a>
			</span>
			<a
				href="#work"
				data-track="home-hero-see-work"
				class="{button} border-[1.5px] border-brand hover:bg-sage">See what it makes</a
			>
		</div>
		<p class="text-copy text-brand/75">
			<span class="phone:hidden"
				>Works with Photoshop, GIMP and PhotoCraft, on Windows, Mac and Linux{#if CHAT_URL}. Or
					<a href={CHAT_URL} data-track="home-hero-chat" class={textLink}>edit in your browser</a
					>.{:else}.{/if}</span
			>
			<span class="hidden phone:inline"
				>Use the software already on your computer.
				<a
					href="/desktop"
					data-track="home-hero-see-desktop"
					class="inline-flex min-h-11 items-center {textLink}">Get the desktop app</a
				></span
			>
		</p>
	</section>

	<!-- What it makes -->
	<section
		id="work"
		class="mx-auto max-w-[83rem] scroll-mt-4 px-4 pt-14 pb-16 md:px-10 md:pt-10 md:pb-32"
		aria-labelledby="work-title"
	>
		<h2 id="work-title" class={heading}>Photos, layouts, video and sound.</h2>
		<div
			class="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-13 md:gap-5 lg:grid-cols-[420fr_293fr_248fr_307fr]"
		>
			<figure class="m-0 max-md:col-span-2">
				<img
					src="/landing/sunset/8.webp"
					width="1600"
					height="1067"
					alt="A lake at sunset with a glowing sky, after the edit"
					loading="lazy"
					class="{picture} aspect-[16/10]"
				/>
				<figcaption class={caption}>
					<strong class="block text-brand">A photo edit</strong>Photoshop, in layers
				</figcaption>
			</figure>
			<figure class="m-0">
				<img
					src="/landing/studio/ad-shelter.webp"
					width="640"
					height="960"
					alt="A bus shelter poster for a cycling tour company: Ride the long way"
					loading="lazy"
					class="{picture} aspect-[2/3]"
				/>
				<figcaption class={caption}>
					<strong class="block text-brand">A poster</strong>Photoshop, seven layers
				</figcaption>
			</figure>
			<figure class="m-0">
				<img
					src="/landing/studio/orbit-poster.webp"
					width="540"
					height="960"
					alt="A still from an app ad: notification cards pile up around a red ring"
					loading="lazy"
					class="{picture} aspect-[2/3] object-[center_45%]"
				/>
				<figcaption class={caption}>
					<strong class="block text-brand">An app ad</strong>Video, no photo needed
				</figcaption>
			</figure>
			<figure class="m-0 max-md:col-span-2">
				<div class="md:h-[440px]"><ScoreLanes /></div>
				<figcaption class={caption}>
					<strong class="block text-brand">The music for an ad</strong>Written and played note by
					note
				</figcaption>
			</figure>
		</div>
		<p class="mt-7 text-fine text-brand/75 md:mt-13">
			All made with Editmamei. All but the photo edit are Pro. Lungomare and the app in the ad are
			made up. Photos: Signature Edits, and Margo Evardson on Unsplash.
		</p>
	</section>

	<!-- The experts: one real campaign, from the photo to its music, and who did each part. -->
	<section class="bg-brand-deep text-paper" aria-labelledby="experts-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-32">
			<h2 id="experts-title" class="{heading} max-w-[52rem] text-white">
				A studio of experts, working on your project.
			</h2>
			<p class="mt-4 max-w-[40rem] text-lead text-paper/80 md:mt-5">
				Each one knows a craft, and picks up where the last one stopped. Here they are around one
				campaign, from the photo to the music.
			</p>
			<div class="mt-8 grid gap-10 md:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-14">
				<div>
					<div class="relative">
						<img
							src="/landing/studio/ride-after.webp"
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
							width={billboard.img[0]}
							height={billboard.img[1]}
							alt="A billboard for the cycling tours: Ride the long way"
							loading="lazy"
							class="block h-auto w-full"
						/>
						<h3 class="mt-4 {role}">The designer {@render proTag()}</h3>
						<p class={does}>Turns it into posters and ads, with every piece on its own layer.</p>
					</div>
					<div>
						<img
							src="/landing/studio/spot-poster.webp"
							width="1280"
							height="692"
							alt="A frame of the video ad: the cyclist on the coast road"
							loading="lazy"
							class="block h-auto w-full"
						/>
						<h3 class="mt-4 {role}">The filmmaker {@render proTag()}</h3>
						<p class={does}>Makes the video, frame by frame, on your computer.</p>
					</div>
					<div class="border-t border-white/22 pt-5">
						<h3 class={role}>The composer {@render proTag()}</h3>
						<p class={does}>Writes the music to fit it. Its own note for this one:</p>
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
						Carries one look across a whole shoot, and runs the same job on a folder of photos.
					</p>
				</div>
			</div>
			<p class="mt-10 text-fine text-paper/70">
				A real campaign, made with Editmamei for a made-up company. The critic’s notes are its own,
				shortened. Photo: Margo Evardson on Unsplash.
			</p>
		</div>
	</section>

	<!-- What stays the same -->
	<section class="bg-accent text-brand-deep" aria-labelledby="constant-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-36">
			<h2 id="constant-title" class="max-w-[73.75rem] text-display font-[780] text-balance">
				AI models change.<br />How your photo is edited shouldn’t.
			</h2>
			<p class="mt-6 max-w-[42.5rem] text-lead text-pretty md:mt-9">
				Pick any model you like. The studio keeps one set of calls for every app and, with Pro, a
				critic that measures with no AI model.
			</p>
		</div>
	</section>

	<!-- Install and prices. `fork`, `install` and `ways` stay so older links land here. -->
	<section
		id="install"
		class="mx-auto flex max-w-[56.25rem] flex-col items-center px-4 pt-16 pb-16 text-center md:px-10 md:pt-34 md:pb-24"
		aria-labelledby="start-title"
	>
		<span id="fork"></span><span id="ways"></span>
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
				>For photos you need Photoshop or GIMP. Bring an AI key, a local model or the AI app you
				already use.</span
			>
			<span class="hidden phone:inline"
				>{#if CHAT_URL}On your phone, edit right in your browser or in the AI app you already use.{:else}On
					your phone you need only the AI app you already use.{/if} On a computer, the studio works in
				your own Photoshop or GIMP.</span
			>
		</p>
		{#if CHAT_URL}
			<p class="mt-3 text-copy text-brand/75 phone:hidden">
				No Photoshop or GIMP? <a href={CHAT_URL} data-track="home-closing-chat" class={textLink}
					>Edit in your browser</a
				>.
			</p>
		{/if}
		<div class="mt-12 grid w-full gap-7 text-left md:mt-16 md:grid-cols-2 md:gap-10">
			{#each plans as p (p.name)}
				<div class="border-t-2 border-brand pt-4">
					<h3 class="text-card font-bold">
						{p.name}, {p.cost}
					</h3>
					<p class="mt-2 text-copy text-brand/85">{p.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-copy">
			<a
				href="/pricing"
				data-track="home-closing-pricing"
				class="font-semibold underline underline-offset-[3px]">See all prices</a
			>
		</p>
	</section>
</div>
