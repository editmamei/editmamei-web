<script lang="ts">
	// Where "Try Connect" leads. One job: get Connect into the AI app the visitor
	// already has, with steps that work on a phone. Every panel is in the page, so
	// it reads without JavaScript. Not for search: /connect is the page that ranks.
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHATGPT_APP_URL, CONNECT_MCP_URL } from '#lib/links.ts';
	import { tabKeydown } from '#lib/tabs.ts';

	const apps = [
		{ id: 'chatgpt', label: 'ChatGPT' },
		{ id: 'claude', label: 'Claude' },
		{ id: 'other', label: 'Other' }
	] as const;
	let app = $state<(typeof apps)[number]['id']>('chatgpt');

	const solid =
		'flex min-h-15 w-full items-center justify-center rounded-2xl bg-brand px-8 text-[20px] font-bold text-white transition-colors hover:bg-brand-light';
	const strong = 'font-bold text-brand';
	const address = 'font-mono text-[15px] font-semibold break-all text-brand select-all';
</script>

<Seo
	title="Start with Editmamei Connect"
	description="Add Editmamei Connect to ChatGPT, Claude or another AI app, then send a photo and say what you want. 150 free credits to start, with nothing to install."
	path="/connect/start"
	noindex
/>

{#snippet step(n: number, title: string)}
	<div class="flex gap-4">
		<span
			class="grid size-10 flex-none place-items-center rounded-full bg-sage text-[19px] font-bold text-brand"
			aria-hidden="true">{n}</span
		>
		<h2 class="pt-1 text-[22px] leading-tight font-bold tracking-[-0.02em] text-brand">{title}</h2>
	</div>
{/snippet}

{#snippet signUp(n: number)}
	<li>
		{@render step(n, 'Create your free account')}
		<p class="mt-1.5 pl-14">
			Connect’s sign-in opens. Confirm your email and you have 150 free credits.
		</p>
	</li>
{/snippet}

{#snippet ask(n: number)}
	<li>
		{@render step(n, 'Ask for an edit')}
		<p class="mt-1.5 pl-14">
			Say what you want, such as “Use Editmamei to remove the trash can from my photo.” Connect
			gives you a place to add the photo.
		</p>
	</li>
{/snippet}

<div class="bg-paper text-[17px] leading-relaxed text-brand/85 md:text-[18px]">
	<div class="mx-auto max-w-[40rem] px-5 pt-9 pb-16 md:pt-14 md:pb-24">
		<h1
			class="text-[clamp(2.75rem,2rem+3vw,4rem)] leading-none font-[750] tracking-[-0.04em] text-brand"
		>
			Start with Connect
		</h1>
		<p class="mt-4 text-[19px] leading-normal">Which AI app do you use?</p>

		<div class="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Your AI app">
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
					class="min-h-12 rounded-2xl border-2 border-brand px-4 text-[17px] font-bold transition-colors {app ===
					a.id
						? 'bg-brand text-white'
						: 'text-brand hover:bg-sage'}">{a.label}</button
				>
			{/each}
		</div>

		<div
			id="start-panel-chatgpt"
			role="tabpanel"
			aria-labelledby="start-chatgpt"
			hidden={app !== 'chatgpt'}
			class="mt-9"
		>
			<ol class="grid grid-cols-1 gap-9">
				<li>
					{@render step(1, 'Add Editmamei to ChatGPT')}
					<p class="mt-1.5 mb-4 pl-14">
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
			class="mt-9"
		>
			<ol class="grid grid-cols-1 gap-9">
				<li>
					{@render step(1, 'Copy Connect’s address')}
					<p class="mt-1.5 mb-4 pl-14"><span class={address}>{CONNECT_MCP_URL}</span></p>
					<CopyLinkButton
						value={CONNECT_MCP_URL}
						label="Copy the address"
						trackAs="connect-start-claude-copied"
						tone="solid"
					/>
				</li>
				<li>
					{@render step(2, 'Add it at claude.ai')}
					<p class="mt-1.5 pl-14">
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
			class="mt-9"
		>
			<ol class="grid grid-cols-1 gap-9">
				<li>
					{@render step(1, 'Copy Connect’s address')}
					<p class="mt-1.5 mb-4 pl-14"><span class={address}>{CONNECT_MCP_URL}</span></p>
					<CopyLinkButton
						value={CONNECT_MCP_URL}
						label="Copy the address"
						trackAs="connect-start-other-copied"
						tone="solid"
					/>
				</li>
				<li>
					{@render step(2, 'Add it in your AI app')}
					<p class="mt-1.5 pl-14">
						Look for connectors or MCP servers in its settings, and add a remote one with that
						address. Muse, Cursor and VS Code can all do it.
					</p>
				</li>
				{@render signUp(3)}
				{@render ask(4)}
			</ol>
		</div>

		<p class="mt-12 border-t border-brand/18 pt-6 text-[16px]">
			Uploaded photos are deleted after 24 hours.
			<a href="/connect" class="font-semibold text-brand underline underline-offset-2"
				>More about Connect</a
			>
		</p>
	</div>
</div>
