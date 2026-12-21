<script lang="ts">
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { TRY_CONNECT_HREF } from '#lib/links.ts';
	import { connectApp, desktopApp, engineApp } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';

	// Both prices on one screen, each card handing off to its own
	// pricing page. Facts match /desktop/pricing and /connect/pricing; a Connect
	// credit is never defined in public copy.

	// Desktop and the Engine (one Pro license) beside Connect, side by side.
	const compare = [
		{
			label: 'Edits in',
			desktop: 'Photoshop or GIMP, on your computer',
			connect: "Editmamei's editor, on our server"
		},
		{
			label: 'You get',
			desktop: 'A layered file you can keep editing by hand',
			connect: 'The finished photo, or a layered PSD'
		},
		{
			label: 'Works with',
			desktop:
				"Desktop's own chat, or the Engine inside Claude Desktop, Claude Code, Cursor and other MCP apps",
			connect: 'Claude, ChatGPT and other apps that add connectors'
		},
		{
			label: 'Your photo',
			desktop: 'Edited on your computer; your AI provider sees small previews',
			connect: 'Uploaded, edited, and deleted after 24 hours'
		},
		{
			label: 'Price',
			desktop: `Free. Pro from ${price('pro-monthly')} a month, for both`,
			connect: `150 free credits, then packs from ${price('connect-pack-750')}`
		}
	];
</script>

<Seo
	title="Editmamei pricing: Desktop, Engine and Connect"
	description="Desktop and Engine are free, with one Pro license from $9 a month. Editmamei Connect starts with 150 free credits plus up to 50 a month, then packs from $7."
	path="/pricing"
	schema={[desktopApp, engineApp, connectApp]}
/>

<PageHero
	eyebrow="Pricing"
	title="Free to start. Pro when you need more."
	lede="Desktop and the Engine are free on your own computer, with one Pro license for both when one photo turns into a whole shoot. Connect starts you with free credits, and after that you pay as you go."
/>

<section class="bg-paper px-4 py-16 md:py-20">
	<div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
		<div class="flex flex-col rounded-[26px] bg-white p-7 ring-1 ring-brand/10 md:p-9">
			<h2 class="text-[15px] font-semibold text-terracotta-ink">Editmamei Desktop and Engine</h2>
			<p class="mt-1 text-sm text-neutral-600">In Photoshop or GIMP, on your computer</p>
			<p class="mt-6 text-5xl font-bold tracking-[-0.03em] text-brand">Free</p>
			<p class="mt-4 text-[16px] leading-relaxed text-neutral-800">
				One Pro subscription unlocks both, adding mindsets and photo sets, plus layouts, video and
				sound in Desktop, for {price('pro-monthly')} a month, {price('pro-annual')} a year, or {price(
					'pro-lifetime'
				)} once. The monthly plan has a 7-day free trial.
			</p>
			<div class="mt-auto flex flex-wrap items-center gap-4 pt-8">
				<a
					href="/desktop/pricing"
					data-tracked
					onclick={() => track('pricing-desktop')}
					class="inline-flex min-h-12 items-center rounded-2xl bg-accent px-6 text-[16px] font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
					>See Pro pricing <span aria-hidden="true" class="ml-1.5">→</span></a
				>
				<a
					href="/desktop/download"
					class="text-[15px] font-semibold text-brand underline underline-offset-4"
					><InstallLabel /></a
				>
			</div>
		</div>

		<div class="flex flex-col rounded-[26px] bg-brand p-7 text-white md:p-9">
			<h2 class="text-[15px] font-semibold text-accent">Editmamei Connect</h2>
			<p class="mt-1 text-sm text-white/70">From any device, with nothing to install</p>
			<p class="mt-6 text-5xl font-bold tracking-[-0.03em]">150 free credits</p>
			<p class="mt-4 text-[16px] leading-relaxed text-white/85">
				Plus up to 50 more each month on your sign-up date. After that, credit packs start at {price(
					'connect-pack-750'
				)}, and monthly plans at {price('connect-monthly-1500')}.
			</p>
			<div class="mt-auto flex flex-wrap items-center gap-4 pt-8">
				<a
					href="/connect/pricing"
					data-tracked
					onclick={() => track('pricing-connect')}
					class="inline-flex min-h-12 items-center rounded-2xl border-[1.5px] border-accent/50 bg-brand-light px-6 text-[16px] font-bold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
					>See Connect pricing <span aria-hidden="true" class="ml-1.5">→</span></a
				>
				<a
					href={TRY_CONNECT_HREF}
					class="text-[15px] font-semibold text-accent underline underline-offset-4">Start free</a
				>
			</div>
		</div>
	</div>

	<div class="mx-auto mt-14 max-w-6xl">
		<h2 class="text-2xl font-bold tracking-[-0.02em] text-brand md:text-3xl">
			Desktop and Engine, or Connect
		</h2>
		<div class="mt-6 overflow-x-auto rounded-[22px] bg-white ring-1 ring-brand/10">
			<table class="w-full min-w-[34rem] text-left text-[15px]">
				<thead>
					<tr class="border-b border-[#ddd6c4]">
						<td class="px-5 py-4"></td>
						<th scope="col" class="px-5 py-4 font-bold text-brand">Desktop and Engine</th>
						<th scope="col" class="px-5 py-4 font-bold text-brand">Editmamei Connect</th>
					</tr>
				</thead>
				<tbody>
					{#each compare as row (row.label)}
						<tr class="border-b border-prompt-border last:border-b-0">
							<th scope="row" class="px-5 py-4 align-top font-semibold text-neutral-500"
								>{row.label}</th
							>
							<td class="px-5 py-4 align-top text-neutral-800">{row.desktop}</td>
							<td class="px-5 py-4 align-top text-neutral-800">{row.connect}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<div class="mx-auto mt-10 max-w-6xl">
		<p class="max-w-[46em] text-[15px] leading-relaxed text-neutral-700">
			<span class="font-semibold text-brand">Your AI's plan is separate.</span> Editmamei brings no
			chat model of its own: Desktop's chat uses the provider you choose, and in other AI apps the
			edit counts against your plan with them. Not sure which product fits?
			<a href="/faq" class="font-semibold text-brand underline underline-offset-2"
				>The FAQ compares them</a
			>.
		</p>
	</div>
</section>
