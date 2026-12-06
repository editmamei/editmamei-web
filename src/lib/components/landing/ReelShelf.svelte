<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import { mediaUrl, type MediaPath } from '#lib/media.ts';

	// Our own Desktop launch reels, each made with the tools it shows: the
	// layouts, the motion and the music. Tap one to play it with sound; only one
	// plays at a time.
	let { headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' } = $props();

	type Reel = {
		id: string;
		title: string;
		line: string;
		shows: string[];
		credits: string;
		video: MediaPath;
		seconds: number;
	};

	const reels: Reel[] = [
		{
			id: 'every-frame',
			title: 'This video made itself',
			line: 'The app’s chat, real Photoshop edits, a layout, the music track and the video, each made with the tool it shows.',
			shows: ['Photos', 'Layouts', 'Video', 'Music'],
			credits: 'Photos: Tim Oun, Angel Ceballos on Unsplash.',
			video: 'desktop/reel-every-frame-720.mp4',
			seconds: 32
		},
		{
			id: 'every-ad',
			title: 'One photo. Every ad.',
			line: 'One edit becomes a billboard, a bus shelter, a story and a feed post, then a cinema spot with its own score.',
			shows: ['Photos', 'Layouts', 'Video', 'Music'],
			credits:
				'Lungomare is a made-up brand. Photos: Margo Evardson, Patrick Robert Doyle, John Maldonado, Declan Sun on Unsplash.',
			video: 'desktop/reel-every-ad-720.mp4',
			seconds: 32
		},
		{
			id: 'stop-learning',
			title: 'Stop learning Photoshop.',
			line: 'Three photos, one sentence each: warmer, gritty black and white, autumn. Every before and after held long enough to see.',
			shows: ['Photos', 'Video', 'Music'],
			credits: 'Photos: JOGphotos, Felix MacLeod, Jakub Tomasik on Unsplash.',
			video: 'desktop/reel-stop-learning-720.mp4',
			seconds: 44
		}
	];

	const els: Record<string, HTMLVideoElement> = {};
	let playing = $state<string | null>(null);
	let progress = $state<Record<string, number>>({});

	function toggle(id: string) {
		const el = els[id];
		if (!el) return;
		if (playing === id && !el.paused) {
			el.pause();
			return;
		}
		for (const [other, v] of Object.entries(els)) if (other !== id) v.pause();
		track(`reel-play-${id}`);
		el.muted = false;
		el.play().catch(() => {});
	}
</script>

<section
	id="reels"
	class="relative isolate overflow-hidden bg-[#070d0b] px-4 py-24 text-paper md:py-32"
	aria-labelledby="reels-title"
>
	<div
		class="pointer-events-none absolute inset-0 -z-10"
		style="background: radial-gradient(55% 40% at 50% 0%, rgba(206,255,140,0.10), transparent 70%);"
		aria-hidden="true"
	></div>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:items-end lg:gap-16">
			<div>
				<p class="lp-eyebrow text-accent">Made with Editmamei</p>
				<svelte:element
					this={headingLevel}
					id="reels-title"
					class="lp-h2 lp-rise mt-4 text-[#f7f4ec]"
					use:reveal
				>
					<span><span>Every frame.</span></span>
					<span><span class="text-accent">Every note.</span></span>
				</svelte:element>
			</div>
			<p class="text-lg leading-relaxed text-[#c9d8d1] md:text-xl">
				We made our own launch reels with the tools on this page. The photos were edited in
				Photoshop; the layouts, the motion and the music came out of Editmamei’s video and sound
				tools. No video or music model was involved. Sound on.
			</p>
		</div>

		<div
			class="-mx-4 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
		>
			{#each reels as r (r.id)}
				{@const on = playing === r.id}
				<figure class="m-0 w-[72vw] max-w-[22rem] flex-none snap-center md:w-auto md:max-w-none">
					<div
						class="relative overflow-hidden rounded-[22px] bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] ring-1 transition-shadow {on
							? 'ring-accent/70'
							: 'ring-white/10'}"
					>
						<video
							bind:this={els[r.id]}
							onplay={() => (playing = r.id)}
							onpause={() => {
								if (playing === r.id) playing = null;
							}}
							onended={() => {
								if (els[r.id]) els[r.id].currentTime = 0;
								progress[r.id] = 0;
							}}
							ontimeupdate={(e) =>
								(progress[r.id] =
									e.currentTarget.currentTime / (e.currentTarget.duration || r.seconds))}
							playsinline
							preload="none"
							poster="/landing/studio/reel-{r.id}-poster.webp"
							width="720"
							height="1280"
							class="block aspect-[9/16] w-full"
							aria-label="{r.title} A launch reel, {r.seconds} seconds, with music."
						>
							<source src={mediaUrl(r.video)} type="video/mp4" />
						</video>
						<button
							type="button"
							data-tracked
							onclick={() => toggle(r.id)}
							aria-label={on ? `Pause ${r.title}` : `Play ${r.title} with sound`}
							class="absolute inset-0 grid place-items-center transition-opacity {on
								? 'opacity-0 hover:opacity-100 focus-visible:opacity-100'
								: 'opacity-100'}"
						>
							<span
								class="grid size-16 place-items-center rounded-full bg-accent text-brand-deep shadow-[0_10px_40px_-8px_rgba(206,255,140,0.6)]"
							>
								{#if on}
									<svg viewBox="0 0 24 24" class="size-7" fill="currentColor" aria-hidden="true"
										><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg
									>
								{:else}
									<svg
										viewBox="0 0 24 24"
										class="ml-1 size-7"
										fill="currentColor"
										aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg
									>
								{/if}
							</span>
						</button>
						<div class="absolute inset-x-0 bottom-0 h-1 bg-white/10" aria-hidden="true">
							<div class="h-full bg-accent" style="width: {(progress[r.id] ?? 0) * 100}%"></div>
						</div>
					</div>
					<figcaption class="mt-4">
						<p class="text-lg leading-tight font-bold text-[#f7f4ec]">{r.title}</p>
						<p class="mt-1.5 text-[14.5px] leading-relaxed text-[#b9c9c2]">{r.line}</p>
						<ul class="mt-3 flex flex-wrap gap-1.5" aria-label="What it shows">
							{#each r.shows as s (s)}
								<li
									class="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[12px] text-[#dfe8e3] ring-1 ring-white/10"
								>
									{s}
								</li>
							{/each}
						</ul>
						<p class="mt-3 text-[12px] leading-snug text-[#7f958c]">{r.credits}</p>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
