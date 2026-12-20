<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { track } from '#lib/analytics/clarity.ts';
	import { CONNECT_URL, GITHUB_REPO_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
	import { homeNav, primaryNav, productNavs, type ProductNav } from '#lib/content/surfaces.ts';
	import ProductIcon from '#lib/components/ProductIcon.svelte';

	// Desktop: one disclosure per product (button + panel), opened by click or
	// Enter/Space, closed by Escape, an outside click, focus leaving it, or
	// following a link. Only one is open at a time.
	let open = $state<ProductNav['id'] | null>(null);
	const wraps: Record<string, HTMLElement | undefined> = $state({});
	const buttons: Record<string, HTMLButtonElement | undefined> = $state({});

	// Mobile menu: a full-width sheet under the bar.
	let menuOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();
	let sheetEl = $state<HTMLElement>();
	let firstSheetLink = $state<HTMLAnchorElement>();

	function toggle(id: ProductNav['id']) {
		open = open === id ? null : id;
		if (open) track(`nav-${id}-opened`);
	}
	// On a phone or tablet Connect comes first: Desktop can't be installed there.
	// Read when the menu opens, the only time it is drawn.
	let sheetNavs = $state(productNavs);
	function toggleMenu() {
		menuOpen = !menuOpen;
		if (menuOpen && window.matchMedia('(hover: none) and (pointer: coarse)').matches)
			sheetNavs = [...productNavs].sort(
				(a, b) => Number(b.id === 'connect') - Number(a.id === 'connect')
			);
		// Move focus into the sheet so keyboard users land on the first item.
		if (menuOpen) queueMicrotask(() => firstSheetLink?.focus());
	}
	function closeAll() {
		open = null;
		menuOpen = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key !== 'Escape') return;
		if (open) {
			buttons[open]?.focus();
			open = null;
		}
		if (menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}
	// Closes a panel when keyboard focus moves outside it. A null relatedTarget
	// (a click that focuses nothing, as Safari does for links) is left to the
	// outside-click handler, so a click inside still lands.
	function onFocusout(e: FocusEvent, id: string) {
		const next = e.relatedTarget as Node | null;
		if (open === id && next && !wraps[id]?.contains(next)) open = null;
	}
	function onPointerdown(e: PointerEvent) {
		const target = e.target as Node;
		if (open && !wraps[open]?.contains(target)) open = null;
		if (
			menuOpen &&
			sheetEl &&
			!sheetEl.contains(target) &&
			menuButton &&
			!menuButton.contains(target)
		)
			menuOpen = false;
	}

	afterNavigate(closeAll);

	const isCurrent = (href: string) => page.url.pathname === href;

	// The home page opens with the name and one button, so its bar stays out of the
	// way: the logo and a few plain links, on the page's own background. Phones get
	// the same menu as every other page.
	const home = $derived(page.url.pathname === '/');

	// The bar's button follows the section you're in: inside Connect or Engine it
	// starts that product; everywhere else it installs Desktop, the front door. The
	// home page and the install page carry that button themselves. On a phone or
	// tablet it is Try Connect everywhere, except on the pages that open with it.
	const showCta = $derived(!home && page.url.pathname !== '/desktop/download');
	const showTryConnect = $derived(!home && page.url.pathname !== TRY_CONNECT_HREF);
	const cta = $derived(
		page.url.pathname.startsWith('/connect')
			? { label: 'Start free', href: CONNECT_URL, id: 'connect' }
			: page.url.pathname.startsWith('/engine')
				? { label: 'Install', href: '/engine#install', id: 'engine' }
				: { label: 'Install', href: '/desktop/download', id: 'desktop' }
	);
	const inSection = (p: ProductNav) =>
		page.url.pathname === p.overview.href || page.url.pathname.startsWith(`${p.overview.href}/`);

	const topLinkClass =
		'rounded-md px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950';
	const sheetRowClass = 'flex min-h-16 items-center gap-3.5 rounded-xl px-2 py-3 hover:bg-paper';
	const sheetButtonClass =
		'flex min-h-12 items-center justify-center rounded-xl bg-paper text-[15px] font-semibold text-brand hover:bg-cream';
</script>

<svelte:window onkeydown={onKeydown} onpointerdown={onPointerdown} />

{#snippet sheetHead(p: ProductNav)}
	<span
		class="grid size-10 flex-none place-items-center rounded-[10px] {p.id === 'desktop'
			? 'bg-accent text-brand-deep'
			: p.id === 'connect'
				? 'bg-brand text-accent'
				: 'bg-cream text-brand ring-1 ring-brand/15'}"
		aria-hidden="true"
	>
		<ProductIcon id={p.id} class="size-5" />
	</span>
	<span class="flex min-w-0 flex-1 flex-col">
		<span class="text-[18px] leading-tight font-bold text-brand">{p.menu}</span>
		<span class="mt-0.5 text-[14px] leading-snug text-neutral-600">{p.tagline}</span>
	</span>
	<svg class="size-[18px] flex-none text-brand" viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path
			d="M9 6 L15 12 L9 18"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
{/snippet}

{#snippet arrow()}
	<span aria-hidden="true" class="text-neutral-400">↗</span><span class="sr-only"
		>(opens connect.editmamei.com)</span
	>
{/snippet}

<header
	class={home
		? `absolute inset-x-0 top-0 z-30 ${menuOpen ? 'bg-white' : ''}`
		: 'sticky top-0 z-30 border-b border-neutral-200/80 bg-white/85 backdrop-blur'}
>
	<div
		class="mx-auto flex items-center justify-between gap-4 px-4 py-3 {home
			? 'max-w-[83rem] md:px-10 md:py-5'
			: 'max-w-6xl'}"
	>
		<a
			href="/"
			class="flex items-center gap-2.5 font-bold tracking-tight text-neutral-900"
			aria-label="Editmamei Design Studio home"
		>
			<img
				src="/icons/icon-64.png"
				alt=""
				width="40"
				height="40"
				class="shrink-0 {home ? 'size-10' : 'size-8'}"
			/>
			{#if !home}
				<span class="flex flex-col leading-none">
					<span class="text-lg leading-tight">Editmamei</span>
					<span
						class="mt-0.5 text-[10.5px] font-semibold tracking-[0.16em] text-terracotta-ink uppercase"
						>Design Studio</span
					>
				</span>
			{/if}
		</a>

		<div class="flex items-center gap-2">
			{#if home}
				<nav class="hidden items-center gap-8 md:flex" aria-label="Primary">
					{#each homeNav as link (link.href)}
						<a
							href={link.href}
							class="inline-flex min-h-11 items-center text-[17px] font-medium text-brand underline-offset-4 hover:underline"
							>{link.label}</a
						>
					{/each}
				</nav>
			{:else}
				<nav class="relative hidden items-center gap-1 lg:flex" aria-label="Primary">
					{#each productNavs as p (p.id)}
						<div bind:this={wraps[p.id]} onfocusout={(e) => onFocusout(e, p.id)} class="relative">
							<button
								bind:this={buttons[p.id]}
								type="button"
								class="{topLinkClass} inline-flex items-center gap-1 {inSection(p)
									? 'text-neutral-950'
									: ''}"
								aria-expanded={open === p.id}
								aria-controls="nav-{p.id}-panel"
								data-tracked
								onclick={() => toggle(p.id)}
							>
								{p.menu}
								<svg
									class="size-3.5 transition-transform motion-reduce:transition-none"
									class:rotate-180={open === p.id}
									viewBox="0 0 24 24"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M6 9 L12 15 L18 9"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							</button>

							<div
								id="nav-{p.id}-panel"
								class="absolute top-full left-0 z-40 mt-2 w-[19rem] rounded-xl border border-neutral-200 bg-white p-2 shadow-lg"
								hidden={open !== p.id}
							>
								<a
									href={p.overview.href}
									onclick={closeAll}
									aria-current={isCurrent(p.overview.href) ? 'page' : undefined}
									class="block rounded-lg px-3 py-2.5 hover:bg-neutral-50"
								>
									<span class="block text-sm font-semibold text-neutral-950"
										>{p.overview.label}</span
									>
									<span class="mt-0.5 block text-xs text-neutral-600">{p.overview.description}</span
									>
								</a>
								<ul class="mt-1 border-t border-neutral-100 pt-1">
									{#each p.links as link (link.href)}
										<li>
											<a
												href={link.href}
												onclick={closeAll}
												aria-current={isCurrent(link.href) ? 'page' : undefined}
												class="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
												>{link.label}{#if link.external}{@render arrow()}{/if}</a
											>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					{/each}

					{#each primaryNav as link (link.href)}
						<a
							href={link.href}
							class={topLinkClass}
							aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a
						>
					{/each}

					<a
						href={GITHUB_REPO_URL}
						rel="noopener noreferrer"
						aria-label="Editmamei on GitHub"
						class="grid size-9 place-items-center rounded-md text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
					>
						<svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path
								d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
							/>
						</svg>
					</a>
				</nav>
			{/if}

			{#if showTryConnect}
				<a
					href={TRY_CONNECT_HREF}
					data-tracked
					onclick={() => track('nav-cta-try-connect')}
					class="hidden min-h-11 items-center rounded-xl bg-brand px-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand-light phone:inline-flex"
					>Try Connect</a
				>
			{/if}
			{#if showCta}
				<a
					href={cta.href}
					data-tracked
					onclick={() => track(`nav-cta-${cta.id}`)}
					class="rounded-md bg-brand px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-light phone:hidden"
				>
					{cta.label}
				</a>
			{/if}

			<button
				bind:this={menuButton}
				type="button"
				class="grid size-11 place-items-center rounded-md text-neutral-700 transition-colors hover:bg-neutral-100 {home
					? 'md:hidden'
					: 'lg:hidden'}"
				aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={menuOpen}
				aria-controls={menuOpen ? 'site-nav-menu' : undefined}
				onclick={toggleMenu}
			>
				{#if menuOpen}
					<svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path
							d="M6 6 L18 18 M18 6 L6 18"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
						/>
					</svg>
				{:else}
					<svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path
							d="M3 6 H21 M3 12 H21 M3 18 H21"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
						/>
					</svg>
				{/if}
			</button>
		</div>
	</div>

	{#if menuOpen}
		<div
			class="absolute inset-x-0 top-full h-[100dvh] bg-brand-deep/45 {home
				? 'md:hidden'
				: 'lg:hidden'}"
			aria-hidden="true"
		></div>
		<nav
			bind:this={sheetEl}
			id="site-nav-menu"
			aria-label="Site"
			class="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-[22px] bg-white px-3 pt-2 pb-4 shadow-[0_18px_40px_rgba(15,41,34,0.18)] {home
				? 'md:hidden'
				: 'lg:hidden'}"
		>
			<!-- One row per product. Each product page carries the links to its own pages. -->
			<ul class="grid">
				{#each sheetNavs as p, gi (p.id)}
					<li>
						{#if gi === 0}
							<a
								bind:this={firstSheetLink}
								href={p.overview.href}
								onclick={closeAll}
								aria-current={isCurrent(p.overview.href) ? 'page' : undefined}
								class={sheetRowClass}>{@render sheetHead(p)}</a
							>
						{:else}
							<a
								href={p.overview.href}
								onclick={closeAll}
								aria-current={isCurrent(p.overview.href) ? 'page' : undefined}
								class={sheetRowClass}>{@render sheetHead(p)}</a
							>
						{/if}
					</li>
				{/each}
			</ul>
			<ul class="mt-2 grid grid-cols-3 gap-1.5 border-t border-neutral-100 pt-3">
				{#each primaryNav as link (link.href)}
					<li>
						<a
							href={link.href}
							onclick={closeAll}
							aria-current={isCurrent(link.href) ? 'page' : undefined}
							class={sheetButtonClass}>{link.label}</a
						>
					</li>
				{/each}
				<li>
					<a
						href={GITHUB_REPO_URL}
						rel="noopener noreferrer"
						onclick={closeAll}
						class={sheetButtonClass}>GitHub</a
					>
				</li>
			</ul>
		</nav>
	{/if}
</header>
