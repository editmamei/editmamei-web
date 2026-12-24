<script lang="ts">
	import { track } from '#lib/analytics/clarity.ts';
	import { band, column, heading, lead, tab, tabOff, tabOn, textLink } from '#lib/ui.ts';

	// Four real Connect sessions. Titles and steps are each session's own share
	// story; a request is quoted only where its wording was recorded. The pendant was
	// asked for again on 2026-12-24, with the tools Connect has since 1.27.0.
	type Case = {
		id: string;
		tab: string;
		title: string;
		request?: string;
		steps: string[];
		before: string;
		after: string;
		alt: string;
		/** The session's gallery entry, where it has one. */
		gallery?: string;
	};
	const cases: Case[] = [
		{
			id: 'product',
			tab: 'Product',
			title: 'From countertop to listing',
			request: 'Make this an Etsy listing photo.',
			steps: [
				'Cut the pendant out and set it on a charcoal gradient, keeping the gold its true color.',
				'Cropped so the cord runs off the top.',
				'Sized to 2000 × 2000, Etsy’s recommended minimum, without softening the engraving.'
			],
			before: '/connect/case/pendant-before-720.webp',
			after: '/connect/case/pendant-charcoal-720.webp',
			alt: 'A gold pendant'
		},
		{
			id: 'cleanup',
			tab: 'Cleanup',
			title: 'The rope gone, the water turquoise',
			steps: [
				'Selected the rope with AI: 0.3% of the photo.',
				'Removed it.',
				'Selected the water with AI and gave it more depth, contrast and color.'
			],
			before: '/connect/case/stern-before-720.webp',
			after: '/connect/case/stern-after-720.webp',
			alt: 'A rocky cove seen from the stern of a boat',
			gallery: '/gallery/fe24b05586125aec'
		},
		{
			id: 'portrait',
			tab: 'Portraits',
			title: 'Late light, and no fake blur',
			steps: [
				'Framed to a 4:5 portrait and selected the dog with AI.',
				'Softened the harsh blue of the sky and warmed the light toward golden hour.',
				'Darkened and muted the background beyond a wide, soft margin, so the dog stands out without blur or a visible edge.',
				'Brightened the shadows in the coat, lifted its color and added a soft vignette.'
			],
			before: '/connect/case/shepherd-before-720.webp',
			after: '/connect/case/shepherd-after-720.webp',
			alt: 'A young shepherd dog sitting in a field'
		},
		{
			id: 'looks',
			tab: 'Looks',
			title: 'Living-room flowers as an old-master still life',
			steps: [
				'Selected the bouquet and vase with AI, then cropped to a 4:5 portrait.',
				'Darkened everything but the flowers, fixed the yellow indoor cast on the flowers only, and added an off-center vignette like window light.',
				'Warmed the white roses to cream with a small nudge in the highlights.',
				'A softer pool of light brought the cabinet top’s wood grain back.'
			],
			before: '/connect/case/still-before-720.webp',
			after: '/connect/case/still-after-720.webp',
			alt: 'A bouquet of roses in a vase',
			gallery: '/gallery/f1a583c46ff88cdb'
		}
	];

	// Every case is in the page's HTML (only the picked one shows), so search
	// engines and AI crawlers read all four, not just the first.
	let at = $state(0);
	let original = $state(false);

	function pick(i: number) {
		at = i;
		original = false;
		track(`connect-case-${cases[i].id}`);
	}
</script>

<section class="bg-sage text-brand {band}" aria-labelledby="cases-title">
	<div class={column}>
		<h2 id="cases-title" class={heading}>Real edits, straight from a chat.</h2>
		<p class={lead}>Four Connect sessions, each with the steps it took.</p>

		<div
			class="-mx-2 mt-8 -mb-2 flex gap-2 overflow-x-auto p-2"
			role="group"
			aria-label="Which kind of edit to show"
		>
			{#each cases as item, i (item.id)}
				<button
					type="button"
					aria-pressed={at === i}
					data-tracked
					onclick={() => pick(i)}
					class="{tab} {at === i ? tabOn : tabOff}">{item.tab}</button
				>
			{/each}
		</div>

		{#each cases as c, i (c.id)}
			<article
				hidden={at !== i}
				aria-labelledby="case-{c.id}"
				class="mt-6 grid gap-8 bg-white p-4 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:p-6 lg:gap-12"
			>
				<figure class="relative m-0 overflow-hidden bg-neutral-900">
					{#key `${c.id}-${at === i && original}`}
						<img
							src={at === i && original ? c.before : c.after}
							alt={at === i && original ? `${c.alt}, as shot` : `${c.alt}, after the edit`}
							class="case-in block aspect-[4/5] w-full object-cover md:aspect-square"
							loading="lazy"
						/>
					{/key}
					<span
						class="absolute top-3 left-3 rounded-full px-3 py-1 text-fine font-bold {original
							? 'lp-glass text-white'
							: 'bg-accent text-brand-deep'}">{original ? 'Original' : 'Edited with Connect'}</span
					>
					<button
						type="button"
						onclick={() => (original = !original)}
						class="absolute right-3 bottom-3 inline-flex min-h-11 items-center rounded-full px-4 text-fine font-bold shadow-lg {original
							? 'bg-white text-brand'
							: 'lp-glass text-white'}">{original ? 'Show the result' : 'Show the original'}</button
					>
				</figure>

				<div class="flex flex-col py-2 md:justify-center">
					<h3 id="case-{c.id}" class="text-card font-bold">
						{c.title}
					</h3>
					{#if c.request}
						<p class="mt-3 text-lead">“{c.request}”</p>
					{/if}
					<ol class="mt-5 grid gap-3">
						{#each c.steps as step, n (step)}
							<li class="flex gap-3 text-copy text-brand/85">
								<span class="w-5 flex-none font-bold text-brand">{n + 1}</span>
								{step}
							</li>
						{/each}
					</ol>
					<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
						{#if c.gallery}
							<a
								href={c.gallery}
								data-tracked
								onclick={() => track(`connect-case-gallery-${c.id}`)}
								class="inline-flex min-h-11 items-center text-copy {textLink}">See every step</a
							>
						{/if}
					</div>
				</div>
			</article>
		{/each}
		<p class="mt-6 text-copy text-brand/85">
			More real edits are in the
			<a href="/gallery" class={textLink}>gallery</a>.
		</p>
	</div>
</section>

<style>
	.case-in {
		animation: case-in 450ms ease-out both;
	}
	@keyframes case-in {
		from {
			opacity: 0.3;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.case-in {
			animation: none;
		}
	}
</style>
