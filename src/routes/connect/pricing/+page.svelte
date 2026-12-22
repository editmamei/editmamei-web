<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { TRY_CONNECT_HREF } from '#lib/links.ts';
	import { connectApp, faqPage } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { band, column, heading, solid, textLink } from '#lib/ui.ts';

	// Connect's prices come from src/lib/pricing/prices.json (synced from Polar);
	// the rest from the 10-22 product facts. A credit is never defined in public copy (owner rule):
	// what a credit buys can change as the tools and hosting change.
	const packs = [
		{ credits: '2,000', cost: price('connect-pack-2000') },
		{ credits: '5,000', cost: price('connect-pack-5000') }
	];

	const faqs = [
		{
			q: 'Do I need a card to start?',
			a: 'No. Sign up with your email and the 250 free credits are there when you confirm it.'
		},
		{
			q: 'Is my AI app’s plan separate?',
			a: 'Yes. Your AI app’s own usage counts against your plan with it, as usual, separately from Connect’s credits.'
		},
		{
			q: 'Where do I buy more?',
			a: 'In your Connect account at connect.editmamei.com, where you can also see your balance.'
		}
	];
	const card = 'bg-white p-6 md:p-8';
</script>

<Seo
	title="Editmamei Connect pricing: 250 free credits, packs from $10"
	description="Editmamei Connect starts with 250 free credits and up to 100 more each month on your sign-up date. After that, credit packs start at $10."
	path="/connect/pricing"
	image="/og/connect-pricing-2.jpg"
	imageAlt="Editmamei Connect pricing: start free, pay as you go after that."
	schema={[connectApp, faqPage(faqs)]}
/>

<PageHero
	crumbs={[{ label: 'Editmamei Connect', href: '/connect' }, { label: 'Pricing' }]}
	title="Start free. Pay as you go after that."
	lede="Every account starts with 250 free credits, topped back up to 100 each month if you have fewer left. When you want more than that, buy a pack."
>
	<a
		href={TRY_CONNECT_HREF}
		data-tracked
		onclick={() => track('connect-start-pricing')}
		class={solid}>Start free</a
	>
</PageHero>

<div class="bg-paper text-brand">
	<section class="{column} pt-10 pb-16 md:pt-14 md:pb-28" aria-label="Prices">
		<div class="grid gap-4 md:gap-5 lg:grid-cols-3">
			<div class={card}>
				<h2 class="text-card font-bold">Free</h2>
				<p class="mt-3 text-section font-[750]">
					250 <span class="text-lead font-semibold tracking-normal">credits</span>
				</p>
				<p class="mt-3 text-copy text-brand/85">
					When you sign up. If you have fewer than 100 free credits left on your monthly sign-up
					date, we top you back up to 100.
				</p>
			</div>
			{#each packs as p (p.credits)}
				<div class={card}>
					<h2 class="text-card font-bold">{p.credits} credits</h2>
					<p class="mt-3 text-section font-[750]">{p.cost}</p>
					<p class="mt-3 text-copy text-brand/85">
						Pay once. Credits from a pack don’t expire while your account is open.
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="bg-sage {band}" aria-labelledby="questions-title">
		<div class={column}>
			<h2 id="questions-title" class={heading}>Before you start.</h2>
			<dl class="mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
				{#each faqs as f (f.q)}
					<div class="border-t-2 border-brand pt-4">
						<dt class="text-card font-bold">{f.q}</dt>
						<dd class="mt-2 text-copy text-brand/85">{f.a}</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-10 text-copy text-brand/85">
				Editing on your own computer? Photo editing there is free, with Pro for {price(
					'pro-monthly'
				)} a month. <a href="/desktop/pricing" class={textLink}>See Pro</a>.
			</p>
		</div>
	</section>
</div>
