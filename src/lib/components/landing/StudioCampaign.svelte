<script lang="ts">
	import Sentences from '#lib/components/Sentences.svelte';
	import { compareDrag } from '#lib/actions/compare-drag.ts';
	import { lazyPoster } from '#lib/actions/reveal.ts';
	import '#lib/components/landing/landing.css';
	import { onMount } from 'svelte';
	import { inView } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { mediaUrl } from '#lib/media.ts';
	import { ads, rideLayers, SPOT_SECONDS, spotLanes, spotScoreNote } from '#lib/content/studio.ts';

	// One real campaign, start to finish: the photo edit, the ads built from it,
	// the cinema spot and its score. Each step shows the actual output.
	let split = $state(50);

	let spot = $state<HTMLVideoElement>();
	let muted = $state(true);
	let paused = $state(true);
	let time = $state(0);
	let reduced = $state(false);
	// Set when the visitor pauses, so scrolling back doesn't restart it.
	let held = false;

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	// The playhead follows the video every frame while it plays (timeupdate
	// alone fires only a few times a second).
	$effect(() => {
		if (paused || !spot) return;
		const el = spot;
		let raf = 0;
		const tick = () => {
			time = el.currentTime;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	function onSpotView(visible: boolean) {
		if (!spot) return;
		// It never takes the sound over from a film the visitor started.
		const busy = [...document.querySelectorAll('video')].some(
			(v) => v !== spot && !v.paused && !v.muted
		);
		if (visible && !reduced && !held && !busy) spot.play().catch(() => {});
		else if (!visible) spot.pause();
	}

	function togglePlay() {
		if (!spot) return;
		held = !spot.paused;
		if (spot.paused) spot.play().catch(() => {});
		else spot.pause();
	}

	function toggleSound() {
		if (!spot) return;
		muted = !muted;
		if (!muted) {
			track('studio-spot-sound-on');
			held = false;
			if (spot.paused) spot.play().catch(() => {});
		}
	}

	const playing = (at: number, len: number) => !paused && time >= at && time < at + len;
	const pct = (s: number) => `${(s / SPOT_SECONDS) * 100}%`;
	const SPOT_FRAMES = SPOT_SECONDS * 24;
</script>

<section
	id="studio"
	class="lp-stage lp-grain relative overflow-hidden px-4 py-16 md:px-10 md:py-32"
	aria-labelledby="studio-title"
>
	<div
		class="pointer-events-none absolute inset-0 -z-[1]"
		style="background: radial-gradient(40% 35% at 85% 8%, rgba(255,205,64,0.10), transparent 70%), radial-gradient(45% 40% at 5% 60%, rgba(206,255,140,0.08), transparent 70%);"
		aria-hidden="true"
	></div>
	<div class="mx-auto max-w-[78rem]">
		<h2 id="studio-title" class="text-section font-[750] text-balance text-white">
			<Sentences text="One photo. A whole campaign." />
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-paper/80 md:mt-5">
			All in one chat: the photo, the ads, the video and its music. Every piece is a file you can
			open and change. No image, video or music model made any of it. The photo edit is free. The
			finished ads, the video and the music are Pro.
		</p>

		<!-- 01 and 02 -->
		<div class="mt-14 grid gap-14 lg:grid-cols-[minmax(0,11fr)_minmax(0,12fr)] lg:gap-12">
			<div>
				<h3 class="text-card font-bold text-[#f7f4ec]">Edit the photo</h3>
				<p class="mt-2 max-w-[34em] leading-relaxed text-[#b9c9c2]">
					Five adjustment layers in Photoshop. Drag to compare.
				</p>
				<div
					class="relative mt-6 aspect-[1400/912] cursor-ew-resize touch-pan-y overflow-hidden bg-black select-none has-[input[type=range]:focus-visible]:outline-3 has-[input[type=range]:focus-visible]:outline-offset-3 has-[input[type=range]:focus-visible]:outline-accent"
					use:compareDrag={{ move: (p) => (split = p) }}
					role="presentation"
				>
					<img
						src="/landing/studio/ride-after.webp"
						srcset="/landing/studio/ride-after-800.webp 800w, /landing/studio/ride-after-1100.webp 1100w, /landing/studio/ride-after.webp 1400w"
						sizes="(max-width: 480px) min(92vw, 360px), (max-width: 1023px) 92vw, 720px"
						alt="A cyclist on the coast road below Vesuvius, after the edit: clearer, warmer, the sea bluer"
						width="1400"
						height="912"
						loading="lazy"
						draggable="false"
						class="pointer-events-none absolute inset-0 h-full w-full object-cover [-webkit-touch-callout:none]"
					/>
					<img
						src="/landing/studio/ride-before.webp"
						srcset="/landing/studio/ride-before-800.webp 800w, /landing/studio/ride-before-1100.webp 1100w, /landing/studio/ride-before.webp 1400w"
						sizes="(max-width: 480px) min(92vw, 360px), (max-width: 1023px) 92vw, 720px"
						alt="Before the edit: the same coast road, hazy and flat"
						width="1400"
						height="912"
						loading="lazy"
						draggable="false"
						class="pointer-events-none absolute inset-0 h-full w-full object-cover [-webkit-touch-callout:none]"
						style="clip-path: inset(0 {100 - split}% 0 0);"
					/>
					<div
						class="pointer-events-none absolute inset-y-0 w-[3px] bg-accent shadow-[0_0_20px_4px_rgba(206,255,140,0.55)]"
						style="left: calc({split}% - 1.5px);"
						aria-hidden="true"
					>
						<!-- What a finger can grab: wider than the line, and never a page scroll -->
						<span
							data-grip
							class="pointer-events-auto absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 touch-none"
						></span>
						<span
							class="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-fine font-bold text-brand-deep"
							>⇆</span
						>
					</div>
					<span
						class="lp-glass pointer-events-none absolute top-3 left-3 rounded-md px-2 py-0.5 text-fine tracking-[0.1em] text-white uppercase"
						>Before</span
					>
					<span
						class="pointer-events-none absolute top-3 right-3 rounded-md bg-accent px-2 py-0.5 text-fine font-bold tracking-[0.1em] text-brand-deep uppercase"
						>After</span
					>
					<input
						type="range"
						min="0"
						max="100"
						step="1"
						bind:value={split}
						aria-label="Compare the photo before and after the edit"
						class="sr-only"
					/>
				</div>
				<ol class="mt-4 flex flex-col gap-1.5 text-fine" aria-label="Layers, top first">
					{#each [...rideLayers].reverse() as l (l.name)}
						<li
							class="flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-1.5 ring-1 ring-white/8"
						>
							<span class="flex items-center gap-2 text-[#eef3ef]"
								><span class="size-1.5 rounded-full bg-accent"></span>{l.name}</span
							>
							<span class="text-fine text-[#8fa59c]">{l.kind}</span>
						</li>
					{/each}
				</ol>
			</div>

			<div>
				<h3 class="text-card font-bold text-[#f7f4ec]">Lay out the ads</h3>
				<p class="mt-2 max-w-[36em] leading-relaxed text-[#b9c9c2]">
					Four sizes from one photo, each a Photoshop file with every piece on its own named layer.
				</p>
				<div class="mt-6 grid gap-4">
					{#each ads.slice(0, 1) as ad (ad.id)}
						<figure class="m-0">
							<img
								src="/landing/studio/ad-{ad.id}.webp"
								srcset={ad.srcset}
								sizes={ad.sizes}
								alt="{ad.name} ad: Ride the long way. Cycling tours of the Bay of Naples."
								width={ad.img[0]}
								height={ad.img[1]}
								loading="lazy"
								class="w-full"
							/>
							<figcaption class="mt-2 text-fine text-[#9fb5ac]">
								<b class="font-semibold text-[#e3ebe6]">{ad.name}</b> · {ad.size[0]} × {ad.size[1]} ·
								{ad.layers} layers
							</figcaption>
						</figure>
					{/each}
					<div class="grid grid-cols-[2fr_1.69fr_3fr] items-end gap-3 sm:gap-4">
						{#each ads.slice(1) as ad (ad.id)}
							<figure class="m-0">
								<img
									src="/landing/studio/ad-{ad.id}.webp"
									srcset={ad.srcset}
									sizes={ad.sizes}
									alt="{ad.name} ad from the same photo"
									width={ad.img[0]}
									height={ad.img[1]}
									loading="lazy"
									class="w-full"
								/>
								<figcaption class="mt-2 text-fine leading-snug text-[#9fb5ac]">
									<b class="block font-semibold text-[#e3ebe6]">{ad.name}</b>
									<span class="block">{ad.size[0]} × {ad.size[1]}</span>
									<span class="block">{ad.layers} layers</span>
								</figcaption>
							</figure>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- 03 and 04 -->
		<div class="mt-20 grid gap-14 lg:grid-cols-[minmax(0,14fr)_minmax(0,9fr)] lg:gap-12">
			<div>
				<h3 class="text-card font-bold text-[#f7f4ec]">Make the video</h3>
				<p class="mt-2 max-w-[38em] leading-relaxed text-[#b9c9c2]">
					Eight seconds, made frame by frame on your computer, with the music mixed under it.
				</p>
				<div class="relative mt-6 overflow-hidden bg-black" use:inView={onSpotView}>
					<video
						bind:this={spot}
						bind:paused
						bind:muted
						loop
						playsinline
						preload="none"
						use:lazyPoster={'/landing/studio/spot-line-800.webp'}
						width="1280"
						height="692"
						class="block aspect-[1998/1080] w-full"
						aria-label="The video ad, eight seconds with music: the edited photo, the line Some roads are worth the long way, and the logo card"
					>
						<source src={mediaUrl('desktop/studio-spot-1280.mp4')} type="video/mp4" />
					</video>
					<span
						class="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded bg-black/45 px-2 py-1 font-mono text-fine text-white/85"
						aria-hidden="true"
						><span class="size-1.5 rounded-full {paused ? 'bg-white/40' : 'bg-[#ff4d3d]'}"></span>
						frame {String(Math.min(SPOT_FRAMES, Math.floor(time * 24) + 1)).padStart(4, '0')} / {String(
							SPOT_FRAMES
						).padStart(4, '0')}</span
					>
					<div class="absolute right-3 bottom-3 flex gap-2">
						<button
							type="button"
							class="lp-glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-fine font-semibold text-white"
							onclick={togglePlay}
							>{#if paused}<svg
									viewBox="0 0 24 24"
									class="size-4"
									fill="currentColor"
									aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg
								> Play{:else}<svg
									viewBox="0 0 24 24"
									class="size-4"
									fill="currentColor"
									aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg
								> Pause{/if}</button
						>
						<button
							type="button"
							data-tracked
							onclick={toggleSound}
							class="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-fine font-semibold {muted
								? 'bg-accent text-brand-deep'
								: 'lp-glass text-white'}"
						>
							<svg
								viewBox="0 0 24 24"
								class="size-4"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								aria-hidden="true"
								><path
									d="M4 9v6h4l5 4V5L8 9H4z"
									fill="currentColor"
									stroke="none"
								/>{#if muted}<path d="M17 9l5 6M22 9l-5 6" />{:else}<path
										d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"
									/>{/if}</svg
							>
							{muted ? 'Turn sound on' : 'Mute'}
						</button>
					</div>
				</div>
			</div>

			<div>
				<h3 class="text-card font-bold text-[#f7f4ec]">Write the music</h3>
				<p class="mt-2 leading-relaxed text-[#b9c9c2]">
					The music is written as notes that follow the picture. Turn the sound on to hear it.
				</p>
				<div class="mt-6 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10" aria-hidden="true">
					<div class="relative grid gap-2">
						{#if time > 0}
							<div class="pointer-events-none absolute inset-y-0 right-0 left-[7.25rem]">
								<span
									class="absolute -top-1 bottom-4 w-px bg-accent shadow-[0_0_8px_rgba(206,255,140,0.8)]"
									style="left: {pct(time % SPOT_SECONDS)}"
								></span>
							</div>
						{/if}
						{#each spotLanes as lane (lane.name)}
							<div class="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3">
								<span class="truncate text-fine text-[#9fb5ac]">{lane.name}</span>
								<div class="relative h-5 rounded bg-white/[0.04]">
									{#each lane.notes as n (n.at)}
										<span
											class="absolute inset-y-0.5 rounded-[3px] transition-colors duration-150 {playing(
												n.at,
												n.len
											)
												? 'bg-accent shadow-[0_0_14px_rgba(206,255,140,0.6)]'
												: 'bg-white/25'} border-l-2 border-[#0b1512]"
											style="left: {pct(n.at)}; width: max(3px, {pct(n.len)});"
										></span>
									{/each}
								</div>
							</div>
						{/each}
						<div class="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
							<span></span>
							<div class="relative h-4 text-fine text-[#9fb5ac]">
								{#each [0, 2, 4, 6, 8] as s (s)}
									<span
										class="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full {s %
										4
											? 'max-[359px]:hidden'
											: ''}"
										style="left: {pct(s)}">{s} s</span
									>
								{/each}
							</div>
						</div>
					</div>
				</div>
				<blockquote
					class="mt-5 border-l-2 border-accent/60 pl-4 text-fine leading-relaxed text-[#c9d8d1]"
				>
					“{spotScoreNote}”
					<footer class="mt-1.5 text-fine text-[#8fa59c]">
						The AI’s own note at the top of the score.
					</footer>
				</blockquote>
			</div>
		</div>

		<p class="mt-14 text-fine leading-relaxed text-[#8fa59c]">
			Lungomare is a made-up brand for this demo. Photo: Margo Evardson on Unsplash. The edit was
			made with the free tools in Photoshop. The ads, the video and its music were made with Pro.
		</p>
	</div>
</section>
