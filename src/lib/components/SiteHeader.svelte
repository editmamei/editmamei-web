<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { track } from '#lib/analytics/clarity.ts';
	import { TRY_CONNECT_HREF } from '#lib/links.ts';
	import {
		mainNav,
		menuProducts,
		phoneMenuProducts,
		type MenuProduct
	} from '#lib/content/surfaces.ts';
	import ProductIcon from '#lib/components/ProductIcon.svelte';

	// The same few things on every page: the products, then Pricing, Blog, FAQ and Account. The rest
	// of the site is in the footer and on each product's own page.

	// Computer: one panel with the products, opened by click or Enter/Space, closed by
	// Escape, an outside click, focus leaving it, or following a link.
	let open = $state(false);
	let wrap = $state<HTMLElement>();
	let button = $state<HTMLButtonElement>();

	// Phone: a full-width sheet under the bar.
	let menuOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();
	let sheetEl = $state<HTMLElement>();

	function toggle() {
		open = !open;
		if (open) track('nav-products-opened');
	}
	function toggleMenu() {
		menuOpen = !menuOpen;
		// Move focus into the sheet so keyboard users land on the first item.
		if (menuOpen) queueMicrotask(() => sheetEl?.querySelector('a')?.focus());
	}
	function closeAll() {
		open = false;
		menuOpen = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key !== 'Escape') return;
		if (open) {
			open = false;
			button?.focus();
		}
		if (menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}
	// Closes what is open when keyboard focus moves outside it. A null relatedTarget
	// (a click that focuses nothing, as Safari does for links) is left to the
	// outside-click handler, so a click inside still lands.
	function onFocusout(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (next && !wrap?.contains(next)) open = false;
	}
	function onSheetFocusout(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (next && !sheetEl?.contains(next) && !menuButton?.contains(next)) menuOpen = false;
	}
	function onPointerdown(e: PointerEvent) {
		const target = e.target as Node;
		if (open && !wrap?.contains(target)) open = false;
		if (menuOpen && !sheetEl?.contains(target) && !menuButton?.contains(target)) menuOpen = false;
	}
	// A wider window has no menu button, so nothing would be left to close the menu with.
	function onResize() {
		if (menuOpen && menuButton?.offsetParent === null) menuOpen = false;
	}

	// The page behind the open phone menu stays where it is.
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	afterNavigate(closeAll);

	const path = $derived(page.url.pathname);
	const current = (href: string) => (path === href ? 'page' : undefined);
	const inProducts = $derived(
		menuProducts.some((p) => path === p.href || path.startsWith(`${p.href}/`))
	);

	// The home page opens with the name and its own button, so its bar has no name, no button and
	// the page's own background.
	const home = $derived(path === '/');

	// The bar's button follows the section you're in and says where it goes: inside
	// Connect it starts free on Get started, inside Engine its install, everywhere else Desktop's
	// install, the front door. A page that is the button's own destination, and the
	// home page, carry the button themselves.
	const showCta = $derived(!home && path !== '/desktop/download' && path !== TRY_CONNECT_HREF);
	// A phone or tablet can't install Desktop: there the button is Get started.
	const showGetStarted = $derived(!home && path !== TRY_CONNECT_HREF);
	const cta = $derived(
		path.startsWith('/connect')
			? { label: 'Start free', href: TRY_CONNECT_HREF, id: 'connect' }
			: path.startsWith('/engine') || path === '/photoshop-mcp-server'
				? { label: 'Install', href: '/engine#install', id: 'engine' }
				: { label: 'Install', href: '/desktop/download', id: 'desktop' }
	);

	const bar =
		'inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-lg px-2 text-copy lg:px-3 font-semibold text-brand transition-colors hover:bg-sage';
	const row = 'flex items-center gap-3.5 rounded-xl px-2.5 hover:bg-paper';
</script>

<svelte:window onkeydown={onKeydown} onpointerdown={onPointerdown} onresize={onResize} />

