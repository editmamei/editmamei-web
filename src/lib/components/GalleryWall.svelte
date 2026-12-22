<script lang="ts">
	import { onMount } from 'svelte';

	interface Tile {
		id: string;
		title: string;
		by: string | null;
		after: string;
		width: number;
		height: number;
	}

	let { tiles }: { tiles: Tile[] } = $props();

	// Rendered in a stable order; on a visit the order is redrawn at random. One shape for every
	// tile, so a wall of any size has no holes.
	let shuffled = $state<Tile[] | null>(null);
	const placed = $derived(shuffled ?? tiles);

	onMount(() => {
		const a = [...tiles];
		for (let i = a.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[a[i], a[j]] = [a[j], a[i]];
		}
		shuffled = a;
	});
</script>

<div class="wall">
	{#each placed as t (t.id)}
		<a class="tile" href="/gallery/{t.id}">
			<img src={t.after} alt={t.title} loading="lazy" decoding="async" />
			{#if t.by}<span class="by">{t.by}</span>{/if}
		</a>
	{/each}
</div>

<style>
	.wall {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
	}
	@media (min-width: 768px) {
		.wall {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 12px;
		}
	}
	.tile {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 4 / 5;
		background: var(--color-cream);
	}
	.tile img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s ease;
	}
	/* The maker's name, small, over the bottom of the photo. */
	.by {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		padding: 24px 10px 8px;
		font-size: var(--text-fine);
		line-height: 1.2;
		color: #fff;
		background: linear-gradient(to top, rgb(0 0 0 / 0.6), transparent);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		pointer-events: none;
	}
	.tile:hover img,
	.tile:focus-visible img {
		transform: scale(1.03);
	}
	.tile:focus-visible {
		outline: 2px solid var(--color-brand);
		outline-offset: 2px;
	}
</style>
