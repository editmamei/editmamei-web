<script lang="ts">
	import { SPOT_SECONDS, spotLanes } from '#lib/content/studio.ts';

	// The demo ad's score as it was written: one lane per instrument, one bar per
	// note, across the spot's eight seconds. `small` puts the names beside the lanes.
	let { small = false }: { small?: boolean } = $props();

	const pct = (seconds: number) => `${(seconds / SPOT_SECONDS) * 100}%`;
</script>

<div
	role="img"
	aria-label="The notes of an eight-second score, in {spotLanes.length} lanes"
	class="flex h-full flex-col {small
		? 'justify-evenly px-4 py-3'
		: 'justify-between gap-3.5 bg-brand-deep px-5 py-6 md:px-6 lg:max-xl:gap-1 lg:max-xl:py-4'}"
>
	{#each spotLanes as lane (lane.name)}
		<div
			class={small
				? 'grid grid-cols-[6.25rem_minmax(0,1fr)] items-center gap-2'
				: 'flex flex-col gap-1.5'}
			aria-hidden="true"
		>
			<span class="text-fine text-paper/80 {small ? 'leading-tight' : ''}">{lane.name}</span>
			<div class="relative overflow-hidden rounded bg-white/9 {small ? 'h-3' : 'h-4'}">
				{#each lane.notes as note (note.at)}
					<span
						class="absolute inset-y-0 rounded border-r border-brand-deep bg-accent"
						style="left: {pct(note.at)}; width: {pct(note.len)}"
					></span>
				{/each}
			</div>
		</div>
	{/each}
</div>
