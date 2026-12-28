<script lang="ts">
	// An expert's icon on its own dark tile, for pages with a light ground.
	import ExpertIcon, { type Expert } from '#lib/components/ExpertIcon.svelte';

	let { expert, class: size = 'size-14' }: { expert: Expert; class?: string } = $props();
</script>

<span class="grid flex-none place-items-center rounded-xl bg-brand-deep p-1.5 {size}">
	<ExpertIcon {expert} class="size-full" />
</span>
