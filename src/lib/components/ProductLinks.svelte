<script lang="ts">
	import type { ProductNav } from '#lib/content/surfaces.ts';
	import { column } from '#lib/ui.ts';

	// A product page's way into its own pages: one large card per link in the
	// product's menu, so the phone menu can stay short. The first card is the
	// product's main action and is filled.
	let { product, class: className = '' }: { product: ProductNav; class?: string } = $props();

	const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
</script>

<div class="bg-paper {className}">
	<nav aria-label="{product.overview.label} pages" class={column}>
		<!-- Four cards sit two by two, then in one row: three columns would leave one alone. -->
		<ul
			class="grid gap-3 sm:gap-4 {product.links.length === 4
				? 'sm:grid-cols-2 lg:grid-cols-4'
				: 'sm:grid-cols-3'}"
		>
			{#each product.links as link, i (link.href)}
				<li>
					<a
						href={link.href}
						rel={link.external ? 'noopener' : undefined}
						data-track="{product.id}-page-{slug(link.label)}-clicked"
						class="group flex h-full items-center justify-between gap-4 px-5 py-4 transition-colors sm:p-6 {i ===
						0
							? 'bg-brand text-white hover:bg-brand-light'
							: 'bg-white text-brand hover:bg-sage'}"
					>
						<span>
							<span class="block text-card font-bold">{link.label}</span>
							{#if link.description}
								<span class="mt-1 block text-copy {i === 0 ? 'text-white/85' : 'text-brand/85'}"
									>{link.description}</span
								>
							{/if}
						</span>
						<span
							aria-hidden="true"
							class="text-card transition-transform group-hover:translate-x-1"
							>{link.external ? '↗' : '→'}</span
						>
						{#if link.external}<span class="sr-only">(goes to another site)</span>{/if}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</div>
