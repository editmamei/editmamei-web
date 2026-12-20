<script lang="ts">
	// The home page below its first screen, on phones and tablets. A phone visit
	// leads to Connect or to the newsletter; the Desktop app gets one short
	// hand-off at the end. Computers get the sections in the page itself.
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import SubscribeForm from '#lib/components/SubscribeForm.svelte';
	import { INSTALL_SHORT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { price } from '#lib/pricing/price.ts';

	const wrap = 'mx-auto max-w-[40rem] px-5';
	const heading =
		'text-[clamp(2.25rem,1.6rem+2.6vw,3.25rem)] leading-[1.04] font-[750] tracking-[-0.035em] text-balance';
	const solid =
		'flex min-h-15 w-full items-center justify-center rounded-2xl bg-brand px-8 text-[20px] font-bold text-white transition-colors hover:bg-brand-light';
	const bubble = 'rounded-[22px] bg-brand text-paper';

	// Two more real sessions (the Connect page has their steps).
	const more = [
		{
			id: 'stern',
			title: 'Stern line out, water turquoise',
			alt: 'A rocky cove seen from the stern of a boat'
		},
		{
			id: 'still',
			title: 'Living-room flowers, as a still life',
			alt: 'A bouquet of roses in a vase'
		}
	];
</script>

<!-- One real session, told as a chat -->
<section id="edits" class="scroll-mt-4 pt-6 pb-16" aria-labelledby="edits-title">
	<div class={wrap}>
		<h2 id="edits-title" class={heading}>Your photo, edited. Not redrawn.</h2>
		<div class="mt-8 grid gap-3">
			<img
				src="/connect/case/pendant-before.webp"
				width="900"
				height="1200"
				alt="A gold pendant on a speckled countertop, as shot"
				loading="lazy"
				class="block aspect-[4/5] w-[52%] justify-self-end rounded-[22px] object-cover"
			/>
			<p class="{bubble} max-w-[85%] justify-self-end px-5 py-3 text-[19px] leading-snug">
				Make this an Etsy listing photo.
			</p>
			<img
				src="/connect/case/pendant-after.webp"
				width="900"
				height="900"
				alt="The same pendant on a clean charcoal background, after the edit"
				loading="lazy"
				class="mt-2 block aspect-square w-[88%] rounded-[22px] object-cover"
			/>
		</div>
		<p class="mt-4 text-[16px] leading-normal text-brand/80">
			Cut out, set on charcoal and sized for the shop, with the gold kept its true color.
			<a
				href="/gallery/98232766e7a89771"
				data-track="phone-home-session"
				class="font-semibold text-brand underline underline-offset-[3px]">See every step</a
			>
		</p>

		<div class="mt-12 grid gap-9">
			{#each more as m (m.id)}
				<figure class="m-0">
					<div class="grid grid-cols-2 gap-1.5 overflow-hidden rounded-[22px]">
						<img
							src="/connect/case/{m.id}-before.webp"
							width="900"
							height="1200"
							alt="{m.alt}, as shot"
							loading="lazy"
							class="block aspect-[3/4] w-full object-cover"
						/>
						<img
							src="/connect/case/{m.id}-after.webp"
							width="900"
							height="1200"
							alt="{m.alt}, after the edit"
							loading="lazy"
							class="block aspect-[3/4] w-full object-cover"
						/>
					</div>
					<figcaption class="pt-3 text-[18px] font-bold">{m.title}</figcaption>
				</figure>
			{/each}
		</div>
		<p class="mt-8 text-[15px] leading-normal text-brand/75">
			All three are real Connect sessions.
		</p>
	</div>
</section>

<!-- What it costs, and the button again -->
<section class="bg-accent py-16 text-brand-deep" aria-labelledby="phone-start-title">
	<div class={wrap}>
		<h2 id="phone-start-title" class={heading}>Start with 150 free credits.</h2>
		<p class="mt-5 text-[19px] leading-[1.45]">
			You get up to 50 more each month. After that, 750 credits are {price('connect-pack-750')}, and
			they never expire.
		</p>
		<a href={TRY_CONNECT_HREF} data-track="phone-home-closing-connect" class="{solid} mt-7"
			>Try Connect</a
		>
		<p class="mt-5 text-center text-[17px]">
			<a
				href="/connect/pricing"
				data-track="phone-home-pricing"
				class="inline-flex min-h-11 items-center font-semibold underline underline-offset-[3px]"
				>See Connect pricing</a
			>
		</p>
	</div>
</section>

<!-- The newsletter -->
<section
	id="news"
	class="scroll-mt-4 bg-brand-deep py-16 text-paper"
	aria-labelledby="phone-news-title"
>
	<div class={wrap}>
		<h2 id="phone-news-title" class="{heading} text-white">Not today? Get the news.</h2>
		<p class="mt-4 text-[18px] leading-normal text-paper/80">
			New releases and new posts, by email. Nothing else.
		</p>
		<div class="mt-6">
			<SubscribeForm tone="dark" size="large" placement="phone_home" showIntro={false} />
		</div>
	</div>
</section>

<!-- The hand-off to a computer -->
<section class="py-16" aria-labelledby="phone-computer-title">
	<div class={wrap}>
		<h2 id="phone-computer-title" class="text-[28px] leading-tight font-bold tracking-[-0.03em]">
			At a computer, there’s the full studio.
		</h2>
		<p class="mt-3 mb-6 text-[18px] leading-normal text-brand/85">
			Editmamei Desktop works in Photoshop and GIMP, and makes video and sound. Open
			<strong class="font-bold text-brand">editmamei.com/download</strong> there.
		</p>
		<CopyLinkButton
			value={INSTALL_SHORT_URL}
			label="Copy the link"
			trackAs="phone-home-computer-link-copied"
		/>
	</div>
</section>
