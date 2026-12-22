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
				<th scope="col" class="w-20 px-1 py-3 text-center text-fine font-bold md:w-32">Free</th>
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
							<span class="sr-only">Included in Free</span>
						{:else}
							<span aria-hidden="true" class="text-brand/75">–</span>
							<span class="sr-only">Not in Free</span>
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
	class="scroll-mt-20 text-brand"
	aria-labelledby="editions-title"
>
	<h2 id="editions-title" class="text-card font-bold">Free and Pro, feature by feature</h2>
	<!-- The cards say what most people need, so the rows open on request. -->
	<div class="mt-4 border-b border-brand/20">
		{#each editionGroups as group, i (group.title)}
			<details class="group border-t border-brand/20">
				<summary
					class="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-copy font-semibold [&::-webkit-details-marker]:hidden"
					>{i === 0 ? 'Only in Pro' : group.title}<span
						aria-hidden="true"
						class="text-card leading-none font-normal group-open:rotate-45">+</span
					></summary
				>
				<div class="pb-5">{@render table(group)}</div>
			</details>
		{/each}
	</div>
	<p class="mt-6 text-copy">
		<a href="/engine/tools" class="font-semibold underline underline-offset-4"
			>See every tool, and which are in Pro</a
		>
	</p>
</section>
