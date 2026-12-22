<script lang="ts">
	import { onMount } from 'svelte';
	import { track } from '#lib/analytics/clarity.ts';
	import { inView } from '#lib/actions/reveal.ts';
	import { CHAT_URL } from '#lib/links.ts';
	import { column, outline, solid, textLink } from '#lib/ui.ts';

	let { startHref }: { startHref: string } = $props();

	// A real Connect session (2026-10-15): the owner's own request, verbatim,
	// and the session's steps in order with the photo as of each one (its share
	// page's frames). The phone is drawn, not a copy of any app.
	const request =
		'Edit the uploaded photo with a selective color method, making the flowers pop on the lava field.';
	const steps = [
		{ label: 'Framed to 4:5', frame: 0 },
		{ label: 'Mono yellows', frame: 1 },
		{ label: 'Mono greens', frame: 2 },
		{ label: 'Mono cyans', frame: 3 },
		{ label: 'Mono blues', frame: 4 },
		{ label: 'Mono magentas', frame: 5 },
		{ label: 'Lehua red, boosted', frame: 6 },
		{ label: 'Mono punch', frame: 7 },
		{ label: 'Selected the sky with AI', frame: 7 },
		{ label: 'Darkened the sky, like a film filter', frame: 8 }
	];
	const frames = Array.from({ length: 10 }, (_, i) => `/connect/lehua/${i}-424.webp`);
	const LAST = steps.length + 2; // 0 request, 1 thinking, 2.. steps, then done
	const HOLD = 4;

	// Plays twice, then rests on the finished photo; the button pauses or
	// replays it (WCAG 2.2.2: moving content can be paused).
	const CYCLES = 2;
	let phase = $state(LAST);
	let playing = $state(false);
	let cycles = 0;
	let userPaused = false;
	let timer = 0;

	const step = $derived(phase >= 2 && phase < 2 + steps.length ? steps[phase - 2] : null);
	const frame = $derived(phase >= LAST ? 9 : step ? step.frame : 0);
	const done = $derived(phase >= LAST);

	// Warm the session's frames only after the page has loaded, so they don't
	// compete with the first paint on a slow connection.
	onMount(() => {
		let warm = 0;
		const preload = () => {
			warm = window.setTimeout(() => {
				for (const f of frames) new Image().src = f;
			}, 300);
		};
		if (document.readyState === 'complete') preload();
		else window.addEventListener('load', preload, { once: true });
		return () => {
			clearInterval(timer);
			clearTimeout(warm);
			window.removeEventListener('load', preload);
		};
	});

	function play(from: number) {
		clearInterval(timer);
		playing = true;
		phase = from;
		timer = window.setInterval(() => {
			if (phase < LAST + HOLD) {
				phase += 1;
				return;
			}
			cycles += 1;
			if (cycles >= CYCLES) {
				stop();
				phase = LAST;
			} else {
				phase = 0;
			}
		}, 950);
	}
	function stop() {
		playing = false;
		clearInterval(timer);
	}

	function setVisible(v: boolean) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || userPaused) return;
		if (v && !playing && cycles < CYCLES) play(phase >= LAST ? 2 : phase);
		else if (!v && playing) stop();
	}

	function toggle() {
		if (playing) {
			userPaused = true;
			stop();
		} else {
			userPaused = false;
			cycles = 0;
			play(phase >= LAST ? 0 : phase);
		}
	}
</script>

