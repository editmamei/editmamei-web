<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { track } from '#lib/analytics/clarity.ts';
	import { GITHUB_REPO_URL, TRY_CONNECT_HREF } from '#lib/links.ts';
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
	function toggleMenu() {
		menuOpen = !menuOpen;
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
	// The same for the phone menu: the keyboard never goes on behind the open sheet.
	function onSheetFocusout(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (next && !sheetEl?.contains(next) && !menuButton?.contains(next)) menuOpen = false;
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

	// The page behind the open phone menu stays where it is.
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	// A wider window has no menu button, so nothing would be left to close the menu with.
	function onResize() {
		if (menuOpen && menuButton?.offsetParent === null) menuOpen = false;
	}

	afterNavigate(closeAll);

	const isCurrent = (href: string) => page.url.pathname === href;

	// The home page opens with the name and one button, so its bar stays out of the
	// way: the logo and a few plain links, on the page's own background. Phones get
	// the same menu as every other page.
	const home = $derived(page.url.pathname === '/');

	// The bar's button follows the section you're in and says where it goes: inside
	// Connect it starts free on Get started, inside Engine its install, everywhere else Desktop's
	// install, the front door. A page that is the button's own destination, and the
	// home page, carry the button themselves.
	const showCta = $derived(
		!home && page.url.pathname !== '/desktop/download' && page.url.pathname !== TRY_CONNECT_HREF
	);
	// A phone or tablet can't install Desktop: there the button is Get started.
	const showGetStarted = $derived(!home && page.url.pathname !== TRY_CONNECT_HREF);
	const cta = $derived(
		page.url.pathname.startsWith('/connect')
			? { label: 'Start free', href: TRY_CONNECT_HREF, id: 'connect' }
			: page.url.pathname.startsWith('/engine') || page.url.pathname === '/photoshop-mcp-server'
				? { label: 'Install', href: '/engine#install', id: 'engine' }
				: { label: 'Install', href: '/desktop/download', id: 'desktop' }
	);
	const inSection = (p: ProductNav) =>
		page.url.pathname === p.overview.href || page.url.pathname.startsWith(`${p.overview.href}/`);

	const topLinkClass =
		'rounded-lg px-3 py-2 text-fine font-semibold text-brand/85 transition-colors hover:bg-sage hover:text-brand';
	const sheetRowClass = 'flex min-h-16 items-center gap-3.5 rounded-xl px-2 py-3 hover:bg-paper';
	const sheetButtonClass =
		'flex min-h-12 items-center justify-center rounded-xl bg-paper text-fine font-semibold text-brand hover:bg-cream';
</script>

<svelte:window onkeydown={onKeydown} onpointerdown={onPointerdown} onresize={onResize} />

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
		<span class="text-copy leading-tight font-bold text-brand">{p.menu}</span>
		<span class="mt-0.5 text-fine leading-snug text-brand/85">{p.tagline}</span>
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
	<span aria-hidden="true" class="text-brand/75">↗</span><span class="sr-only"
		>(goes to another site)</span
	>
{/snippet}

<header
	class={home
		? `absolute inset-x-0 top-0 z-30 ${menuOpen ? 'bg-white' : ''}`
		: 'sticky top-0 z-30 border-b border-brand/15 bg-paper/95 backdrop-blur'}
>
	<div
		class="mx-auto flex items-center justify-between gap-4 px-4 py-3 {home
			? 'max-w-[83rem] md:px-10 md:py-5'
			: 'max-w-[83rem] md:px-10'}"
	>
		<a
			href="/"
			class="flex min-w-0 items-center gap-2.5 overflow-hidden font-bold tracking-tight text-brand"
			aria-label="Editmamei Design Studio home"
		>
			<img
				src="/icons/icon-64.png"
				alt=""
				width="40"
				height="40"
				class="shrink-0 {home ? 'size-10' : 'size-9'}"
			/>
			{#if !home}
				<!-- Below 360 px the name and the bar's button don't both fit: the icon stands alone. -->
				<span class="flex flex-col leading-none max-[359px]:hidden">
					<span class="text-lg leading-tight">Editmamei</span>
					<span
						class="mt-0.5 text-[11px] font-semibold tracking-[0.16em] text-terracotta-ink uppercase"
						>Design Studio</span
					>
				</span>
			{/if}
		</a>

		<div class="flex shrink-0 items-center gap-2">
			{#if home}
				<nav class="hidden items-center gap-8 md:flex" aria-label="Primary">
					{#each homeNav as link (link.href)}
						<a
							href={link.href}
							class="inline-flex min-h-11 items-center text-copy font-semibold text-brand underline-offset-4 hover:underline"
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
									? 'text-brand'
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
								class="absolute top-full left-0 z-40 mt-2 w-[19rem] rounded-xl border border-brand/15 bg-white p-2 shadow-lg"
								hidden={open !== p.id}
							>
								<a
									href={p.overview.href}
									onclick={closeAll}
									aria-current={isCurrent(p.overview.href) ? 'page' : undefined}
									class="block rounded-lg px-3 py-2.5 hover:bg-paper"
								>
									<span class="block text-fine font-bold text-brand">{p.overview.label}</span>
									<span class="mt-0.5 block text-fine text-brand/85">{p.overview.description}</span>
								</a>
								<ul class="mt-1 border-t border-brand/15 pt-1">
									{#each p.links as link (link.href)}
										<li>
											<a
												href={link.href}
												onclick={closeAll}
												aria-current={isCurrent(link.href) ? 'page' : undefined}
												class="flex items-center justify-between rounded-lg px-3 py-2 text-fine font-semibold text-brand hover:bg-paper"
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
						class="grid size-9 place-items-center rounded-md text-brand/85 transition-colors hover:bg-sage hover:text-brand"
					>
						<svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path
								d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
							/>
						</svg>
					</a>
				</nav>
			{/if}

			{#if showGetStarted}
				<a
					href={TRY_CONNECT_HREF}
					data-tracked
					onclick={() => track('nav-cta-get-started')}
					class="hidden rounded-lg bg-brand px-3.5 py-2 text-fine font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-light phone:inline-block"
					>Get started</a
				>
			{/if}
			{#if showCta}
				<a
					href={cta.href}
					data-tracked
					onclick={() => track(`nav-cta-${cta.id}`)}
					class="rounded-lg bg-brand px-3.5 py-2 text-fine font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-light lg:min-w-[6.25rem] lg:text-center phone:hidden"
				>
					{cta.label}
				</a>
			{:else if !home}
				<!-- The page is the button's own destination: its room stays, so the menu doesn't move. -->
				<span class="hidden min-w-[6.25rem] lg:block"></span>
			{/if}

			<button
				bind:this={menuButton}
				type="button"
				class="grid size-11 place-items-center rounded-md text-brand/85 transition-colors hover:bg-sage {home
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
			onfocusout={onSheetFocusout}
			id="site-nav-menu"
			aria-label="Site"
			class="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-[22px] bg-white px-3 pt-2 pb-4 shadow-[0_18px_40px_rgba(15,41,34,0.18)] md:px-8 {home
				? 'md:hidden'
				: 'lg:hidden'}"
		>
			<!-- One row per product. Each product page carries the links to its own pages. -->
			<ul class="grid">
				{#each productNavs as p, gi (p.id)}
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
			<ul class="mt-2 grid grid-cols-3 gap-1.5 border-t border-brand/15 pt-3">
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
						href="/faq"
						onclick={closeAll}
						aria-current={isCurrent('/faq') ? 'page' : undefined}
						class={sheetButtonClass}>FAQ</a
					>
				</li>
			</ul>
		</nav>
	{/if}
</header>
