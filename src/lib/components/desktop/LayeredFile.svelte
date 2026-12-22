<script lang="ts">
	import Sentences from '#lib/components/Sentences.svelte';
	import '#lib/components/landing/landing.css';
	import { onMount } from 'svelte';
	import { inView } from '#lib/actions/reveal.ts';

	// Set Sail, a real session's PSD. Each state was exported from the file in
	// Photoshop: every edit layer hidden, then turned on one at a time, bottom
	// to top. Layer names, kinds, opacities and blend modes are the file's own.
	const request =
		'give this shot a full work-up. analyze what could be improved, research the expert processes if you need to, then implement';
	const layers = [
		{
			name: 'Tone Foundation',
			kind: 'Levels',
			note: 'Black point set, midtones opened, white point pulled in: the contrast base for everything above.'
		},
		{
			name: 'Dehaze + Punch',
			kind: 'Brightness/Contrast',
			note: 'A small contrast push that cuts the haze of a flat phone shot.'
		},
		{
			name: 'Vibrancy Boost',
			kind: 'Hue/Saturation',
			note: 'More saturation, most of it in the blues and cyans: a deeper sky and a richer sea.'
		},
		{
			name: 'Golden Hour Warmth',
			kind: 'Hue/Saturation',
			note: 'Yellows pushed toward orange, for late-afternoon warmth at the horizon.'
		},
		{
			name: 'Shadow Lift',
			kind: 'Brightness/Contrast',
			note: 'Opens the deep tones so the hull and rigging keep their detail.'
		},
		{
			name: 'Sky Highlight Recovery',
			kind: 'Levels · masked',
			note: 'Pulls the bright upper sky back, through a soft mask over the sky only.'
		},
		{
			name: 'High-Pass Sharpening',
			kind: 'Overlay · 65%',
			note: 'Crisp rigging without halos: a high-pass copy of the photo, blended at 65%.'
		},
		{
			name: 'Vignette',
			kind: 'Multiply · 40%',
			note: 'A soft darkening at the edges that draws the eye to the boat.'
		}
	];
	// Top layer first, as a layers panel lists them; i is the layer's step.
	const topFirst = layers.map((layer, i) => ({ layer, i })).reverse();
	const N = layers.length;

	// 0 = the original; n = layers 1..n on.
	let shown = $state(N);
	let prev = $state(N);
	let narrow = $state(false);
	let played = false;
	let touched = false;
	let timer = 0;

	// The session's pictures after steps 1 and 6 are the same files as the ones before them.
	const SAME: Record<number, number> = { 1: 0, 6: 5 };
	const src = (i: number) => `/desktop/sail/${narrow ? 'sm-' : ''}${SAME[i] ?? i}.webp`;

	onMount(() => {
		narrow = matchMedia('(max-width: 767px)').matches;
		return () => clearInterval(timer);
	});

	function show(i: number) {
		prev = shown;
		shown = i;
	}
	function pick(i: number) {
		touched = true;
		clearInterval(timer);
		show(i);
	}

	// Plays the build once, the first time the section is on screen.
	function onVisible(v: boolean) {
		if (!v || played || touched) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		played = true;
		for (let i = 0; i <= N; i++) new Image().src = src(i);
		show(0);
		timer = window.setInterval(() => {
			if (shown >= N) return clearInterval(timer);
			show(shown + 1);
		}, 1100);
	}
</script>

<section
	id="eight-layers"
	class="lp-stage lp-grain overflow-hidden px-4 py-16 md:px-10 md:py-28"
	aria-labelledby="layers-title"
>
	<div class="mx-auto max-w-[78rem]">
		<div class="max-w-[40rem]">
			<h2 id="layers-title" class="text-section font-[750] text-balance text-white">
				<Sentences text="One photo, eight layers. Every one still editable." />
			</h2>
			<p class="mt-4 text-lead text-paper/80 md:mt-5">
				Your AI builds the edit the way a retoucher would: adjustment layers and masks, stacked on
				your untouched original. Open the file and change any of it by hand, or ask for a different
				take on one step.
			</p>
		</div>

		<div
			class="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-8"
			use:inView={onVisible}
		>
			<figure class="m-0 min-w-0">
				<div
					class="relative aspect-[4/3] overflow-hidden bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]"
				>
					<img
						src={src(prev)}
						alt=""
						class="absolute inset-0 h-full w-full object-cover"
						loading="lazy"
					/>
					{#key shown}
						<img
							src={src(shown)}
							alt={shown === 0
								? 'The original sailing photo, flat and hazy'
								: `A person at the bow of a sailboat, with ${shown} of ${N} layers on`}
							class="sail-in absolute inset-0 h-full w-full object-cover"
							loading="lazy"
						/>
					{/key}
					<span
						class="lp-glass absolute top-3 left-3 rounded-full px-3 py-1 text-fine font-semibold text-white"
						>{shown === 0 ? 'Original' : `${shown} of ${N} layers`}</span
					>
				</div>
				<figcaption class="mt-4 min-h-[3.2em] text-copy text-paper/80">
					{#if shown === 0}
						<span class="font-semibold text-white">The original.</span> It stays at the bottom of the
						file, untouched.
					{:else}
						<span class="font-semibold text-white">{layers[shown - 1].name}.</span>
						{layers[shown - 1].note}
					{/if}
				</figcaption>
			</figure>

			<div class="lp-glass rounded-2xl p-3 text-fine text-[#e9efe9]">
				<div class="mb-2 flex flex-col px-1 text-fine text-paper/80">
					<span class="tracking-[0.12em] uppercase">Layers</span>
					<span>Pick one to see the photo up to it</span>
				</div>
				<ol class="flex flex-col gap-1" aria-label="Layers, top first">
					{#each topFirst as { layer, i } (layer.name)}
						<li>
							<button
								type="button"
								onclick={() => pick(i + 1)}
								aria-pressed={shown === i + 1}
								class="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-all motion-reduce:transition-none {i <
								shown
									? 'opacity-100'
									: 'opacity-75'} {shown === i + 1
									? 'bg-white/12 ring-1 ring-accent/60'
									: 'hover:bg-white/5'}"
							>
								<span
									class="size-2 flex-none rounded-full {i < shown ? 'bg-accent' : 'bg-white/30'}"
								></span>
								<span class="flex min-w-0 flex-col">
									<span class="truncate font-semibold">{layer.name}</span>
									<span class="text-fine text-paper/80">{layer.kind}</span>
								</span>
							</button>
						</li>
					{/each}
					<li>
						<button
							type="button"
							onclick={() => pick(0)}
							aria-pressed={shown === 0}
							class="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors {shown ===
							0
								? 'bg-white/12 ring-1 ring-accent/60'
								: 'hover:bg-white/5'}"
						>
							<span class="size-2 flex-none rounded-full bg-white/40"></span>
							<span class="flex min-w-0 flex-col">
								<span class="truncate font-semibold">Background</span>
								<span class="text-fine text-paper/80">Your original</span>
							</span>
						</button>
					</li>
				</ol>
			</div>
		</div>

		<p class="mt-8 max-w-[44rem] text-copy text-paper/80">
			<span class="font-semibold text-white">The request:</span> “{request}” A real session in
			Photoshop, on an iPhone photo.
		</p>
	</div>
</section>

<style>
	.sail-in {
		animation: sail-in 600ms ease-out both;
	}
	@keyframes sail-in {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.sail-in {
			animation: none;
		}
	}
</style>
