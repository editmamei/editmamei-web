<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { ORIGIN, ldScript } from '#lib/seo/schema.ts';
	import { column, reading } from '#lib/ui.ts';

	// The opening of every inner page, in the home page's type, color and spacing.
	let {
		title,
		lede,
		crumbs,
		narrow = false,
		children
	}: {
		title: string;
		lede?: string;
		/** Breadcrumb trail above the title, last item being this page. */
		crumbs?: { label: string; href?: string }[];
		/** Lines up with a page that is mostly read. */
		narrow?: boolean;
		/** Optional actions or a note under the lede. */
		children?: Snippet;
	} = $props();

	// The same trail as BreadcrumbList markup, with Home in front; the last
	// item is this page.
	const breadcrumbLd = $derived(
		crumbs?.length
			? ldScript({
					'@type': 'BreadcrumbList',
					itemListElement: [{ label: 'Home', href: '/' }, ...crumbs].map((c, i, all) => ({
						'@type': 'ListItem',
						position: i + 1,
						name: c.label,
						item: `${ORIGIN}${i === all.length - 1 ? page.url.pathname : c.href}`
					}))
				})
			: ''
	);
</script>

<svelte:head>
	{#if breadcrumbLd}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- built from our own crumbs, '<' escaped in ldScript -->
		{@html breadcrumbLd}
	{/if}
</svelte:head>

<section class="bg-paper pt-10 text-brand md:pt-16">
	<div class={narrow ? reading : column}>
		{#if crumbs?.length}
			<nav aria-label="Breadcrumb" class="mb-5 text-fine text-brand/75">
				<ol class="flex flex-wrap items-center gap-x-1.5">
					{#each crumbs as c, i (i)}
						<li>
							{#if c.href && i < crumbs.length - 1}
								<a href={c.href} class="inline-block py-1 underline underline-offset-4">{c.label}</a
								>
							{:else}
								<span aria-current="page">{c.label}</span>
							{/if}
						</li>
						{#if i < crumbs.length - 1}<li aria-hidden="true">/</li>{/if}
					{/each}
				</ol>
			</nav>
		{/if}
		<h1 class="max-w-[56rem] text-section font-[780] text-balance">
			{#each title.split(/(?<=\.) /) as sentence, i (i)}{i > 0 ? ' ' : ''}<span class="inline-block"
					>{sentence}</span
				>{/each}
		</h1>
		{#if lede}
			<p class="mt-4 max-w-[44rem] text-lead text-pretty text-brand/85 md:mt-5">{lede}</p>
		{/if}
		{#if children}<div class="mt-7">{@render children()}</div>{/if}
	</div>
</section>
