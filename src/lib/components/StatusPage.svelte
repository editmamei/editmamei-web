<script lang="ts">
	import type { Snippet } from 'svelte';

	// A one-message page: not found, and the email confirmation states.
	let {
		title,
		children
	}: {
		title: string;
		/** The message and any links under the title. */
		children?: Snippet;
	} = $props();
</script>

<section class="bg-paper px-4 py-20 text-brand md:py-32">
	<div class="mx-auto max-w-[40rem] text-center">
		<h1 class="text-section font-[780] text-balance">{title}</h1>
		{#if children}
			<div
				class="mt-5 text-lead text-brand/85 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4"
			>
				{@render children()}
			</div>
		{/if}
	</div>
</section>
