<script lang="ts">
	import { onMount } from 'svelte';
	import '#lib/components/landing/landing.css';
	import { reveal } from '#lib/actions/reveal.ts';

	// One photo, four requests, made with Editmamei in PhotoCraft on 2027-01-01. Every
	// picture here is that edit's own export after the request, scaled for the web.
	// The layered file is IMG_4261_golden-vineyard.psd in the photo library.
	const DIR = '/landing/vineyard';
	const BEFORE = `${DIR}/before.webp`;
	const set = (src: string) =>
		[800, 1100].map((w) => `${src.replace('.webp', `-${w}.webp`)} ${w}w`).join(', ') +
		`, ${src} 1600w`;

	const steps = [
		{
			ask: 'Give this photo warm golden hour light. Keep everything else exactly the same.',
			short: 'Warm golden hour light',
			did: 'Six new layers: warm light, leaves, highlights, sky, sun glow and contrast.',
			src: `${DIR}/step-1.webp`
		},
		{
			ask: 'Make it a little less warm.',
			short: 'A little less warm',
			did: 'Two of those layers turned down. Nothing else touched.',
			src: `${DIR}/step-2.webp`
		},
		{
			ask: 'Brighten their faces slightly.',
			short: 'Brighten their faces',
			did: 'One new layer that only reaches their faces.',
			src: `${DIR}/step-3.webp`
		},
		{
			ask: 'Make the sky softer.',
			short: 'A softer sky',
			did: 'The sky layer faded from 85% to 55%.',
			src: `${DIR}/step-4.webp`
		}
	];

	// "Look closer": crops from the full-size original and the finished edit, all 16:11.
	const crops = [
		{ id: 'label', name: 'Label', note: 'Every letter on the bottle is the same.' },
		{ id: 'faces', name: 'Faces', note: 'The same two people, in warmer light.' },
		{ id: 'flowers', name: 'Flowers', note: 'Every leaf and petal is where it was.' }
	] as const;

	let current = $state(0);
	let pos = $state(30);
	let dragging = $state(false);
	let box = $state<HTMLElement>();
	let lens = $state<{ x: number; y: number; w: number; h: number } | null>(null);
	let cropAt = $state(0);

	// On a phone the line would run through the label on the original.
	onMount(() => {
		if (matchMedia('(max-width: 639px)').matches) pos = 44;
	});

	const step = $derived(steps[current]);
	const crop = $derived(crops[cropAt]);

	function setFromEvent(e: PointerEvent) {
		if (!box) return;
		const r = box.getBoundingClientRect();
		pos = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
	}
	function onDown(e: PointerEvent) {
		dragging = true;
		lens = null;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		setFromEvent(e);
	}
	function onMove(e: PointerEvent) {
		if (dragging) return setFromEvent(e);
		if (e.pointerType !== 'mouse' || !box) return;
		const r = box.getBoundingClientRect();
		lens = { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
	}
	function onUp() {
		dragging = false;
	}

	const ZOOM = 2.6;
	const R = 92;
	const lensSrc = $derived(lens ? ((lens.x / lens.w) * 100 < pos ? BEFORE : step.src) : null);
</script>

<section
	id="compare"
	class="relative scroll-mt-16 bg-paper px-4 py-16 md:px-10 md:py-32"
	aria-labelledby="compare-title"
>
	<div class="mx-auto max-w-[78rem]">
		<div class="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start lg:gap-14">
			<div class="lg:sticky lg:top-28">
				<h2 id="compare-title" class="text-section font-[750] text-brand">Edited, not redrawn.</h2>
				<p class="mt-5 text-lead text-brand/85">
					One photo, four requests. Editmamei changed the light and the color, in layers, and left
					the rest of the photo as it was.
				</p>
				<p class="mt-4 text-lead text-brand/85">
					Ask for a change and it adjusts a layer. It never starts the photo over. <a
						href="/engine#eight-layers"
						data-track="desktop-layers-link"
						class="font-semibold text-brand underline underline-offset-4"
						>See one photo in eight layers</a
					>.
				</p>
				<ul class="mt-7 flex flex-col gap-3 text-copy text-brand">
					{#each ['The same photo, at full resolution', 'Every step is a layer: change it, hide it or undo it', 'Nothing added unless you ask for it'] as point (point)}
						<li class="flex items-center gap-3">
							<span
								class="grid size-7 flex-none place-items-center rounded-full bg-brand text-accent"
							>
								<svg
									aria-hidden="true"
									class="size-4"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="3"
									stroke-linecap="round"
									stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg
								>
							</span>
							{point}
						</li>
					{/each}
				</ul>
			</div>

			<div class="lp-fade min-w-0" use:reveal>
				<!-- The requests, in order; each shows the photo as it stood after it -->
				<p id="compare-pick" class="text-fine font-semibold text-brand">Pick a request</p>
				<div
					class="mt-2 grid grid-cols-2 gap-2 xl:grid-cols-4"
					role="group"
					aria-labelledby="compare-pick"
				>
					{#each steps as s, i (s.src)}
						<button
							type="button"
							aria-pressed={current === i}
							onclick={() => (current = i)}
							class="flex min-h-14 cursor-pointer items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-left text-fine leading-tight font-semibold transition-colors {current ===
							i
								? 'border-brand bg-brand text-white'
								: 'border-brand/20 bg-white text-brand hover:border-brand/50'}"
						>
							<span
								class="grid size-6 flex-none place-items-center rounded-full {current === i
									? 'bg-accent text-brand-deep'
									: 'bg-brand/10 text-brand'}">{i + 1}</span
							>
							{s.short}
						</button>
					{/each}
				</div>
				<div class="mt-4 min-h-[7.75rem] sm:min-h-[3.75rem]" aria-live="polite">
					<p class="text-copy font-semibold text-brand">“{step.ask}”</p>
					<p class="mt-1 text-fine text-brand/85">{step.did}</p>
				</div>

				<div
					bind:this={box}
					class="relative mt-4 aspect-[3/2] cursor-ew-resize touch-pan-y overflow-hidden bg-neutral-900 shadow-[0_40px_80px_-40px_rgba(20,55,49,0.6)] select-none has-[input[type=range]:focus-visible]:outline-3 has-[input[type=range]:focus-visible]:outline-offset-3 has-[input[type=range]:focus-visible]:outline-brand"
					onpointerdown={onDown}
					onpointermove={onMove}
					onpointerup={onUp}
					onpointercancel={onUp}
					onpointerleave={() => (lens = null)}
					role="presentation"
				>
					<img
						src={BEFORE}
						srcset={set(BEFORE)}
						sizes="(max-width: 1023px) 92vw, 720px"
						alt="A couple at a small table in a vineyard, as shot"
						loading="lazy"
						draggable="false"
						class="pointer-events-none absolute inset-0 h-full w-full object-cover [-webkit-touch-callout:none]"
					/>
					<div class="absolute inset-0" style="clip-path: inset(0 0 0 {pos}%);">
						{#each steps as s, i (s.src)}
							<img
								src={s.src}
								srcset={set(s.src)}
								sizes="(max-width: 1023px) 92vw, 720px"
								alt={i === current ? `The same photo after request ${i + 1}: ${s.short}` : ''}
								loading="lazy"
								draggable="false"
								class="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 [-webkit-touch-callout:none] {i ===
								current
									? 'opacity-100'
									: 'opacity-0'}"
							/>
						{/each}
					</div>

					<span
						class="lp-glass absolute top-3 left-3 rounded-full px-3 py-1 text-fine font-semibold text-white"
						>Your photo</span
					>
					<span
						class="absolute top-3 right-3 rounded-full bg-accent px-3.5 py-1.5 text-fine font-bold text-brand-deep shadow-lg"
						>After request {current + 1}</span
					>

					<div
						class="pointer-events-none absolute inset-y-0 w-[3px] bg-accent shadow-[0_0_22px_5px_rgba(206,255,140,0.6)]"
						style="left: calc({pos}% - 1.5px);"
					>
						<span
							class="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-xl"
						>
							<svg
								aria-hidden="true"
								class="size-5"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2.2"
								stroke-linecap="round"
								stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg
							>
						</span>
					</div>

					{#if lens && lensSrc && !dragging}
						<div
							class="pointer-events-none absolute rounded-full border-2 border-white/90 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)]"
							style="width: {R * 2}px; height: {R * 2}px; left: {lens.x - R}px; top: {lens.y -
								R}px; background-image: url({lensSrc}); background-size: {lens.w * ZOOM}px {lens.h *
								ZOOM}px; background-position: {-(lens.x * ZOOM - R)}px {-(lens.y * ZOOM - R)}px;"
							aria-hidden="true"
						></div>
					{/if}

					<label class="sr-only" for="compare-range">Compare the original with the result</label>
					<input
						id="compare-range"
						type="range"
						min="0"
						max="100"
						step="1"
						bind:value={pos}
						class="sr-only"
					/>
				</div>

				<p class="mt-3 text-fine text-brand/85">
					Edited in PhotoCraft, in layers · 3000 × 2000, the full original size
				</p>

				<!-- Look closer: one crop at a time, the original against the finished edit -->
				<div class="mt-8">
					<div class="flex flex-wrap items-center gap-2">
						<p id="closer-pick" class="mr-1 text-fine font-semibold text-brand">Look closer</p>
						<div class="flex gap-2" role="group" aria-labelledby="closer-pick">
							{#each crops as c, i (c.id)}
								<button
									type="button"
									aria-pressed={cropAt === i}
									onclick={() => (cropAt = i)}
									class="min-h-11 cursor-pointer rounded-full border-2 px-4 text-fine font-semibold transition-colors {cropAt ===
									i
										? 'border-brand bg-brand text-white'
										: 'border-brand/20 bg-white text-brand hover:border-brand/50'}">{c.name}</button
								>
							{/each}
						</div>
					</div>
					<figure class="m-0 mt-3">
						<div class="grid grid-cols-1 gap-1 overflow-hidden sm:grid-cols-2">
							{#each [{ label: 'Original', key: 'before' }, { label: 'After all four', key: 'after' }] as half (half.key)}
								<div class="relative aspect-[16/11] bg-neutral-900">
									<img
										src="{DIR}/crop-{crop.id}-{half.key}.webp"
										alt="{crop.name}, close up: {half.label.toLowerCase()}"
										loading="lazy"
										draggable="false"
										class="pointer-events-none absolute inset-0 h-full w-full object-cover [-webkit-touch-callout:none]"
									/>
									<span
										class="absolute top-2 left-2 rounded-full px-2.5 py-1 text-fine font-bold {half.key ===
										'before'
											? 'lp-glass text-white'
											: 'bg-accent text-brand-deep'}">{half.label}</span
									>
								</div>
							{/each}
						</div>
						<figcaption class="mt-2.5 text-fine font-semibold text-brand">{crop.note}</figcaption>
					</figure>
					<p class="mt-4 text-fine text-brand/75">Photo: Signature Edits.</p>
				</div>
			</div>
		</div>
	</div>
</section>
