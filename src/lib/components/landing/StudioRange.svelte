<script lang="ts">
	import { onMount } from 'svelte';
	import { inView, reveal } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { mediaUrl } from '#lib/media.ts';
	import { SCORE_SECONDS, scorePeaks, studioMakes } from '#lib/content/studio.ts';
	import PosterStack from '#lib/components/landing/PosterStack.svelte';

	// The same tools with no photo at all: an app ad made of motion design, and
	// a music bed on its own. Both are real outputs.
	let { headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' } = $props();

	let orbit = $state<HTMLVideoElement>();
	let reduced = $state(false);
	let orbitPaused = $state(true);
	// Set when the visitor pauses, so scrolling back doesn't restart it.
	let orbitHeld = false;

	let audio = $state<HTMLAudioElement>();
	let audioPaused = $state(true);
	let audioTime = $state(0);

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	$effect(() => {
		if (audioPaused || !audio) return;
		const el = audio;
		let raf = 0;
		const tick = () => {
			audioTime = el.currentTime;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	function toggleOrbit() {
		if (!orbit) return;
		orbitHeld = !orbit.paused;
		if (orbit.paused) orbit.play().catch(() => {});
		else orbit.pause();
	}

	function onOrbitView(visible: boolean) {
		if (!orbit) return;
		if (visible && !reduced && !orbitHeld) orbit.play().catch(() => {});
		else if (!visible) orbit.pause();
	}

	function toggleScore() {
		if (!audio) return;
		if (audio.paused) {
			track('studio-score-play');
			audio.play().catch(() => {});
		} else audio.pause();
	}

	const progress = $derived(audioTime / SCORE_SECONDS);
	const clock = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`;
</script>

<section id="studio-range" class="bg-cream px-4 py-24 md:py-32" aria-labelledby="range-title">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-[46rem]">
			<p class="lp-eyebrow text-terracotta-ink">Design Studio</p>
			<svelte:element
				this={headingLevel}
				id="range-title"
				class="lp-h2 lp-rise mt-4 text-brand"
				use:reveal
			>
				<span><span>Not only photos.</span></span>
			</svelte:element>
			<p class="mt-6 text-lg leading-relaxed text-neutral-700">
				The same tools start from a blank page just as well: an app ad, a title card, a launch reel,
				a jingle. Describe it, look at the preview, ask for changes.
			</p>
		</div>

		<!-- Lay it out -->
		<div
			class="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,15fr)] lg:gap-14"
		>
			<div>
				<h3
					id="layouts"
					class="scroll-mt-24 text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none font-bold tracking-[-0.035em] text-brand"
				>
					Lay it out.
				</h3>
				<p class="mt-5 text-[17px] leading-relaxed text-neutral-700">
					Your AI designs the poster, and Editmamei builds it as a new Photoshop document: five
					named layers, the photo as a smart object. Text that matches the design comes in as live
					type; this title mixes two colors, so it stays as pixels on its own layer.
				</p>
				<p class="mt-4 text-[13px] text-neutral-500">Photo: Angel Ceballos on Unsplash.</p>
			</div>
			<PosterStack />
		</div>

		<div
			class="mt-20 grid gap-12 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-14"
		>
			<figure class="m-0" use:inView={onOrbitView}>
				<h3
					id="video"
					class="mb-5 scroll-mt-24 text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none font-bold tracking-[-0.035em] text-brand"
				>
					This video.
				</h3>
				<div class="relative max-w-[17rem]">
					<video
						bind:this={orbit}
						bind:paused={orbitPaused}
						muted
						loop
						playsinline
						preload="metadata"
						poster="/landing/studio/orbit-poster.webp"
						width="540"
						height="960"
						class="block aspect-[9/16] w-full max-w-[17rem] rounded-[22px] bg-[#0d1117] shadow-[0_30px_70px_-30px_rgba(15,41,34,0.6)] ring-1 ring-black/10"
						aria-label="Orbit, an app ad: notifications swarm in 3D, a ring swallows them, the line Get your hours back"
					>
						<source src={mediaUrl('desktop/studio-orbit-540.mp4')} type="video/mp4" />
					</video>
					<button
						type="button"
						onclick={toggleOrbit}
						aria-label={orbitPaused ? 'Play the Orbit ad' : 'Pause the Orbit ad'}
						class="lp-glass absolute right-3 bottom-3 grid size-10 place-items-center rounded-full text-white"
						>{#if orbitPaused}<svg
								viewBox="0 0 24 24"
								class="size-4"
								fill="currentColor"
								aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg
							>{:else}<svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true"
								><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg
							>{/if}</button
					>
				</div>
				<figcaption class="mt-3 max-w-[17rem] text-[13.5px] leading-snug text-neutral-600">
					<b class="font-semibold text-brand">An ad with no photo in it.</b> Sixteen seconds of motion
					design for a made-up app, written as a scene and rendered on your computer.
				</figcaption>
			</figure>

			<div class="flex flex-col gap-8">
				<h3
					id="sound"
					class="-mb-3 scroll-mt-24 text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none font-bold tracking-[-0.035em] text-brand"
				>
					This track.
				</h3>
				<!-- The music bed -->
				<div class="rounded-[22px] bg-brand-deep p-6 text-paper md:p-7">
					<div class="flex flex-wrap items-center gap-4">
						<button
							type="button"
							data-tracked
							onclick={toggleScore}
							aria-label={audioPaused ? 'Play the music bed' : 'Pause the music bed'}
							class="grid size-14 flex-none place-items-center rounded-full bg-accent text-brand-deep transition-transform hover:scale-105 motion-reduce:transition-none"
						>
							{#if audioPaused}
								<svg
									viewBox="0 0 24 24"
									class="ml-0.5 size-6"
									fill="currentColor"
									aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg
								>
							{:else}
								<svg viewBox="0 0 24 24" class="size-6" fill="currentColor" aria-hidden="true"
									><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg
								>
							{/if}
						</button>
						<div class="min-w-0 flex-1">
							<p class="text-lg leading-tight font-bold text-[#f7f4ec]">A music bed</p>
							<p class="mt-0.5 text-[14px] text-[#9fb5ac]">
								Bright pop, 120 BPM in D major. Made with the sound tool for a launch reel.
							</p>
						</div>
						<span class="font-mono text-[13px] text-[#9fb5ac]"
							>{clock(audioTime)} / {clock(SCORE_SECONDS)}</span
						>
					</div>
					<div class="mt-6 flex h-16 items-center gap-[2px]" aria-hidden="true">
						{#each scorePeaks as p, i (i)}
							<span
								class="flex-1 rounded-full transition-colors duration-100 {i / scorePeaks.length <
								progress
									? 'bg-accent'
									: 'bg-white/25'}"
								style="height: {Math.max(6, p * 100)}%"
							></span>
						{/each}
					</div>
					<audio
						bind:this={audio}
						bind:paused={audioPaused}
						onended={() => (audioTime = 0)}
						preload="none"
						src={mediaUrl('desktop/studio-score.mp4')}
					></audio>
					<p class="mt-5 text-[13.5px] leading-relaxed text-[#b9c9c2]">
						This track was played on synthesizers from code: no AI-generated audio, and nothing to
						license.
					</p>
				</div>

				<!-- What to ask for -->
				<dl class="grid gap-5 sm:grid-cols-3">
					{#each studioMakes as m (m.group)}
						<div class="border-t-2 border-brand/80 pt-4">
							<dt class="text-lg font-bold text-brand">{m.group}</dt>
							<dd class="mt-1.5 text-[15px] leading-relaxed text-neutral-700">{m.items}.</dd>
						</div>
					{/each}
				</dl>
				<p class="text-[14px] leading-relaxed text-neutral-600">
					Layouts land in Photoshop or GIMP as layers you can edit. Video and sound render on your
					computer. All three are part of Pro in Editmamei Desktop.
				</p>
			</div>
		</div>
	</div>
</section>
