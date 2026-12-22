<script lang="ts">
	import { onMount } from 'svelte';
	import { editionGroups, type EditionGroup } from '#lib/content/editions.ts';
	import { trackOnce } from '#lib/analytics/clarity.ts';

	// Scroll-depth engagement: made it to the feature-comparison section.
	// Strong "evaluating purchase" signal vs visitors who bounced earlier.
	let sectionEl: HTMLElement;
	onMount(() => {
		if (typeof IntersectionObserver === 'undefined' || !sectionEl) return;
		const obs = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					trackOnce('scroll-editions-reached');
					obs.disconnect();
				}
			},
			{ threshold: 0.3 }
		);
		obs.observe(sectionEl);
		return () => obs.disconnect();
	});
</script>

{#snippet table(group: EditionGroup)}
	<table class="w-full bg-white text-left text-copy">
		<caption class="sr-only">{group.title}</caption>
		<thead>
			<tr class="border-b border-brand/20">
				<th scope="col" class="px-3 py-3 text-fine font-bold md:px-5">Feature</th>
				<th scope="col" class="w-20 px-1 py-3 text-center text-fine font-bold md:w-32">Community</th
				>
				<th scope="col" class="w-12 px-1 py-3 text-center text-fine font-bold md:w-32">Pro</th>
			</tr>
		</thead>
		<tbody>
			{#each group.rows as row (row.feature)}
				<tr class="border-b border-brand/15 last:border-b-0">
					<th scope="row" class="px-3 py-3 align-top font-normal md:px-5">
						<span class="block font-medium text-brand">{row.feature}</span>
						{#if row.detail}
							<span class="mt-0.5 block text-fine text-brand/85">{row.detail}</span>
						{/if}
					</th>
					<td class="px-1 py-3 text-center align-top md:px-5">
						{#if row.community}
							<span aria-hidden="true" class="font-bold text-brand">✓</span>
							<span class="sr-only">Included in Community</span>
						{:else}
							<span aria-hidden="true" class="text-brand/75">–</span>
							<span class="sr-only">Not in Community</span>
						{/if}
					</td>
					<td class="px-1 py-3 text-center align-top md:px-5">
						{#if row.pro}
							<span aria-hidden="true" class="font-bold text-brand">✓</span>
							<span class="sr-only">Included in Pro</span>
						{:else}
							<span aria-hidden="true" class="text-brand/75">–</span>
							<span class="sr-only">Not in Pro</span>
						{/if}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/snippet}

<section
	bind:this={sectionEl}
	id="editions"
	class="scroll-mt-20 bg-sage px-4 pb-16 md:px-10 md:pb-28"
	aria-labelledby="editions-title"
>
	<div class="mx-auto max-w-[78rem]">
		<div class="mb-10 max-w-[42rem]">
			<h2 id="editions-title" class="text-section font-[750] text-balance text-brand">
				Community and Pro, side by side.
			</h2>
			<p class="mt-4 text-lead text-brand/85 md:mt-5">
				Pro is a license, not a second install: activate it and Editmamei loads the Pro tools next
				to Community. In <a
					href="/engine#gimp"
					class="font-semibold text-brand underline underline-offset-4">GIMP</a
				>, Pro adds mindsets, photo sets, folder batch, graphics, video and sound; every GIMP
				editing tool is free.
			</p>
		</div>

		<div class="max-w-[60rem]">
			{#each editionGroups as group, i (group.title)}
				{#if i === 0}
					<h3 class="mb-3 text-card font-bold text-brand">{group.title}</h3>
					{@render table(group)}
				{:else}
					<!-- What both have is a long list of ticks, so it opens on request. -->
					<details class="group mt-3 bg-white">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-4 px-3 py-4 text-copy font-bold text-brand md:px-5 [&::-webkit-details-marker]:hidden"
							>Everything in {group.title}, {group.rows.length} rows<span
								aria-hidden="true"
								class="text-card leading-none font-normal group-open:rotate-45">+</span
							></summary
						>
						{@render table(group)}
					</details>
				{/if}
			{/each}
		</div>
		<p class="mt-6 text-copy">
			<a href="/engine/tools" class="font-semibold text-brand underline underline-offset-4">
				See every tool and the edition it is in
			</a>
		</p>
	</div>
</section>
