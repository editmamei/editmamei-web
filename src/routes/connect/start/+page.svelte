<script lang="ts">
	import { onMount } from 'svelte';
	// Where "Get started" on a phone leads: our own chat first, then Connect in the AI
	// app the visitor already has, with steps that work on a phone. Every panel is in
	// the page, so it reads without JavaScript. Not for search: /connect is the page that ranks.
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import {
		CHAT_URL as chatUrl,
		CHATGPT_APP_URL,
		CLAUDE_CONNECTOR_URL,
		CONNECT_MCP_URL
	} from '#lib/links.ts';
	import { tabKeydown } from '#lib/tabs.ts';
	import { solid, stepNumber, textLink } from '#lib/ui.ts';

	const apps = [
		...(chatUrl ? [{ id: 'chat', label: 'Editmamei Chat' }] : []),
		{ id: 'claude', label: 'Claude' },
		{ id: 'chatgpt', label: 'ChatGPT' },
		{ id: 'other', label: 'Another app' }
	];
	let app = $state(apps[0].id);
	// A link can open one app's steps: /connect/start#chatgpt.
	onMount(() => {
		const named = location.hash.slice(1);
		if (apps.some((a) => a.id === named)) app = named;
	});

	const strong = 'font-bold text-brand';
	const address = 'font-mono text-fine font-semibold break-all text-brand select-all';
</script>

<Seo
	title="Start with Editmamei Connect"
	description="Add Editmamei Connect to ChatGPT, Claude or another AI app, then send a photo and say what you want. 250 free credits to start, with nothing to install."
	path="/connect/start"
	noindex
/>

{#snippet step(n: number, title: string)}
	<div class="flex items-center gap-3">
		<span class={stepNumber} aria-hidden="true">{n}</span>
		<h2 class="text-copy font-semibold text-brand">{title}</h2>
	</div>
{/snippet}

{#snippet signUp(n: number)}
	<li>
		{@render step(n, 'Create your free account')}
		<p class="mt-1.5 pl-11">
			Connect’s sign-in opens. Confirm your email and you have 250 free credits.
		</p>
	</li>
{/snippet}

{#snippet ask(n: number)}
	<li>
		{@render step(n, 'Ask for an edit')}
		<p class="mt-1.5 pl-11">
			Say what you want, such as “Use Editmamei to remove the trash can from my photo.” Connect
			gives you a place to add the photo.
		</p>
	</li>
{/snippet}

<div class="bg-paper text-copy text-brand/85">
	<div class="mx-auto max-w-[34rem] px-4 pt-6 pb-10 md:pt-14 md:pb-24">
		<h1 class="text-section font-bold text-brand">Get started</h1>
		<p class="mt-1.5 text-copy">Where do you want to edit?</p>

		<!-- One row on every phone: the padding gives way first, then the type at 320 px. -->
		<div
			class="mt-4 flex flex-wrap rounded-xl bg-sage p-1"
			role="tablist"
			aria-label="Where to edit"
		>
			{#each apps as a (a.id)}
				<button
					type="button"
					role="tab"
					id="start-{a.id}"
					aria-selected={app === a.id}
					aria-controls="start-panel-{a.id}"
					tabindex={app === a.id ? 0 : -1}
					onclick={() => (app = a.id)}
					onkeydown={(e) => tabKeydown(e, (n) => (app = apps[n].id))}
					class="min-h-10 flex-auto rounded-lg px-1 text-fine font-semibold whitespace-nowrap transition-colors {app ===
					a.id
						? 'bg-brand text-white'
						: 'text-brand hover:bg-brand/8'}"
					>{#if a.id === 'chat'}<span class="max-[359px]:sr-only">Editmamei&nbsp;</span
						>Chat{:else}{a.label}{/if}</button
				>
			{/each}
		</div>

		{#if chatUrl}
			<div
				id="start-panel-chat"
				role="tabpanel"
				aria-labelledby="start-chat"
				hidden={app !== 'chat'}
				class="mt-5"
			>
				<p class="text-copy">
					Edit right in your browser. Add a photo, say what you want, and download the result.
				</p>
				<a href={chatUrl} data-track="connect-start-chat-clicked" class="{solid} mt-5 w-full"
					>Open Editmamei Chat</a
				>
				<p class="mt-3 text-center text-fine">
					Free to start: a new account comes with 250 credits.
					<a href="/chat" data-track="connect-start-chat-page" class={textLink}
						>More about the chat</a
					>
				</p>
			</div>
		{/if}

		<div
			id="start-panel-chatgpt"
			role="tabpanel"
			aria-labelledby="start-chatgpt"
			hidden={app !== 'chatgpt'}
			class="mt-5"
		>
			<ol class="grid grid-cols-1 gap-6">
				<li>
					{@render step(1, 'Add Editmamei to ChatGPT')}
					<p class="mt-1.5 mb-4 pl-11">
						Open its page and tap <strong class={strong}>Connect</strong>. It then shows up in the
						ChatGPT app on your phone too.
					</p>
					<a
						href={CHATGPT_APP_URL}
						target="_blank"
						rel="noopener"
						data-track="connect-start-chatgpt-clicked"
						class="{solid} w-full">Open in ChatGPT</a
					>
				</li>
				{@render signUp(2)}
				{@render ask(3)}
			</ol>
		</div>

		<div
			id="start-panel-claude"
			role="tabpanel"
			aria-labelledby="start-claude"
			hidden={app !== 'claude'}
			class="mt-5"
		>
			<ol class="grid grid-cols-1 gap-6">
				<li>
					{@render step(1, 'Add Editmamei to Claude')}
					<p class="mt-1.5 mb-4 pl-11">
						Open its page in Claude’s directory and add it. It then shows up in the Claude app on
						your phone too.
					</p>
					<a
						href={CLAUDE_CONNECTOR_URL}
						target="_blank"
						rel="noopener"
						data-track="connect-start-claude-clicked"
						class="{solid} w-full">Open in Claude</a
					>
				</li>
				{@render signUp(2)}
				{@render ask(3)}
			</ol>
		</div>

		<div
			id="start-panel-other"
			role="tabpanel"
			aria-labelledby="start-other"
			hidden={app !== 'other'}
			class="mt-5"
		>
			<ol class="grid grid-cols-1 gap-6">
				<li>
					{@render step(1, 'Copy Connect’s address')}
					<p class="mt-1.5 mb-4 pl-11"><span class={address}>{CONNECT_MCP_URL}</span></p>
					<CopyLinkButton
						value={CONNECT_MCP_URL}
						label="Copy the address"
						trackAs="connect-start-other-copied"
						tone="solid"
					/>
				</li>
				<li>
					{@render step(2, 'Add it in your AI app')}
					<p class="mt-1.5 pl-11">
						Look for connectors or MCP servers in its settings, and add a remote one with that
						address. Muse, Cursor and VS Code can all do it.
					</p>
				</li>
				{@render signUp(3)}
				{@render ask(4)}
			</ol>
		</div>

		<p class="mt-7 border-t border-brand/18 pt-5 text-fine">
			Uploaded photos are deleted after 24 hours.
			<a href="/connect" class="font-semibold text-brand underline underline-offset-4"
				>More about Connect</a
			>
		</p>
	</div>
</div>
