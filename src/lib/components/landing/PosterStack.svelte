<script lang="ts">
	import { onMount } from 'svelte';
	import { POSTER_PAPER, POSTER_SIZE, posterLayers } from '#lib/content/layer-edits.ts';

	const topFirst = posterLayers.map((l, i) => ({ l, i })).reverse();

	// The layout tool's poster, pulled apart into its Photoshop layers as the
	// section scrolls into view. Each plane is that layer's real pixels.
	let el = $state<HTMLDivElement>();
	let e = $state(1);
	let hot = $state<number | null>(null);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let raf = 0;
		const update = () => {
			raf = 0;
			if (!el) return;
			const r = el.getBoundingClientRect();
			const vh = innerHeight;
			// Flat while its top is low in the window, fully apart by mid-screen.
			const p = (vh * 0.9 - r.top) / (vh * 0.55);
			const c = Math.min(1, Math.max(0, p));
			e = c * c * (3 - 2 * c);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		addEventListener('scroll', onScroll, { passive: true });
		addEventListener('resize', onScroll);
		return () => {
			removeEventListener('scroll', onScroll);
			removeEventListener('resize', onScroll);
			cancelAnimationFrame(raf);
		};
	});

	const [W, H] = POSTER_SIZE;
	const pct = (v: number, of: number) => `${(v / of) * 100}%`;
</script>

<div class="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] md:gap-16">
	<div
		bind:this={el}
		class="relative mx-auto w-full max-w-[19rem] py-12"
		style="perspective: 1600px"
	>
		<div
			class="relative"
			style="aspect-ratio: {W} / {H}; transform-style: preserve-3d; transform: rotateX({e *
				50}deg) rotateZ({e * -30}deg) scale({1 - e * 0.18});"
		>
			{#each posterLayers as l, i (l.name)}
				{@const lift = i * e * 54 + (hot === i ? 26 : 0)}
				<div
					class="absolute transition-[transform,box-shadow,outline-color] duration-200 {i === 0
						? 'rounded-[3px] shadow-[0_30px_60px_-20px_rgba(15,41,34,0.55)]'
						: ''}"
					style="left: {pct(l.box[0], W)}; top: {pct(l.box[1], H)}; width: {pct(
						l.box[2],
						W
					)}; height: {pct(l.box[3], H)}; transform: translateZ({lift}px); {i === 0
						? `background: ${POSTER_PAPER};`
						: ''} outline: 1.5px dashed {e > 0.2 && i > 0
						? hot === i
							? 'rgba(255,128,64,0.95)'
							: 'rgba(15,41,34,0.25)'
						: 'transparent'}; outline-offset: 2px;"
				>
					{#if 'src' in l}
						<img
							src="/landing/layers/{l.src}.webp"
							alt=""
							class="block h-full w-full {l.name === 'Photo' ? 'rounded-[2.5%]' : ''}"
							loading="lazy"
						/>
					{/if}
				</div>
			{/each}
		</div>
	</div>

	<div>
		<p class="text-[11px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
			Layers, top first
		</p>
		<ol class="mt-3 flex flex-col gap-1.5">
			{#each topFirst as { l, i } (l.name)}
				<li>
					<button
						type="button"
						onclick={() => (hot = hot === i ? null : i)}
						onmouseenter={() => (hot = i)}
						onmouseleave={() => (hot = null)}
						onfocus={() => (hot = i)}
						onblur={() => (hot = null)}
						class="flex w-full items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-left text-[14.5px] ring-1 transition-colors {hot ===
						i
							? 'ring-terracotta-ink'
							: 'ring-[#e6dfcf]'}"
					>
						<span class="font-semibold text-brand">{l.name}</span>
						<span class="text-[12px] text-neutral-500">{l.kind}</span>
					</button>
				</li>
			{/each}
		</ol>
	</div>
</div>
