<script lang="ts">
	import { onMount } from 'svelte';
	import { inView, reveal } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { layerEdits } from '#lib/content/layer-edits.ts';
	import { tabKeydown } from '#lib/tabs.ts';

	// One sentence, then the layers it made, one at a time, ending on a held
	// before and after. Every frame is a real export of that layer state.
	let { headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' } = $props();

	let pick = $state(0);
	const edit = $derived(layerEdits[pick]);
	const total = $derived(edit.layers.length);
	const states = $derived(Array.from({ length: total + 1 }, (_, n) => n));

	// How many layers are on (0 = the photo as shot), and whether the held
	// before | after split is showing.
	let step = $state(layerEdits[0].layers.length);
	let compare = $state(true);
	let split = $state(50);

	let reduced = $state(false);
	let touched = false;
	let timer: ReturnType<typeof setTimeout> | undefined;

	function stop() {
		clearTimeout(timer);
		timer = undefined;
	}

	// Plays the edit: the photo as shot, each layer in turn, then the split.
	function play() {
		stop();
		compare = false;
		step = 0;
		const next = () => {
			if (step < total) {
				step += 1;
				timer = setTimeout(next, 850);
			} else {
				timer = setTimeout(() => {
					compare = true;
					split = 50;
				}, 900);
			}
		};
		timer = setTimeout(next, 1100);
	}

	function choose(i: number) {
		if (i === pick) return;
		track(`layers-${layerEdits[i].key}`);
		pick = i;
		if (reduced) {
			step = layerEdits[i].layers.length;
			compare = true;
		} else play();
	}

	function show(n: number) {
		touched = true;
		stop();
		compare = false;
		step = n;
	}

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		return stop;
	});

	function onView(v: boolean) {
		if (v && !reduced && !touched && !timer) play();
		if (!v) stop();
	}

	const src = (n: number) => `/landing/layers/${edit.key}-${n}.webp`;

	// The layers top first, as a layers panel lists them, each with its step.
	const topFirst = $derived(edit.layers.map((l, i) => ({ ...l, n: i + 1 })).reverse());

	// What the photo shows right now, for screen readers (the frames are decoration).
	const showing = $derived(
		compare
			? `${edit.alt}: the photo as shot beside the finished edit`
			: step === 0
				? `${edit.alt}, as shot`
				: `${edit.alt}, with ${step} of ${total} layers on, up to ${edit.layers[step - 1].name}`
	);
</script>

