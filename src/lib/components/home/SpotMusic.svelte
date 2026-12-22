<script lang="ts">
	import { track } from '#lib/analytics/clarity.ts';
	import { SPOT_SECONDS, spotLoudness } from '#lib/content/studio.ts';
	import { mediaUrl } from '#lib/media.ts';

	// The video ad's music, to listen to on its own. The bars are how loud it is as it goes, and fill as it plays.
	let audio = $state<HTMLAudioElement>();
	let playing = $state(false);
	let at = $state(0);

	const clock = (seconds: number) => `0:0${Math.floor(seconds)}`;

	// timeupdate comes about four times a second, too coarse for eight seconds of music.
	$effect(() => {
		if (!playing) return;
		let frame = requestAnimationFrame(function follow() {
			at = audio?.currentTime ?? 0;
			frame = requestAnimationFrame(follow);
		});
		return () => cancelAnimationFrame(frame);
	});

	function toggle() {
		if (!audio) return;
		if (audio.paused) audio.play().catch(() => (playing = false));
		else audio.pause();
	}
</script>

<audio
	bind:this={audio}
	src={mediaUrl('desktop/studio-spot-music.m4a')}
	preload="none"
	onplay={() => {
		playing = true;
		track('home-music-played');
	}}
	onpause={() => (playing = false)}
	onended={() => {
		playing = false;
		at = 0;
	}}
></audio>
<button
	type="button"
	data-tracked
	onclick={toggle}
	aria-label={playing ? 'Pause the ad’s music' : 'Play the ad’s music'}
	class="group absolute inset-0 flex w-full cursor-pointer items-center gap-4 px-5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent md:px-6"
>
	<span
		class="grid size-14 flex-none place-items-center rounded-full bg-accent text-brand-deep transition-colors group-hover:bg-white"
		aria-hidden="true"
	>
		<svg class="size-6" viewBox="0 0 24 24" fill="currentColor">
			{#if playing}
				<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
			{:else}
				<path d="M8 5v14l11.5-7z" />
			{/if}
		</svg>
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-2" aria-hidden="true">
		<span class="flex h-20 items-center gap-0.5">
			{#each spotLoudness as height, i (i)}
				<span
					class="min-w-0 flex-1 rounded-full {at > 0 && i / spotLoudness.length <= at / SPOT_SECONDS
						? 'bg-accent'
						: 'bg-white/35'}"
					style="height: {height}%"
				></span>
			{/each}
		</span>
		<span class="text-left text-fine text-paper/80 tabular-nums"
			>{clock(at)} / {clock(SPOT_SECONDS)}</span
		>
	</span>
</button>
