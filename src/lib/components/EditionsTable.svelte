<script lang="ts">
	import { onMount } from 'svelte';
	import { editionGroups } from '#lib/content/editions.ts';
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

<section
	bind:this={sectionEl}
	id="editions"
	class="scroll-mt-20 bg-sage px-4 py-16 md:px-10 md:py-28"
	aria-labelledby="editions-title"
>
	<div class="mx-auto max-w-[78rem]">
		<div class="mb-10 max-w-[42rem]">
			<h2 id="editions-title" class="text-section font-[750] text-balance text-brand">
				Community and Pro, side by side.
			</h2>
			<p class="mt-4 text-lead text-brand/85 md:mt-5">
				Pro is a license, not a second install: activate it and Editmamei loads the Pro tools next
				to Community after a restart. In <a
					href="/engine#gimp"
					class="font-semibold text-brand underline underline-offset-4">GIMP</a
				>, Pro adds mindsets, photo sets, folder batch, graphics, video and sound; every GIMP
				editing tool is free.
			</p>
		</div>

		<div class="overflow-hidden bg-white">
			<table class="w-full text-left text-copy">
				<thead>
					<tr class="border-b border-brand/20 bg-paper">
						<th
							scope="col"
							class="px-3 py-3 text-fine font-semibold tracking-wider text-brand/75 uppercase md:px-5"
						>
							Feature
						</th>
						<th
							scope="col"
							class="w-20 px-1 py-3 text-center text-fine font-semibold tracking-normal text-brand/75 uppercase md:w-32 md:px-5 md:tracking-wider"
						>
							Community
						</th>
						<th
							scope="col"
							class="w-20 px-1 py-3 text-center text-fine font-semibold tracking-normal text-brand/75 uppercase md:w-32 md:px-5 md:tracking-wider"
						>
							Pro
						</th>
					</tr>
				</thead>
				{#each editionGroups as group (group.title)}
					<tbody>
						<tr class="border-b border-brand/20 bg-cream/60">
							<th
								scope="rowgroup"
								colspan="3"
								class="px-3 pt-5 pb-2 text-fine font-semibold tracking-wider text-brand uppercase md:px-5"
							>
								{group.title}
							</th>
						</tr>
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
										<span aria-hidden="true" class="text-emerald-600">✓</span>
										<span class="sr-only">Included in Community</span>
									{:else}
										<span aria-hidden="true" class="text-brand/75">–</span>
										<span class="sr-only">Not in Community</span>
									{/if}
								</td>
								<td class="px-1 py-3 text-center align-top md:px-5">
									{#if row.pro}
										<span aria-hidden="true" class="text-emerald-600">✓</span>
										<span class="sr-only">Included in Pro</span>
									{:else}
										<span aria-hidden="true" class="text-brand/75">–</span>
										<span class="sr-only">Not in Pro</span>
									{/if}
								</td>
							</tr>
						{/each}
					</tbody>
				{/each}
			</table>
		</div>
		<p class="mt-6 text-copy">
			<a href="/engine/tools" class="font-semibold text-brand underline underline-offset-4">
				See every tool and the edition it is in
			</a>
		</p>
	</div>
</section>
