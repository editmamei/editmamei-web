<script lang="ts">
	// A headline of two or more short sentences: each starts its own line before it breaks inside.
	let { text }: { text: string } = $props();
</script>

{#each text.split(/(?<=\.) /) as sentence, i (i)}{i > 0 ? ' ' : ''}<span class="inline-block"
		>{sentence}</span
	>{/each}
