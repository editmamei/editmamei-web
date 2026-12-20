<script lang="ts">
	// Where "Get started" on a phone leads: our own chat first, then Connect in the AI
	// app the visitor already has, with steps that work on a phone. Every panel is in
	// the page, so it reads without JavaScript. Not for search: /connect is the page that ranks.
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHATGPT_APP_URL, CONNECT_MCP_URL } from '#lib/links.ts';
	import { tabKeydown } from '#lib/tabs.ts';

	// Only preview builds set this, while the chat is not open to visitors: without it
	// the tab is not in the page at all.
	const chatUrl: string | undefined = import.meta.env.VITE_CHAT_URL;

	const apps = [
		...(chatUrl ? [{ id: 'chat', label: 'Editmamei Chat' }] : []),
		{ id: 'claude', label: 'Claude' },
		{ id: 'chatgpt', label: 'ChatGPT' },
		{ id: 'other', label: 'Other' }
	];
	let app = $state(apps[0].id);

	const solid =
		'flex min-h-12 w-full items-center justify-center rounded-xl bg-brand px-6 text-[16px] font-semibold text-white transition-colors hover:bg-brand-light';
	const strong = 'font-bold text-brand';
	const address = 'font-mono text-[14px] font-semibold break-all text-brand select-all';
</script>

<Seo
	title="Start with Editmamei Connect"
	description="Add Editmamei Connect to ChatGPT, Claude or another AI app, then send a photo and say what you want. 150 free credits to start, with nothing to install."
	path="/connect/start"
	noindex
/>

{#snippet step(n: number, title: string)}
	<div class="flex items-center gap-3">
		<span
			class="grid size-7 flex-none place-items-center rounded-full bg-sage text-[14px] font-bold text-brand"
			aria-hidden="true">{n}</span
		>
		<h2 class="text-[17px] leading-tight font-semibold tracking-[-0.01em] text-brand">{title}</h2>
	</div>
{/snippet}

{#snippet signUp(n: number)}
	<li>
		{@render step(n, 'Create your free account')}
		<p class="mt-1.5 pl-10">
			Connect’s sign-in opens. Confirm your email and you have 150 free credits.
		</p>
	</li>
{/snippet}

{#snippet ask(n: number)}
	<li>
		{@render step(n, 'Ask for an edit')}
		<p class="mt-1.5 pl-10">
			Say what you want, such as “Use Editmamei to remove the trash can from my photo.” Connect
			gives you a place to add the photo.
		</p>
	</li>
{/snippet}

<div class="bg-paper text-[15px] leading-relaxed text-brand/85 md:text-[16px]">
	<div class="mx-auto max-w-[34rem] px-5 pt-6 pb-10 md:pt-14 md:pb-24">
		<h1 class="text-[30px] leading-tight font-bold tracking-[-0.03em] text-brand md:text-[38px]">
			Get started
		</h1>
		<p class="mt-1.5 text-[16px] leading-normal">Where do you want to edit?</p>

		<!-- One row on every phone: the padding gives way first, then the type at 320 px. -->
		<div class="mt-4 flex rounded-xl bg-sage p-1" role="tablist" aria-label="Where to edit">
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
					class="min-h-10 flex-auto rounded-lg px-1 text-[13px] font-semibold whitespace-nowrap transition-colors min-[360px]:text-[14px] {app ===
					a.id
						? 'bg-brand text-white'
						: 'text-brand hover:bg-brand/8'}">{a.label}</button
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
				<p class="text-[16px]">
					Edit right in your browser. Add a photo, say what you want, and download the result.
				</p>
				<a href={chatUrl} data-track="connect-start-chat-clicked" class="{solid} mt-5"
					>Open Editmamei Chat</a
				>
				<p class="mt-3 text-center text-[13px]">
					Free to start: a new account comes with 150 credits.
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
					<p class="mt-1.5 mb-4 pl-10">
						Open its page and tap <strong class={strong}>Connect</strong>.
					</p>
					<a
						href={CHATGPT_APP_URL}
						target="_blank"
						rel="noopener"
						data-track="connect-start-chatgpt-clicked"
						class={solid}>Open in ChatGPT</a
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
					{@render step(1, 'Copy Connect’s address')}
					<p class="mt-1.5 mb-4 pl-10"><span class={address}>{CONNECT_MCP_URL}</span></p>
					<CopyLinkButton
						value={CONNECT_MCP_URL}
						label="Copy the address"
						trackAs="connect-start-claude-copied"
						tone="solid"
						compact
					/>
				</li>
				<li>
					{@render step(2, 'Add it at claude.ai')}
					<p class="mt-1.5 pl-10">
						Use your browser, not the Claude app. At
						<a
							href="https://claude.ai"
							target="_blank"
							rel="noopener"
							data-track="connect-start-claude-opened"
							class="font-semibold text-brand underline underline-offset-2">claude.ai</a
						>, open Settings, then Connectors, add a custom connector and paste the address. It then
						shows up in the Claude app on your phone.
					</p>
				</li>
				{@render signUp(3)}
				{@render ask(4)}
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
					<p class="mt-1.5 mb-4 pl-10"><span class={address}>{CONNECT_MCP_URL}</span></p>
					<CopyLinkButton
						value={CONNECT_MCP_URL}
						label="Copy the address"
						trackAs="connect-start-other-copied"
						tone="solid"
						compact
					/>
				</li>
				<li>
					{@render step(2, 'Add it in your AI app')}
					<p class="mt-1.5 pl-10">
						Look for connectors or MCP servers in its settings, and add a remote one with that
						address. Muse, Cursor and VS Code can all do it.
					</p>
				</li>
				{@render signUp(3)}
				{@render ask(4)}
			</ol>
		</div>

		<p class="mt-7 border-t border-brand/18 pt-5 text-[14px]">
			Uploaded photos are deleted after 24 hours.
			<a href="/connect" class="font-semibold text-brand underline underline-offset-2"
				>More about Connect</a
			>
		</p>
	</div>
</div>