{#snippet product(p: MenuProduct, where: string)}
	<li>
		<a
			href={p.href}
			onclick={closeAll}
			data-track="nav-{where}-{p.id}"
			aria-current={current(p.href)}
			class="{row} min-h-16 py-2.5"
		>
			<span
				class="grid size-10 flex-none place-items-center rounded-[10px] bg-sage text-brand"
				aria-hidden="true"><ProductIcon id={p.id} class="size-5" /></span
			>
			<span class="min-w-0">
				<span class="block text-copy leading-tight font-bold text-brand">{p.name}</span>
				<span class="mt-0.5 block text-fine leading-snug text-brand/85">{p.line}</span>
			</span>
		</a>
	</li>
{/snippet}

<header
	class={home
		? `absolute inset-x-0 top-0 z-30 ${menuOpen ? 'bg-white' : ''}`
		: 'sticky top-0 z-30 border-b border-brand/15 bg-paper/95 backdrop-blur'}
>
	<div
		class="mx-auto flex max-w-[83rem] items-center justify-between gap-4 px-4 py-3 md:px-10 {home
			? 'md:py-5'
			: ''}"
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
			<nav class="hidden items-center gap-1 md:flex" aria-label="Primary">
				<div bind:this={wrap} onfocusout={onFocusout} class="relative">
					<button
						bind:this={button}
						type="button"
						class={bar}
						aria-expanded={open}
						aria-controls="nav-products"
						data-tracked
						onclick={toggle}
					>
						<span class:underline={inProducts} class="underline-offset-4">Products</span>
						<svg
							class="size-4 transition-transform motion-reduce:transition-none"
							class:rotate-180={open}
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
					<ul
						id="nav-products"
						class="absolute top-full left-0 z-40 mt-2 w-[19rem] rounded-2xl border border-brand/15 bg-white p-2 shadow-lg"
						hidden={!open}
					>
						{#each menuProducts as p (p.id)}{@render product(p, 'bar')}{/each}
					</ul>
				</div>
				{#each mainNav as link (link.href)}
					<a
						href={link.href}
						data-track="nav-bar-{link.label.toLowerCase()}"
						class="{bar} underline-offset-4 aria-[current]:underline"
						aria-current={current(link.href)}>{link.label}</a
					>
				{/each}
			</nav>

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
					class="rounded-lg bg-brand px-3.5 py-2 text-fine font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-light md:ml-2 md:min-w-[6.25rem] md:text-center phone:hidden"
				>
					{cta.label}
				</a>
			{:else if !home}
				<!-- The page is the button's own destination: its room stays, so the menu doesn't move. -->
				<span class="ml-2 hidden min-w-[6.25rem] md:block phone:hidden"></span>
			{/if}

			<button
				bind:this={menuButton}
				type="button"
				class="grid size-11 place-items-center rounded-md text-brand/85 transition-colors hover:bg-sage md:hidden"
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
			class="absolute inset-x-0 top-full h-[100dvh] bg-brand-deep/45 md:hidden"
			aria-hidden="true"
		></div>
		<nav
			bind:this={sheetEl}
			onfocusout={onSheetFocusout}
			id="site-nav-menu"
			aria-label="Site"
			class="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-[22px] bg-white px-2 pt-4 pb-4 shadow-[0_18px_40px_rgba(15,41,34,0.18)]"
		>
			<p class="px-2.5 pb-1 text-fine font-semibold text-brand/75">Products</p>
			<ul>
				{#each phoneMenuProducts as p (p.id)}{@render product(p, 'menu')}{/each}
			</ul>
			<ul class="mt-2 grid grid-cols-2 border-t border-brand/15 pt-2">
				{#each mainNav as link (link.href)}
					<li>
						<a
							href={link.href}
							onclick={closeAll}
							data-track="nav-menu-{link.label.toLowerCase()}"
							aria-current={current(link.href)}
							class="{row} min-h-13 text-copy font-bold text-brand">{link.label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>
