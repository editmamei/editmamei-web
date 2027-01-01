<script lang="ts">
	import { mindsetExamples as list } from '#lib/content/mindsets.ts';
	import { tabKeydown } from '#lib/tabs.ts';

	// Pick a mindset, see the photo it was given and what it did with it. Before
	// and after sit side by side, each in its own shape, because a mindset may
	// crop. Every pair is a real edit by that mindset (see mindsets.ts).
	let activeId = $state<string | null>(null);
	const active = $derived(list.find((m) => m.id === activeId) ?? list[0]);
	const img = (m: (typeof list)[number], side: 'before' | 'after') =>
		`/landing/mindsets/${m.file ?? m.id}-${side}.webp`;
	const choose = (i: number) => (activeId = list[i].id);
</script>

<div class="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
	<!-- The picker: a scrolling row on phones, a list beside the photos on wide screens. -->
	<div
		class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
		role="tablist"
		aria-label="Mindsets"
	>
		{#each list as m (m.id)}
			<button
				type="button"
				role="tab"
				id="mindset-tab-{m.id}"
				aria-selected={m.id === active.id}
				aria-controls="mindset-panel"
				tabindex={m.id === active.id ? 0 : -1}
				onclick={() => (activeId = m.id)}
				onkeydown={(e) => tabKeydown(e, choose)}
				class="flex-none rounded-full px-4 py-2.5 text-left text-fine font-semibold whitespace-nowrap transition-colors lg:rounded-xl lg:px-4 lg:py-3 {m.id ===
				active.id
					? 'bg-brand text-white'
					: 'bg-white text-brand ring-1 ring-brand/12 hover:ring-brand/30'}"
			>
				{m.name}
			</button>
		{/each}
	</div>

	<div id="mindset-panel" role="tabpanel" aria-labelledby="mindset-tab-{active.id}" class="min-w-0">
		<div class="grid grid-cols-2 items-start gap-3 md:gap-5">
			{#each ['before', 'after'] as const as side (side)}
				{@const size = active[side]}
				<figure class="m-0 min-w-0">
					<figcaption class="mb-2 text-fine font-semibold text-brand/75">
						{side === 'before' ? 'Before' : 'After'}
					</figcaption>
					<div
						class="flex max-h-[26rem] items-start justify-start overflow-hidden"
						style="aspect-ratio: {active.before.h > active.before.w ||
						active.after.h >= active.after.w
							? '4 / 5'
							: '3 / 2'}"
					>
						{#key active.id}
							<img
								src={img(active, side)}
								srcset="{img(active, side).replace('.webp', '-640.webp')} 640w, {img(
									active,
									side
								)} {size.w}w"
								sizes="(max-width: 1023px) 45vw, 420px"
								alt={side === 'before'
									? `${active.subject}, the original photo`
									: `${active.subject}, after ${active.name}’s edit`}
								width={size.w}
								height={size.h}
								loading="lazy"
								class="max-h-full max-w-full object-contain shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]"
							/>
						{/key}
					</div>
				</figure>
			{/each}
		</div>
		<div class="mt-6 max-w-[42rem]">
			<p class="text-fine font-semibold text-brand/75">What it looks at first</p>
			<p class="mt-2 text-card leading-snug font-semibold text-brand">
				{active.line}
			</p>
			<p class="mt-3 text-fine text-brand/75">
				A real {active.editor ?? 'Photoshop'} edit, not retouched afterwards.
				{#if active.asked}{active.asked}{/if}
				{#if 'source' in active.credit}
					Photo from
					<a href={active.credit.url} rel="noopener" class="underline underline-offset-2"
						>{active.credit.source}</a
					>.
				{:else}
					Photo by
					<a href={active.credit.url} rel="noopener" class="underline underline-offset-2"
						>{active.credit.by}</a
					> on Unsplash.
				{/if}
			</p>
		</div>
	</div>
</div>
