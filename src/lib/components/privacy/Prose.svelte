<script lang="ts">
	import type { Snippet } from 'svelte';

	// Plain headings, paragraphs, lists and tables in the page's own type, for text with no other design.
	let { children }: { children: Snippet } = $props();
</script>

<div class="prose text-copy text-brand/85">{@render children()}</div>

<style>
	.prose :global(h3) {
		margin-top: 3rem;
		color: var(--color-brand);
		font-size: var(--text-card);
		font-weight: 700;
		line-height: var(--text-card--line-height);
		letter-spacing: var(--text-card--letter-spacing);
	}
	.prose :global(p) {
		margin-top: 1rem;
	}
	.prose > :global(:first-child) {
		margin-top: 0;
	}
	.prose :global(ul) {
		margin-top: 0.75rem;
	}
	.prose :global(li + li) {
		margin-top: 0.625rem;
	}
	.prose :global(strong) {
		color: var(--color-brand);
		font-weight: 600;
	}
	.prose :global(a) {
		color: var(--color-brand);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.prose :global(table) {
		width: 100%;
		margin-top: 1rem;
		border-collapse: collapse;
		text-align: left;
	}
	.prose :global(th) {
		padding: 0.5rem 1rem 0.5rem 0;
		color: var(--color-brand);
		font-weight: 600;
	}
	.prose :global(td) {
		padding: 0.75rem 1rem 0.75rem 0;
		vertical-align: top;
	}
	.prose :global(tr) {
		border-bottom: 1px solid color-mix(in srgb, var(--color-brand) 20%, transparent);
	}
	.prose :global(tbody tr:last-child) {
		border-bottom: 0;
	}
</style>
