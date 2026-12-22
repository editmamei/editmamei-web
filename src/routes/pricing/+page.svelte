<script lang="ts">
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { CHAT_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { connectApp, desktopApp, engineApp } from '#lib/seo/schema.ts';
	import { price } from '#lib/pricing/price.ts';
	import { band, column, heading, outline, solid, textLink } from '#lib/ui.ts';

	// Every price on one screen, each handing off to its own pricing page. Facts match
	// /desktop/pricing and /connect/pricing; a Connect credit is never defined in public copy.

	// Desktop and the Engine (one Pro license) beside Connect, side by side.
	const compare = [
		{
			label: 'Makes',
			desktop: 'Photos. With Pro, design, video and sound too',
			connect: 'Photos, product shots, stories, collages and stickers'
		},
		{
			label: 'Works in',
			desktop: 'Photoshop, GIMP or PhotoCraft, on your computer',
			connect: 'Editmamei’s editor, on our server'
		},
		{
			label: 'You ask in',
			desktop: 'Desktop’s own chat, or Claude Desktop, Claude Code, Cursor and other MCP apps',
			connect: 'Claude, ChatGPT and other apps that add connectors'
		},
		{
			label: 'You get',
			desktop: 'A layered file you can change by hand',
			connect: 'The finished photo, or a layered PSD'
		},
		{
			label: 'Your photo',
			desktop:
				'Edited on your computer. Your AI provider sees previews and details about the photo',
			connect: 'Uploaded, edited, and deleted after 24 hours'
		}
	];
	const card = 'flex flex-col items-start bg-white p-6 md:p-8';
	const amount = 'mt-3 text-section font-[750]';
</script>

<Seo
	title="Editmamei pricing: Desktop, Engine and Connect"
	description="Desktop and Engine are free, with one Pro license from $9 a month. Editmamei Connect starts with 250 free credits plus up to 100 a month, then packs from $10."
	path="/pricing"
	image="/og/pricing-2.jpg"
	imageAlt="Editmamei pricing: free to start, Pro when you need more."
	schema={[desktopApp, engineApp, connectApp]}
/>

<PageHero
	title="Free to start. Pro when you need more."
	lede="Edit photos free on your own computer, and add Pro for everything else you make. On your phone, start with free credits and pay as you go."
/>

<div class="bg-paper text-brand">
	<section class="{column} pt-10 pb-16 md:pt-14 md:pb-28">
		<div class="grid gap-4 md:gap-5 lg:grid-cols-3">
			<div class={card}>
				<h2 class="text-card font-bold">
					<span class="block text-fine font-semibold text-brand/75">On your computer</span>
					Free
				</h2>
				<p class={amount}>{price('free')}</p>
				<p class="mt-3 mb-6 text-copy text-brand/85">
					Photo editing in Photoshop, GIMP or PhotoCraft, with no time limit. In Editmamei Desktop,
					or in the AI app you already use.
				</p>
				<a href="/desktop/download" data-track="pricing-install" class="{outline} mt-auto"
					><InstallLabel /></a
				>
			</div>
			<div class={card}>
				<h2 class="text-card font-bold">
					<span class="block text-fine font-semibold text-brand/75">On your computer</span>
					Pro
				</h2>
				<p class={amount}>
					{price('pro-monthly')}
					<span class="text-lead font-semibold tracking-normal">a month</span>
				</p>
				<p class="mt-3 mb-6 text-copy text-brand/85">
					The directors and the critic, whole shoots, design, video and sound. Starts with a 7-day
					trial, or pay {price('pro-annual')} a year. One license covers two computers.
				</p>
				<a
					href="/desktop/pricing"
					data-tracked
					onclick={() => track('pricing-desktop')}
					class="{solid} mt-auto">See Pro</a
				>
			</div>
			<div class={card}>
				<h2 class="text-card font-bold">
					<span class="block text-fine font-semibold text-brand/75"
						>{CHAT_URL ? 'In your browser or your AI app' : 'In your AI app, on any device'}</span
					>
					Connect
				</h2>
				<p class={amount}>
					250 <span class="text-lead font-semibold tracking-normal">free credits</span>
				</p>
				<p class="mt-3 mb-6 text-copy text-brand/85">
					Plus up to 100 more each month on your sign-up date. After that, packs start at {price(
						'connect-pack-2000'
					)} and don’t expire while your account is open.
				</p>
				<div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
					<a href={TRY_CONNECT_HREF} class={outline}>Start free</a>
					<a
						href="/connect/pricing"
						data-tracked
						onclick={() => track('pricing-connect')}
						class="inline-flex min-h-11 items-center text-copy {textLink}">See the packs</a
					>
				</div>
			</div>
		</div>
		<p class="mt-8 max-w-[46rem] text-copy text-brand/85">
			<strong class="text-brand">Your AI is separate.</strong> In Claude, ChatGPT and other AI apps,
			the model runs on your own plan. In Desktop’s chat, you pick the provider{#if CHAT_URL}.
				Editmamei Chat brings its own, paid with your credits.{:else}.{/if}
		</p>
	</section>

	<section class="bg-sage {band}" aria-labelledby="compare-title">
		<div class={column}>
			<h2 id="compare-title" class={heading}>On your computer, or anywhere.</h2>
			<dl class="mt-8 grid gap-6 md:hidden">
				{#each compare as row (row.label)}
					<div class="border-t-2 border-brand pt-3">
						<dt class="text-card font-bold">{row.label}</dt>
						<dd class="mt-2 text-copy text-brand/85">
							<strong class="text-brand">Desktop and Engine:</strong>
							{row.desktop}
						</dd>
						<dd class="mt-1.5 text-copy text-brand/85">
							<strong class="text-brand">Connect:</strong>
							{row.connect}
						</dd>
					</div>
				{/each}
			</dl>
			<div class="mt-12 hidden md:block">
				<table class="w-full table-fixed text-left text-copy">
					<thead>
						<tr class="border-b-2 border-brand">
							<td class="w-[10rem] py-4 pr-5"></td>
							<th scope="col" class="px-5 py-4 text-card font-bold">Desktop and Engine</th>
							<th scope="col" class="py-4 pl-5 text-card font-bold">Connect</th>
						</tr>
					</thead>
					<tbody>
						{#each compare as row (row.label)}
							<tr class="border-b border-brand/20">
								<th scope="row" class="py-4 pr-5 align-top font-bold whitespace-nowrap"
									>{row.label}</th
								>
								<td class="px-5 py-4 align-top text-brand/85">{row.desktop}</td>
								<td class="py-4 pl-5 align-top text-brand/85">{row.connect}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="mt-8 text-copy text-brand/85">
				Not sure which one fits? <a href="/faq" class={textLink}>The FAQ compares them</a>.
			</p>
		</div>
	</section>
</div>
