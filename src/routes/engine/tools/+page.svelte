<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import ToolDirectory from '#lib/components/tools/ToolDirectory.svelte';
	import { snapshot, toolCounts } from '#lib/content/tools/index.ts';
	import { CONNECT_TOOLS_URL } from '#lib/links.ts';
	import { engineApp } from '#lib/seo/schema.ts';
</script>

<Seo
	title="MCP tools for Photoshop, GIMP and PhotoCraft · Editmamei"
	description="All {toolCounts.total} MCP tools Editmamei Engine gives your AI app, one set for Photoshop, GIMP and PhotoCraft, with what each does and whether it's free or Pro."
	path="/engine/tools"
	image="/og/tools-2.jpg"
	imageAlt="Every MCP tool for Photoshop, GIMP and PhotoCraft. Beside it, the layers of a photo in Photoshop."
	schema={[engineApp]}
/>

<PageHero
	crumbs={[{ label: 'Editmamei Engine', href: '/engine' }, { label: 'Tools' }]}
	title="Every MCP tool for Photoshop, GIMP and PhotoCraft."
	lede="One set of tools works the same way in Photoshop, GIMP and PhotoCraft. Each row is one MCP tool your AI app can call, with what it does, which editors it runs in and whether it's free or Pro. Where an option exists in only one editor, the row says so."
>
	<p class="text-fine text-brand/85">
		{toolCounts.total} MCP tools · {toolCounts.community} Community, {toolCounts.pro} Pro · Editmamei
		{snapshot.version}, updated {snapshot.date} · Connect's tools are on
		<a href={CONNECT_TOOLS_URL} class="font-semibold text-brand underline underline-offset-4"
			>connect.editmamei.com</a
		>
	</p>
</PageHero>

<ToolDirectory />
