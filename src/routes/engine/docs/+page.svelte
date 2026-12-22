<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CONNECT_URL, GITHUB_REPO_URL } from '#lib/links.ts';
	import { engineApp } from '#lib/seo/schema.ts';

	const BLOB = `${GITHUB_REPO_URL}/blob/main`;

	const links = [
		{
			label: 'Photoshop MCP server setup',
			href: '/photoshop-mcp-server',
			note: 'Add Editmamei to any AI app, with the config for each.'
		},
		{
			label: 'Install',
			href: `${BLOB}/docs/installation.md`,
			note: 'Claude Desktop, Claude Code, Cursor and other MCP apps.'
		},
		{
			label: 'Getting started',
			href: `${BLOB}/docs/getting-started.md`,
			note: 'From checking Photoshop is connected to your first edit.'
		},
		{ label: 'FAQ', href: `${BLOB}/docs/faq.md`, note: 'Compatibility, privacy, Pro and support.' },
		{
			label: 'Troubleshooting',
			href: `${BLOB}/docs/troubleshooting.md`,
			note: 'Missing tools, Pro not unlocking, version problems.'
		},
		{
			label: 'GIMP guide',
			href: `${BLOB}/docs/gimp.md`,
			note: 'Editing with GIMP 3.2, no Photoshop needed.'
		},
		{
			label: 'PhotoCraft guide',
			href: `${BLOB}/docs/photocraft.md`,
			note: 'Using PhotoCraft, in its window or headless, and its optional settings.'
		},
		{
			label: 'Pro features',
			href: `${BLOB}/docs/pro-features.md`,
			note: 'What Pro adds and how to activate it.'
		},
		{ label: 'Privacy', href: '/privacy', note: 'Exactly what data leaves your computer.' },
		{ label: 'Changelog', href: `${BLOB}/CHANGELOG.md`, note: 'Release notes for every version.' }
	];
</script>

<Seo
	title="Editmamei Engine documentation"
	description="Editmamei Engine guides: install, getting started, FAQ, troubleshooting, the GIMP and PhotoCraft guides, Pro features, privacy and the changelog."
	path="/engine/docs"
	schema={[engineApp]}
/>

<PageHero
	narrow
	crumbs={[{ label: 'Editmamei Engine', href: '/engine' }, { label: 'Docs' }]}
	title="Editmamei Engine documentation"
	lede="Editmamei Engine is the MCP server that lets your AI app edit photos in Photoshop, GIMP or PhotoCraft on your computer. Most of its guides live in the public repository on GitHub; pick one below."
/>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem]">
		<ul class="divide-y divide-brand/20 border-y border-brand/20">
			{#each links as link (link.href)}
				<li class="py-5">
					<a
						href={link.href}
						class="text-copy font-bold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
						>{link.label}{#if link.href.startsWith('https://')}<span aria-hidden="true"
								>&nbsp;↗</span
							><span class="sr-only"> (opens GitHub)</span>{/if}</a
					>
					<p class="mt-1 text-copy text-brand/85">{link.note}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-copy text-brand/85">
			Using Editmamei Connect instead? Its setup steps and tools are on
			<a
				href={CONNECT_URL}
				data-track="docs-connect-link-clicked"
				class="font-semibold text-brand underline underline-offset-4">connect.editmamei.com</a
			>.
		</p>
	</div>
</section>