<section id="layers" class="bg-paper px-4 py-24 md:py-32" aria-labelledby="layers-title">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:items-end lg:gap-16">
			<div>
				<p class="lp-eyebrow text-terracotta-ink">Real edits</p>
				<svelte:element
					this={headingLevel}
					id="layers-title"
					class="lp-h2 lp-rise mt-4 text-brand"
					use:reveal
				>
					<span><span>One sentence.</span></span>
					<span><span class="font-serif text-terracotta-ink italic">Real layers.</span></span>
				</svelte:element>
			</div>
			<p class="text-lg leading-relaxed text-neutral-700">
				Say it the way you would to a friend. Your AI picks the Photoshop tools, and every step
				lands as a named layer you can turn off, change or delete. Tap a layer to see the photo up
				to that step.
			</p>
		</div>

		<div class="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Edits">
			{#each layerEdits as e, i (e.key)}
				<button
					type="button"
					role="tab"
					id="layers-tab-{e.key}"
					aria-selected={i === pick}
					aria-controls="layers-panel"
					tabindex={i === pick ? 0 : -1}
					data-tracked
					onclick={() => choose(i)}
					onkeydown={(ev) => tabKeydown(ev, choose)}
					class="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors {i ===
					pick
						? 'bg-brand text-white'
						: 'bg-white text-brand ring-1 ring-brand/15 hover:ring-brand/40'}"
				>
					<span class="font-mono text-[12px] {i === pick ? 'text-accent' : 'text-terracotta-ink'}"
						>0{i + 1}</span
					>
					{e.word}
				</button>
			{/each}
		</div>

		<div
			id="layers-panel"
			role="tabpanel"
			aria-labelledby="layers-tab-{edit.key}"
			class="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,10fr)_minmax(0,11fr)] lg:gap-14"
			use:inView={onView}
		>
			<!-- The conversation and the layers -->
			<div class="order-2 lg:order-1">
				<div class="flex justify-end">
					<p
						class="max-w-[85%] rounded-2xl rounded-tr-md bg-brand-deep px-4 py-3 text-[16px] leading-snug text-white shadow-[0_14px_30px_-18px_rgba(15,41,34,0.7)]"
					>
						<span class="mb-1 block text-[11px] tracking-[0.12em] text-[#9fb5ac] uppercase"
							>You</span
						>
						{edit.prompt}
					</p>
				</div>
				<p
					class="mt-3 inline-block rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-[15px] text-neutral-800 ring-1 ring-[#e6dfcf]"
				>
					<span class="mb-0.5 block text-[11px] tracking-[0.12em] text-neutral-500 uppercase"
						>Editmamei</span
					>
					{edit.reply}
				</p>

				<div
					class="mt-6 rounded-2xl bg-white p-3 shadow-[0_24px_50px_-30px_rgba(15,41,34,0.45)] ring-1 ring-[#e6dfcf]"
				>
					<div
						class="flex items-center justify-between px-2 pb-2 text-[11px] tracking-[0.14em] text-neutral-500 uppercase"
					>
						<span>Layers</span>
						<span class="font-mono tracking-normal">{step}/{total} on</span>
					</div>
					<ol class="flex flex-col gap-1" aria-label="Layers, top first">
						{#each topFirst as l (edit.key + l.name)}
							{@const on = l.n <= step}
							{@const current = l.n === step && !compare}
							<li>
								<button
									type="button"
									onclick={() => show(l.n)}
									class="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[14.5px] transition-all duration-300 {current
										? 'bg-brand text-white'
										: on
											? 'text-brand hover:bg-cream'
											: 'text-neutral-400 hover:bg-cream'}"
								>
									<span class="flex items-center gap-2.5">
										<span
											class="size-2 flex-none rounded-full {on
												? current
													? 'bg-accent'
													: 'bg-brand'
												: 'bg-neutral-300'}"
										></span>
										{l.name}
									</span>
									<span class="text-[12px] opacity-70">{l.kind}</span>
								</button>
							</li>
						{/each}
						<li>
							<button
								type="button"
								onclick={() => show(0)}
								class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[14.5px] transition-colors {step ===
									0 && !compare
									? 'bg-brand text-white'
									: 'text-neutral-500 hover:bg-cream'}"
							>
								<span>Background</span>
								<span class="text-[12px] opacity-70">As shot</span>
							</button>
						</li>
					</ol>
				</div>
				<div class="mt-4 flex flex-wrap items-center gap-3 text-[14px]">
					<button
						type="button"
						onclick={() => {
							touched = true;
							play();
						}}
						class="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 font-semibold text-brand ring-1 ring-brand/20 hover:ring-brand/50"
						>▶ Play the edit</button
					>
					<button
						type="button"
						onclick={() => {
							touched = true;
							stop();
							step = total;
							compare = true;
						}}
						class="inline-flex min-h-10 items-center rounded-full px-4 font-semibold text-brand underline underline-offset-4"
						>Before and after</button
					>
				</div>
			</div>

			<!-- The photo -->
			<div class="order-1 lg:order-2">
				<div
					class="mx-auto max-w-[30rem] rounded-[6px] bg-white p-2.5 pb-3 shadow-[0_40px_80px_-40px_rgba(15,41,34,0.55)] ring-1 ring-black/5 transition-transform duration-500 motion-reduce:transition-none sm:p-3.5"
					style="transform: rotate({pick === 1 ? 0.8 : -0.8}deg)"
				>
					<div
						class="relative overflow-hidden bg-neutral-200"
						style="aspect-ratio: {edit.size[0]} / {edit.size[1]}"
					>
						<p class="sr-only">{showing}</p>
						{#each states as n (edit.key + n)}
							<img
								src={src(n)}
								alt=""
								width={edit.size[0]}
								height={edit.size[1]}
								loading="lazy"
								class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none"
								style="opacity: {compare ? (n === total ? 1 : 0) : n <= step ? 1 : 0}"
							/>
						{/each}
						{#if compare}
							<img
								src={src(0)}
								alt=""
								width={edit.size[0]}
								height={edit.size[1]}
								class="absolute inset-0 h-full w-full object-cover"
								style="clip-path: inset(0 {100 - split}% 0 0);"
							/>
							<div
								class="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
								style="left: calc({split}% - 1px);"
								aria-hidden="true"
							>
								<span
									class="absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[12px] text-brand shadow"
									>⇆</span
								>
							</div>
							<span
								class="pointer-events-none absolute top-2.5 left-2.5 rounded bg-black/70 px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
								>Before</span
							>
							<span
								class="pointer-events-none absolute top-2.5 right-2.5 rounded bg-terracotta-ink px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
								>After</span
							>
							<input
								type="range"
								min="0"
								max="100"
								bind:value={split}
								aria-label="Compare before and after"
								class="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
							/>
						{:else}
							<span
								class="pointer-events-none absolute bottom-2.5 left-2.5 rounded bg-black/65 px-2 py-1 text-[12px] text-white"
								>{step === 0 ? 'As shot' : edit.layers[step - 1].name}</span
							>
						{/if}
					</div>
					<p class="mt-2.5 flex justify-between text-[12px] text-neutral-500">
						<span>Photo: {edit.credit} on Unsplash</span>
						<span class="font-serif italic">Real Photoshop exports</span>
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
