<script lang="ts">
	import type { ProductNav } from '#lib/content/surfaces.ts';

	// A product page's way into its own pages: one large card per link in the
	// product's menu, so the phone menu can stay short. The first card is the
	// product's main action and is filled.
	let { product, class: className = '' }: { product: ProductNav; class?: string } = $props();

	const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
</script>

<nav aria-label="{product.overview.label} pages" class="bg-paper px-4 pt-10 md:pt-14 {className}">
	<!-- Four cards sit two by two, then in one row: three columns would leave one alone. -->
	<ul
		class="mx-auto grid max-w-6xl gap-3 sm:gap-4 {product.links.length === 4
			? 'sm:grid-cols-2 lg:grid-cols-4'
			: 'sm:grid-cols-3'}"
	>
		{#each product.links as link, i (link.href)}
			<li>
				<a
					href={link.href}
					rel={link.external ? 'noopener' : undefined}
					data-track="{product.id}-page-{slug(link.label)}-clicked"
					class="group flex h-full items-center justify-between gap-4 rounded-[22px] px-5 py-4 transition-shadow hover:shadow-lg sm:min-h-24 sm:p-6 {i ===
					0
						? 'bg-brand text-white'
						: 'bg-white text-brand ring-1 ring-brand/10'}"
				>
					<span>
						<span class="block text-lg font-bold">{link.label}</span>
						{#if link.description}
							<span class="mt-1 block text-[15px] {i === 0 ? 'text-[#c3d2cb]' : 'text-neutral-700'}"
								>{link.description}</span
							>
						{/if}
					</span>
					<span aria-hidden="true" class="text-xl transition-transform group-hover:translate-x-1"
						>{link.external ? '↗' : '→'}</span
					>
					{#if link.external}<span class="sr-only">(goes to another site)</span>{/if}
				</a>
			</li>
		{/each}
	</ul>
</nav>
