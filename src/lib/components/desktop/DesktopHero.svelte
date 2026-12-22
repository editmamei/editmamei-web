<script lang="ts">
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import { onMount } from 'svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { inView } from '#lib/actions/reveal.ts';
	import { mediaUrl } from '#lib/media.ts';
	import { column, outline, solid } from '#lib/ui.ts';

	// The loop is the ch3 take of "Prompting Photoshop": one real Claude Desktop
	// session replacing a sky in Photoshop, sped up. Frames where Photoshop showed
	// a zoomed-in check or a mask are left out, so the montage doesn't flicker.
	let video = $state<HTMLVideoElement>();
	let playing = $state(false);
	let reduced = $state(false);
	let userPaused = $state(false);

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	function setVisible(v: boolean) {
		if (!video || reduced || userPaused) return;
		if (v) video.play().catch(() => {});
		else video.pause();
	}

	function toggle() {
		if (!video) return;
		if (video.paused) {
			userPaused = false;
			video.play().catch(() => {});
		} else {
			userPaused = true;
			video.pause();
		}
	}
</script>

<section class="bg-paper text-brand" aria-labelledby="desktop-title">
	<div class="{column} pt-10 pb-12 md:pt-16 md:pb-16">
		<div class="flex flex-col items-center text-center">
			<p class="text-copy font-bold text-brand/75">Editmamei Engine</p>
			<h1
				id="desktop-title"
				class="mt-3 max-w-[62rem] text-display font-[780] text-balance md:mt-4"
			>
				Photoshop, GIMP and PhotoCraft, inside the AI app you already use.
			</h1>
			<p class="mt-5 max-w-[44rem] text-lead text-balance text-brand/85 md:mt-7">
				Add one set of tools to Claude Code, Cursor, Claude Desktop and other MCP apps. Your AI
				edits on your computer, in layers and masks you can keep working on, and checks the result
				before it hands it back.
			</p>
			<div class="mt-7 flex flex-wrap justify-center gap-3 md:mt-9">
				<a href="#install" data-tracked onclick={() => track('desktop-install-hero')} class={solid}
					><InstallLabel /></a
				>
				<a href="#how" data-tracked onclick={() => track('desktop-how-hero')} class={outline}
					>See how it works</a
				>
			</div>
			<p class="mt-5 max-w-[46rem] text-copy text-balance text-brand/75">
				Photoshop 2026 or later, GIMP 3.2 or PhotoCraft, on Windows and Mac. On Linux, GIMP or
				PhotoCraft.
			</p>
		</div>

		<figure class="relative m-0 mt-12 md:mt-16" use:inView={setVisible}>
			<div class="bg-[#17191a] p-2 shadow-[0_24px_48px_-32px_rgba(15,41,34,0.45)] md:p-2.5">
				<div class="relative aspect-[1280/718] overflow-hidden rounded-[14px] bg-black">
					<video
						bind:this={video}
						class="absolute inset-0 h-full w-full object-cover"
						poster="/desktop/hero-poster-720.webp"
						muted
						loop
						playsinline
						preload="metadata"
						aria-label="A real session: the AI app on the left, Photoshop on the right, replacing the sky over a waterfall"
						onplay={() => (playing = true)}
						onpause={() => (playing = false)}
					>
						<source
							src={mediaUrl('desktop/desktop-hero-960.mp4')}
							type="video/mp4"
							media="(max-width: 767px)"
						/>
						<source src={mediaUrl('desktop/desktop-hero-1280.mp4')} type="video/mp4" />
					</video>
					<button
						type="button"
						onclick={toggle}
						class="lp-glass absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 text-fine font-semibold text-white"
						aria-label={playing ? 'Pause the session' : 'Play the session'}
					>
						{#if playing}
							<svg aria-hidden="true" class="size-4" viewBox="0 0 24 24" fill="currentColor"
								><rect x="6" y="5" width="4" height="14" rx="1" /><rect
									x="14"
									y="5"
									width="4"
									height="14"
									rx="1"
								/></svg
							>Pause
						{:else}
							<svg aria-hidden="true" class="size-4" viewBox="0 0 24 24" fill="currentColor"
								><path d="M7 5l12 7-12 7z" /></svg
							>Play
						{/if}
					</button>
				</div>
			</div>
			<figcaption class="mt-6 text-center text-fine text-balance text-brand/75">
				A real session in Claude Desktop and Photoshop: about 8 minutes of work, sped up. Frames
				where Photoshop zoomed in to check the horizon are left out.
			</figcaption>
		</figure>
	</div>
</section>
