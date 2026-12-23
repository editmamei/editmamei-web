<script lang="ts">
	// The edit as a short 9:16 video, drawn by the share kit (the same drawing Connect uses for the
	// maker's downloads). It only plays here: downloads are for the maker, on Connect.
	import { onMount } from 'svelte';
	import { loadFonts, loadPictures, play, timeline } from '#lib/gallery/share-kit.js';
	import type { GalleryShare } from '#lib/gallery/feed.js';

	let { share }: { share: GalleryShare } = $props();
	let canvas: HTMLCanvasElement | undefined = $state();
	let failed = $state(false);
	// Playing starts by itself unless reduced motion is asked for; a click on the picture or the button turns it over.
	let playing = $state(false);

	onMount(() => {
		let stop: (() => void) | undefined;
		let gone = false;
		(async () => {
			try {
				const beats = timeline(share);
				await loadFonts(beats);
				const pictures = await loadPictures([share.before, share.after, ...share.frames]);
				if (gone || !canvas) return;
				stop = play(canvas, beats, pictures);
				playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
			} catch {
				failed = true;
			}
		})();
		return () => {
			gone = true;
			stop?.();
		};
	});
</script>

<figure class="m-0">
	<!-- A click on the picture does the same as the button, which is the way in for a keyboard. -->
	<!-- svelte-ignore a11y_no_interactive_element_to_noninteractive_role -->
	<canvas
		bind:this={canvas}
		role="img"
		onclick={() => (playing = !playing)}
		width="540"
		height="960"
		class="block aspect-[9/16] w-full max-w-[270px] rounded-2xl bg-brand-deep"
		aria-label={`${share.title}: the edit as a short video`}
	></canvas>
	<figcaption class="mt-2 text-fine text-brand/85">
		{failed ? 'The video could not be loaded.' : 'The edit as a short video.'}
		{#if !failed}
			<button
				type="button"
				class="ml-2 min-h-11 cursor-pointer font-semibold text-brand underline underline-offset-4"
				onclick={() => canvas?.click()}>{playing ? 'Pause' : 'Play'}</button
			>
		{/if}
	</figcaption>
</figure>
