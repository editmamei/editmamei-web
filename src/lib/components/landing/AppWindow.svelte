<script lang="ts">
	import { onMount } from 'svelte';
	import { inView } from '#lib/actions/reveal.ts';

	// A drawing of Editmamei Desktop's chat (sidebar, chat, Pro badges as the app
	// shows them), replaying the sunset session from the home page hero: the
	// request, the layers Photoshop made, the result. It is labeled as an
	// illustration wherever it is used; the layers and the photo are real.
	let { caption = true }: { caption?: boolean } = $props();

	const request = 'This sunset came out way too dark. Bring the lake back and make the sky glow.';
	const steps = [
		'Develop in Camera Raw',
		'Sky color, masked to the sky',
		'Sun glow',
		'Light rays',
		'Sun reflection on the lake',
		'Dusk grade',
		'Vignette',
		'Detail'
	];
	const nav = [
		{ label: 'Home' },
		{ label: 'Chat', active: true },
		{ label: 'Mindsets', pro: true },
		{ label: 'Editmamei Connect' }
	];

	// Timeline in seconds: the request, one step at a time, the reply, a pause.
	const SENT = 1.2;
	const FIRST = 2;
	const STEP = 0.55;
	const REPLY = FIRST + STEP * steps.length + 0.4;
	const LOOP = REPLY + 4.5;

	let t = $state(REPLY + 1);
	let visible = $state(false);

	const shown = $derived(Math.max(0, Math.min(steps.length, Math.floor((t - FIRST) / STEP) + 1)));

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		t = 0;
		let raf = 0;
		let last = performance.now();
		const tick = (now: number) => {
			const dt = Math.min(0.1, (now - last) / 1000);
			last = now;
			if (visible) t = (t + dt) % LOOP;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});
</script>

<figure class="m-0" use:inView={(v) => (visible = v)}>
	<div
		class="overflow-hidden rounded-[18px] bg-[#faf8f3] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] ring-1 ring-black/20"
		aria-hidden="true"
	>
		<!-- Title bar -->
		<div class="flex h-8 items-center gap-1.5 bg-[#0f2922] px-3">
			<span class="size-2.5 rounded-full bg-white/20"></span>
			<span class="size-2.5 rounded-full bg-white/20"></span>
			<span class="size-2.5 rounded-full bg-white/20"></span>
			<span class="ml-3 text-[11px] text-white/50">Editmamei Desktop</span>
		</div>
		<div
			class="grid h-[25rem] grid-cols-[9.5rem_minmax(0,1fr)] sm:h-[27rem] sm:grid-cols-[11rem_minmax(0,1fr)]"
		>
			<!-- Sidebar -->
			<div class="flex flex-col bg-brand px-2.5 py-4 text-[13px] text-white/85">
				<div class="px-2">
					<div class="text-[15px] leading-tight font-bold text-accent">Editmamei</div>
					<div class="text-[11px] text-white/55">Desktop</div>
				</div>
				<ul class="mt-5 grid gap-1">
					{#each nav as item (item.label)}
						<li
							class="flex items-center justify-between rounded-lg px-2 py-1.5 {item.active
								? 'bg-brand-light text-accent'
								: ''}"
						>
							<span class="truncate">{item.label}</span>
							{#if item.pro}<span
									class="rounded-full bg-accent px-1.5 text-[9px] font-bold text-brand-deep"
									>PRO</span
								>{/if}
						</li>
					{/each}
				</ul>
				<div class="mt-auto grid gap-1">
					<div class="px-2 py-1.5">Settings</div>
					<div class="rounded-lg bg-black/25 px-2 py-1.5 font-semibold">
						<span class="text-white">Pro</span>
					</div>
				</div>
			</div>

			<!-- Chat -->
			<div class="flex min-w-0 flex-col">
				<div
					class="flex items-center justify-between gap-2 border-b border-[#e8e3d4] px-3 py-2.5 sm:px-4"
				>
					<span class="text-[15px] font-bold text-brand">Chat</span>
					<span
						class="truncate rounded-md border border-[#e8e3d4] bg-white px-2 py-1 text-[11px] text-neutral-600"
						>Your AI model ▾</span
					>
				</div>
				<div class="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden px-3 py-3 sm:px-4">
					<div
						class="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-brand px-3 py-2 text-[12.5px] leading-snug text-white transition-opacity duration-300 sm:text-[13px]"
						style="opacity: {t >= SENT ? 1 : 0}"
					>
						{request}
					</div>
					<div class="grid gap-1 text-[11.5px] text-neutral-600 sm:text-[12px]">
						{#each steps as s, i (s)}
							<div
								class="flex items-center gap-1.5 transition-all duration-300 {i < shown
									? 'opacity-100'
									: 'translate-y-1 opacity-0'}"
							>
								<span
									class="grid size-3.5 flex-none place-items-center rounded-full bg-sage text-[8px] text-brand"
									>✓</span
								>
								<span class="truncate">Photoshop · {s}</span>
							</div>
						{/each}
					</div>
					<div
						class="flex items-end gap-2.5 transition-all duration-500 {t >= REPLY
							? 'opacity-100'
							: 'translate-y-2 opacity-0'}"
					>
						<img
							src="/landing/sunset/sm-8.webp"
							alt=""
							width="160"
							height="107"
							loading="lazy"
							class="w-[7.5rem] flex-none rounded-lg sm:w-[9rem]"
						/>
						<div
							class="rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[12.5px] leading-snug text-neutral-800 ring-1 ring-[#e8e3d4] sm:text-[13px]"
						>
							Done. The lake is back and the sky glows. Eight layers in Photoshop, each one you can
							change.
						</div>
					</div>
				</div>
				<div class="border-t border-[#e8e3d4] px-3 py-2.5 sm:px-4">
					<div
						class="rounded-xl border border-[#e8e3d4] bg-white px-3 py-2 text-[12px] text-neutral-400"
					>
						Ask for an edit, or ask what is open…
					</div>
				</div>
			</div>
		</div>
	</div>
	{#if caption}
		<figcaption class="mt-3 text-[12px] text-[#8fa59c]">
			An illustration of the app. The request, the layers and the photo come from a real Photoshop
			session.
		</figcaption>
	{/if}
</figure>
