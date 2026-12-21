<script lang="ts">
	// The Design Studio home, short on purpose: about 250 words and five sections.
	// The first screen says what Editmamei is and how to get it, with no demo.
	// The work, the critic and the prices come after it.
	import ScoreLanes from '#lib/components/home/ScoreLanes.svelte';
	import StudioRing from '#lib/components/home/StudioRing.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';
	import { connectApp, desktopApp } from '#lib/seo/schema.ts';

	// One page for everyone. Only the button differs: a computer installs Desktop, a
	// phone or tablet can't, so there it says Get started and leads to Connect. Where the
	// build has the web chat, a computer is offered it as a text link beside Install.
	const INSTALL_HREF = '/desktop/download';
	const textLink = 'font-semibold text-brand underline underline-offset-4';

	const button =
		'inline-flex min-h-15 items-center justify-center rounded-2xl px-8 text-[20px] font-bold transition-colors max-md:w-full';
	const solid = `${button} bg-brand text-white hover:bg-brand-light`;
	const heading =
		'text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)] leading-[1.04] font-[750] tracking-[-0.035em] text-balance';
	const caption = 'pt-3 text-[15px] leading-snug text-brand/85 md:text-[16px]';
	const pro =
		'inline-block rounded-full bg-accent px-2 py-0.5 align-middle text-[13px] leading-normal font-bold text-brand-deep';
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
	description="A design studio that runs your creative apps. Say what you need and your AI makes it in Photoshop, GIMP and our own video and sound tools. Free to install."
	path="/"
	schema={[desktopApp, connectApp]}
/>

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
			class="mt-6 max-w-[21.25rem] text-[clamp(2rem,1.6rem+1.7vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance md:mt-8 md:max-w-[47.5rem]"
		>
			A design studio that runs your creative apps.
		</h1>
		<p
			class="mt-4 max-w-[20.6rem] text-[19px] leading-normal text-balance text-brand/85 md:mt-5 md:max-w-[35rem] md:text-[22px]"
		>
			Say what you need. Your AI makes it in Photoshop, GIMP and our own video and sound tools.
		</p>
		<div class="mt-8 mb-5 flex w-full flex-col justify-center gap-3.5 md:mt-11 md:mb-6 md:flex-row">
			<a href={INSTALL_HREF} data-track="home-hero-install" class="{solid} phone:hidden"
				>Install free</a
			>
			<span class="hidden phone:contents">
				<a href={TRY_CONNECT_HREF} data-track="home-hero-get-started" class={solid}>Get started</a>
			</span>
			<a
				href="#work"
				data-track="home-hero-see-work"
				class="{button} border-2 border-brand hover:bg-sage">See what it makes</a
			>
		</div>
		<p class="text-[16px] leading-relaxed text-brand/75">
			<span class="phone:hidden"
				>For Windows, Mac and Linux{#if CHAT_URL}. Or
					<a href={CHAT_URL} data-track="home-hero-chat" class={textLink}>edit in your browser</a
					>.{:else}.{/if}</span
			>
			<a
				href="/desktop"
				data-track="home-hero-see-desktop"
				class="hidden min-h-11 items-center font-semibold text-brand underline underline-offset-4 phone:inline-flex"
				>Have a computer? See the desktop app</a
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
		<p class="mt-7 text-[14px] leading-normal text-brand/75 md:mt-13">
			All made with Editmamei. All but the photo edit are Pro. Lungomare and the app in the ad are
			made up. Photos: Signature Edits, and Margo Evardson on Unsplash.
		</p>
	</section>

	<!-- The critic -->
	<section class="bg-brand-deep text-paper" aria-labelledby="critic-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-32">
			<h2 id="critic-title" class="{heading} text-white">
				It does the work. Then it critiques it.
			</h2>
			<p
				class="mt-4 max-w-[38.75rem] text-[18px] leading-normal text-paper/80 md:mt-5 md:text-[22px]"
			>
				When your AI plans a photo edit, a critic checks the result against that plan and fixes what
				it can.
				<span class={pro}>Pro</span>
			</p>
			<div class="mt-8 grid gap-5 md:mt-14 lg:grid-cols-[2fr_1fr] lg:items-center lg:gap-12">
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
								class="absolute bottom-full -left-0.5 min-w-6 bg-accent px-1.5 py-0.5 text-center text-[14px] leading-normal font-bold text-brand-deep md:-left-[3px] md:min-w-8.5 md:px-2.5 md:text-[19px]"
								>{m.n}</span
							>
						</div>
					{/each}
				</div>
				<ol>
					{#each notes as note, i (note)}
						<li
							class="flex gap-3.5 border-t border-white/22 py-4 text-[19px] leading-snug md:py-5.5 md:text-[23px]"
						>
							<span class="w-5.5 flex-none font-bold text-accent">{i + 1}</span>
							<span>{note}</span>
						</li>
					{/each}
				</ol>
			</div>
			<p class="mt-8 text-[14px] leading-normal text-paper/70 md:mt-14">
				Its real notes on one of our own edits, shortened. Photo: Margo Evardson on Unsplash.
			</p>
		</div>
	</section>

	<!-- What stays the same -->
	<section class="bg-accent text-brand-deep" aria-labelledby="constant-title">
		<div class="mx-auto max-w-[83rem] px-4 py-16 md:px-10 md:py-36">
			<h2
				id="constant-title"
				class="max-w-[73.75rem] text-[clamp(2.4rem,1.4rem+4.2vw,4.9rem)] leading-[0.98] font-[780] tracking-[-0.045em] text-balance"
			>
				AI models change.<br />How your photo is edited shouldn’t.
			</h2>
			<p class="mt-6 max-w-[42.5rem] text-[19px] leading-[1.45] text-pretty md:mt-9 md:text-[24px]">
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
		<p class="mt-6 max-w-[30rem] text-[17px] leading-normal text-balance text-brand/75">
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
			<p class="mt-3 text-[17px] leading-normal text-brand/75 phone:hidden">
				No Photoshop or GIMP? <a href={CHAT_URL} data-track="home-closing-chat" class={textLink}
					>Edit in your browser</a
				>.
			</p>
		{/if}
		<div class="mt-12 grid w-full gap-7 text-left md:mt-16 md:grid-cols-2 md:gap-10">
			{#each plans as p (p.name)}
				<div class="border-t-2 border-brand pt-4">
					<h3 class="text-[22px] font-bold tracking-[-0.025em] md:text-[26px]">
						{p.name}, {p.cost}
					</h3>
					<p class="mt-2 text-[18px] leading-normal text-brand/85">{p.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-[17px]">
			<a
				href="/pricing"
				data-track="home-closing-pricing"
				class="font-semibold underline underline-offset-[3px]">See all prices</a
			>
		</p>
	</section>
</div>
