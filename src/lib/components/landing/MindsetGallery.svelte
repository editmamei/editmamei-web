<script lang="ts">
	import { mindsetExamples, type MindsetExample } from '#lib/content/mindsets.ts';
	import { tabKeydown } from '#lib/tabs.ts';

	// Pick a mindset, see the photo it was given and what it did with it. Before
	// and after sit side by side, each in its own shape, because a mindset may
	// crop. Every pair is a real Photoshop edit by that mindset (see mindsets.ts).
	let { ids, tone = 'light' }: { ids?: string[]; tone?: 'light' | 'dark' } = $props();

	const list = $derived(
		ids
			? ids
					.map((id) => mindsetExamples.find((m) => m.id === id))
					.filter((m): m is MindsetExample => !!m)
			: mindsetExamples
	);
	let activeId = $state<string | null>(null);
	const active = $derived(list.find((m) => m.id === activeId) ?? list[0]);
	const dark = $derived(tone === 'dark');
	const img = (id: string, side: 'before' | 'after') => `/landing/mindsets/${id}-${side}.webp`;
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
				class="flex-none rounded-full px-4 py-2 text-left text-[15px] font-semibold whitespace-nowrap transition-colors lg:rounded-xl lg:px-4 lg:py-3 {m.id ===
				active.id
					? dark
						? 'bg-accent text-brand-deep'
						: 'bg-brand text-white'
					: dark
						? 'bg-white/6 text-[#dfe8e3] hover:bg-white/12'
						: 'bg-white text-brand ring-1 ring-brand/12 hover:ring-brand/30'}"
			>
				{m.name}
			</button>
		{/each}
	</div>

	<div id="mindset-panel" role="tabpanel" aria-labelledby="mindset-tab-{active.id}" class="min-w-0">
		<div class="grid grid-cols-2 items-end gap-3 md:gap-5">
			{#each ['before', 'after'] as const as side (side)}
				{@const size = active[side]}
				<figure class="m-0 min-w-0">
					<figcaption
						class="mb-2 text-[12px] font-bold tracking-[0.14em] uppercase {side === 'after'
							? dark
								? 'text-accent'
								: 'text-terracotta-ink'
							: dark
								? 'text-[#9fb5ac]'
								: 'text-neutral-500'}"
					>
						{side === 'before' ? 'The photo' : `Edited by ${active.name}`}
					</figcaption>
					<div
						class="flex max-h-[26rem] items-end justify-center overflow-hidden rounded-2xl {dark
							? 'bg-black/30'
							: 'bg-sage/60'}"
						style="aspect-ratio: {active.before.h > active.before.w ||
						active.after.h > active.after.w
							? '4 / 5'
							: '3 / 2'}"
					>
						{#key active.id}
							<img
								src={img(active.id, side)}
								alt={side === 'before'
									? `The original photo given to ${active.name}`
									: `The same photo after ${active.name} edited it in Photoshop`}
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
			<p
				class="text-[12px] font-bold tracking-[0.14em] uppercase {dark
					? 'text-[#9fb5ac]'
					: 'text-neutral-500'}"
			>
				What it looks at first
			</p>
			<p class="mt-2 text-xl leading-snug font-semibold {dark ? 'text-[#f7f4ec]' : 'text-brand'}">
				{active.line}
			</p>
			<p class="mt-3 text-[13px] {dark ? 'text-[#8fa59c]' : 'text-neutral-500'}">
				A real Photoshop edit, not retouched afterwards. Photo by
				<a href={active.credit.url} rel="noopener" class="underline underline-offset-2"
					>{active.credit.by}</a
				> on Unsplash.
			</p>
		</div>
	</div>
</div>
