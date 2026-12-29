<script lang="ts">
	import type { Component } from 'svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Ai from '#lib/components/privacy/Ai.svelte';
	import Chat from '#lib/components/privacy/Chat.svelte';
	import Connect from '#lib/components/privacy/Connect.svelte';
	import Desktop from '#lib/components/privacy/Desktop.svelte';
	import EmailList from '#lib/components/privacy/EmailList.svelte';
	import Payments from '#lib/components/privacy/Payments.svelte';
	import Rights from '#lib/components/privacy/Rights.svelte';
	import Website from '#lib/components/privacy/Website.svelte';
	import { heading, reading } from '#lib/ui.ts';

	/** The day this text took effect. Connect asks people to accept a new one (editmamei-remote, docs/legal/connect-privacy.md). */
	const UPDATED = 'December 29, 2026';

	const PHOTOS = [
		{
			name: 'Desktop and the engine',
			href: '#desktop',
			where: 'Your photos stay on your computer. The AI you choose sees previews.'
		},
		{
			name: 'Connect',
			href: '#connect',
			where:
				'You upload them to our server, and they are deleted after 24 hours, unless you save them in photo storage.'
		},
		{
			name: 'Editmamei Chat',
			href: '#chat',
			where: 'The same as Connect, which does the editing. The AI model you pick sees previews.'
		},
		{
			name: 'Editmamei AI',
			href: '#ai',
			where: 'It sees the previews the app sends it, and keeps none.'
		}
	];

	const CHAPTERS: { id: string; title: string; body: Component }[] = [
		{ id: 'desktop', title: 'Desktop and the engine', body: Desktop },
		{ id: 'connect', title: 'Connect and your account', body: Connect },
		{ id: 'chat', title: 'Editmamei Chat', body: Chat },
		{ id: 'ai', title: 'Editmamei AI', body: Ai },
		{ id: 'cookies', title: 'This website', body: Website },
		{ id: 'email', title: 'The email list', body: EmailList },
		{ id: 'payments', title: 'Payments', body: Payments },
		{ id: 'rights', title: 'Your rights, and who we are', body: Rights }
	];
</script>

<Seo
	title="Editmamei privacy policy: every product, in one place"
	description="What Editmamei does with your photos, chats and data: Desktop, Connect, the web chat, Editmamei AI and this website, a chapter for each."
	path="/privacy"
/>

<PageHero
	narrow
	title="One privacy policy, a chapter for each product."
	lede="What happens to your photos depends on which part of Editmamei you use. Start with yours."
>
	<dl class="border-t border-brand/20 text-copy">
		{#each PHOTOS as p (p.href)}
			<div class="border-b border-brand/20 py-4 md:grid md:grid-cols-[14rem_1fr] md:gap-6">
				<dt>
					<a
						href={p.href}
						class="inline-block font-semibold text-brand underline underline-offset-4">{p.name}</a
					>
				</dt>
				<dd class="mt-1 text-brand/85 md:mt-0">{p.where}</dd>
			</div>
		{/each}
	</dl>
	<p class="mt-6 text-copy text-brand/85">
		We don't use your photos to train AI models, we don't sell your information, and we don't use it
		for advertising.
	</p>
	<p class="mt-4 text-copy text-brand/85">
		Also here:
		{#each CHAPTERS.slice(4) as c, i (c.id)}<a
				href="#{c.id}"
				class="font-semibold text-brand underline underline-offset-4">{c.title}</a
			>{i < 3 ? ', ' : '.'}{/each}
	</p>
	<p class="mt-4 text-fine text-brand/75">Last updated {UPDATED}</p>
</PageHero>

{#each CHAPTERS as c, i (c.id)}
	{@const Body = c.body}
	<section
		id={c.id}
		aria-labelledby="{c.id}-title"
		class="scroll-mt-20 py-14 text-brand md:py-20 {i % 2 ? 'bg-cream' : 'bg-paper'}"
	>
		<div class={reading}>
			<h2 id="{c.id}-title" class="{heading} mb-6">{c.title}</h2>
			<Body />
		</div>
	</section>
{/each}
