<script lang="ts">
	import type { MenuProduct } from '#lib/content/surfaces.ts';

	// One line icon per product, so the header, footer, home page and pricing
	// draw the same marks: a laptop (Desktop), a phone (Connect), a speech bubble (Chat)
	// and a plug (Engine, the server your own AI app plugs into).
	let { id, class: className = 'size-6' }: { id: MenuProduct['id']; class?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 32 32"
	fill="none"
	stroke="currentColor"
	stroke-width="2.4"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if id === 'desktop'}
		<rect x="6" y="7" width="20" height="13" rx="2" /><path d="M3 24h26l-2 2.5H5L3 24z" />
	{:else if id === 'connect'}
		<rect x="10" y="3.5" width="12" height="25" rx="3" /><path d="M14 24.5h4" />
	{:else if id === 'chat'}
		<path d="M6 6h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H15l-6 5v-5H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
	{:else}
		<path d="M12 4v6M20 4v6" /><path d="M8 10h16v5a8 8 0 0 1-16 0v-5z" /><path d="M16 23v5" />
	{/if}
</svg>