<section class="bg-paper text-brand" aria-labelledby="connect-title">
	<div
		class="{column} grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[minmax(0,13fr)_minmax(0,9fr)] lg:gap-16"
	>
		<div>
			<p class="text-copy font-bold text-brand/75">Editmamei Connect</p>
			<h1 id="connect-title" class="mt-3 text-display font-[780] text-balance md:mt-4">
				<span class="inline-block">Send a photo.</span>
				<span class="inline-block">Get it back edited.</span>
			</h1>
			<p class="mt-5 max-w-[34rem] text-lead text-brand/85 md:mt-7">
				Add Connect to the AI app you already use, once. Then send a photo from your phone and say
				what you need. It’s edited on our server, in layers. Nothing to install.
			</p>
			<p class="mt-4 max-w-[34rem] text-copy text-brand/85">
				Ask an AI app to edit a photo and it usually paints a new one. Connect edits the photo you
				sent. <a href="/desktop#compare" data-track="connect-hero-compare" class={textLink}
					>See the same photo both ways</a
				>.
			</p>
			<div class="mt-7 flex flex-wrap gap-3 md:mt-9">
				<a href={startHref} data-tracked onclick={() => track('connect-start-hero')} class={solid}
					>Start free</a
				>
				<a href="#how" data-tracked onclick={() => track('connect-how-hero')} class={outline}
					>See how it works</a
				>
			</div>
			<p class="mt-5 max-w-[34rem] text-copy text-brand/75">
				150 free credits to start, and up to 50 more each month on your sign-up date. Works in
				Claude, ChatGPT and other AI apps that add connectors{#if CHAT_URL}. No AI app?
					<a href={CHAT_URL} data-track="connect-hero-chat" class={textLink}
						>Edit in your browser with Editmamei Chat</a
					>.{:else}.{/if}
			</p>
		</div>

		<figure class="m-0" use:inView={setVisible}>
			<div class="mx-auto w-[300px] max-w-full" aria-hidden="true">
				<div
					class="rounded-[46px] bg-[#17191a] p-2.5 shadow-[0_40px_80px_-40px_rgba(20,55,49,0.7)]"
				>
					<div
						class="flex h-[600px] flex-col overflow-hidden rounded-[37px] bg-[#faf8f3] text-brand"
					>
						<div class="flex h-7 items-center justify-center">
							<span class="h-[18px] w-[80px] rounded-[10px] bg-[#17191a]"></span>
						</div>
						<div
							class="flex items-center gap-1.5 border-b border-[#efeadf] px-4 pt-1 pb-2 text-[11px] text-neutral-600"
						>
							<span class="size-[7px] rounded-full bg-spark"></span>Your AI app · Connect
						</div>
						<div class="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden p-3 text-[11.5px]">
							<div
								class="flex max-w-[86%] items-start gap-2 self-end rounded-2xl rounded-br-sm border border-prompt-border bg-cream p-2 leading-snug"
							>
								<img
									src={frames[0]}
									alt=""
									class="h-[52px] w-[42px] flex-none rounded-md object-cover"
								/>
								<span>{request}</span>
							</div>
							{#if phase === 1}
								<div class="flex gap-1 self-start rounded-xl bg-white px-3 py-2.5 shadow-sm">
									<span class="size-1.5 animate-bounce rounded-full bg-neutral-400"></span>
									<span
										class="size-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:120ms]"
									></span>
									<span
										class="size-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:240ms]"
									></span>
								</div>
							{/if}
							{#if phase >= 2}
								<div class="flex flex-col gap-2 self-start">
									<div class="relative w-[212px] overflow-hidden rounded-xl shadow-sm">
										{#key frame}
											<img
												src={frames[frame]}
												alt=""
												class="lehua-in block aspect-[4/5] w-full object-cover"
											/>
										{/key}
									</div>
									<div
										class="flex min-h-7 items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[11px] font-semibold {done
											? 'bg-sage text-brand'
											: 'bg-white text-neutral-700 shadow-sm'}"
									>
										{#if done}
											Download link ready · lasts 24 hours
										{:else if step}
											<span class="size-1.5 rounded-full bg-[#ff8a5c]"></span>{step.label}
										{/if}
									</div>
								</div>
							{/if}
						</div>
						<div
							class="m-3 mt-0 rounded-full border border-[#e3ddcf] bg-white px-3 py-2 text-[11px] text-neutral-500"
						>
							Reply
						</div>
					</div>
				</div>
			</div>
			<div class="mt-4 flex justify-center">
				<button
					type="button"
					onclick={toggle}
					class="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-copy font-semibold text-brand hover:bg-sage"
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
						>Pause the session
					{:else}
						<svg aria-hidden="true" class="size-4" viewBox="0 0 24 24" fill="currentColor"
							><path d="M7 5l12 7-12 7z" /></svg
						>Play the session
					{/if}
				</button>
			</div>
			<figcaption
				class="mx-auto mt-2 max-w-[24rem] text-center text-fine text-balance text-brand/75"
			>
				<span class="sr-only"
					>The request: edit the photo with a selective color method, making the flowers pop on the
					lava field. Ten steps later, a download link is ready.</span
				>
				A real Connect session, with the request as it was sent and every step it took.
			</figcaption>
		</figure>
	</div>
</section>

<style>
	.lehua-in {
		animation: lehua-in 500ms ease-out both;
	}
	@keyframes lehua-in {
		from {
			opacity: 0.2;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.lehua-in {
			animation: none;
		}
	}
</style>
