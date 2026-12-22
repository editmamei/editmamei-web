<script lang="ts">
	import { onMount } from 'svelte';
	// Where "Get started" leads: our own chat first and alone, shown at work, because testers did not see what to do
	// when it stood beside other apps as one of four choices. Below it, Connect in the AI app a visitor already has, with
	// steps that work on a phone. It reads without JavaScript. Not for search: /connect is the page that ranks.
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import {
		CHAT_START_URL as chatUrl,
		CHATGPT_APP_URL,
		CLAUDE_CONNECTOR_URL,
		CONNECT_MCP_URL
	} from '#lib/links.ts';
	import { solid, solidOnDark, stepNumber, textLink } from '#lib/ui.ts';

	const apps = [
		{ id: 'claude', label: 'Claude', steps: claude },
		{ id: 'chatgpt', label: 'ChatGPT', steps: chatgpt },
		{ id: 'other', label: 'Another app', steps: other }
	];
	// Without the chat, the first app's steps are what the page is for.
	let open = $state(chatUrl ? '' : apps[0].id);
	// A link can open one app's steps: /connect/start#chatgpt.
	onMount(() => {
		const named = location.hash.slice(1);
		if (!apps.some((a) => a.id === named)) return;
		open = named;
		document.getElementById(named)?.scrollIntoView();
	});

	const next = [
		{
			title: 'Create your free account',
			body: 'All you need is your email. You get 250 free credits.'
		},
		{ title: 'Add a photo', body: 'Or start from words alone, for a card, a poster or a post.' },
		{
			title: 'Say what you want',
			body: 'Watch it work, then download the result or ask for a change.'
		}
	];

	const strong = 'font-bold text-brand';
	const address = 'font-mono text-fine font-semibold break-all text-brand select-all';
</script>

<Seo
	title="Get started with Editmamei"
	description="Add a photo, say what you want and get it back edited. 250 free credits to start, with nothing to install."
	path="/connect/start"
	noindex
/>

{#snippet step(n: number, title: string)}
	<div class="flex items-center gap-3">
		<span class={stepNumber} aria-hidden="true">{n}</span>
		<h3 class="text-copy font-semibold text-brand">{title}</h3>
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

{#snippet claude()}
	<ol class="grid grid-cols-1 gap-6">
		<li>
			{@render step(1, 'Add Editmamei to Claude')}
			<p class="mt-1.5 mb-4 pl-11">
				Open its page in Claude’s directory and add it. It then shows up in the Claude app on your
				phone too.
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
{/snippet}

{#snippet chatgpt()}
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
{/snippet}

{#snippet other()}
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
				Look for connectors or MCP servers in its settings, and add a remote one with that address.
				Muse, Cursor and VS Code can all do it.
			</p>
		</li>
		{@render signUp(3)}
		{@render ask(4)}
	</ol>
{/snippet}

<div class="bg-paper text-copy text-brand/85">
	{#if chatUrl}
		<!-- The button comes before the pictures: on a phone's first screen the cookie banner covers what is lower. -->
		<div class="bg-brand-deep text-paper">
			<div
				class="mx-auto grid max-w-[34rem] grid-cols-[minmax(0,1fr)] items-center gap-6 px-4 pt-7 pb-10 md:pt-14 md:pb-16 lg:max-w-[70rem] lg:grid-cols-2 lg:gap-16 lg:px-10"
			>
				<div>
					<h1 class="text-section font-bold text-white">Edit your first photo.</h1>
					<p class="mt-2 text-lead">Add a photo to Editmamei Chat and say what you want.</p>
					<a
						href={chatUrl}
						data-track="connect-start-chat-clicked"
						class="{solidOnDark} mt-5 min-h-14 w-full gap-2"
						>Start free <span aria-hidden="true">→</span></a
					>
					<p class="mt-3 text-center text-fine text-paper/80">
						You make a free account, then the chat opens right here in your browser.
					</p>
				</div>
				<!-- The chat at work. People tap pictures, so these open the chat too. -->
				<a
					href={chatUrl}
					data-track="connect-start-chat-picture-clicked"
					aria-label="Start free in Editmamei Chat"
					class="block"
				>
					<span
						class="ml-auto block w-fit max-w-[92%] rounded-2xl rounded-br-sm bg-cream px-4 py-2.5 text-copy text-brand"
					>
						Make this feel like golden hour, with a warm orange sky
					</span>
					<span class="mt-3 grid grid-cols-2 gap-2 md:gap-3">
						{@render picture(
							'/chat/ride-before.webp',
							'A cyclist on a coast road under a pale sky',
							'Before'
						)}
						{@render picture(
							'/chat/ride-after.webp',
							'The same cyclist in warm light under an orange sky',
							'After'
						)}
					</span>
				</a>
			</div>
		</div>

		<div class="mx-auto max-w-[34rem] px-4 py-10 md:py-16 lg:max-w-[70rem] lg:px-10">
			<h2 class="text-card font-bold text-brand">What happens next</h2>
			<ol class="mt-4 grid gap-5 lg:grid-cols-3 lg:gap-10">
				{#each next as s, i (s.title)}
					<li>
						{@render step(i + 1, s.title)}
						<p class="mt-0.5 pl-11">{s.body}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-6 text-fine">
				Uploaded photos are deleted after 24 hours.
				<a href="/chat" data-track="connect-start-chat-page" class={textLink}>More about the chat</a
				>
			</p>
		</div>
	{/if}

	<div class={chatUrl ? 'border-t border-brand/18 bg-sage' : ''}>
		<div class="mx-auto max-w-[34rem] px-4 pt-8 pb-12 md:pt-14 md:pb-24">
			{#if chatUrl}
				<h2 class="text-card font-bold text-brand">Already use Claude or ChatGPT?</h2>
				<p class="mt-1.5">
					Add Editmamei Connect and edit there. It’s the same account and the same credits.
				</p>
			{:else}
				<h1 class="text-section font-bold text-brand">Get started</h1>
				<p class="mt-1.5">Which AI app do you use?</p>
			{/if}
			<div class="mt-5 grid gap-3">
				{#each apps as a (a.id)}
					<details
						id={a.id}
						name="start-app"
						open={open === a.id}
						class="group scroll-mt-20 rounded-xl border border-brand/18 bg-white"
					>
						<summary
							class="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 font-bold text-brand [&::-webkit-details-marker]:hidden"
						>
							{a.label}
							<span
								class="text-card leading-none transition-transform group-open:rotate-45"
								aria-hidden="true">+</span
							>
						</summary>
						<div class="px-4 pt-2 pb-5">{@render a.steps()}</div>
					</details>
				{/each}
			</div>
			<p class="mt-6 text-fine">
				{#if !chatUrl}Uploaded photos are deleted after 24 hours.{/if}
				<a href="/connect" class={textLink}>More about Connect</a>
			</p>
		</div>
	</div>
</div>

{#snippet picture(src: string, alt: string, label: string)}
	<span class="relative block">
		<img {src} {alt} width="640" height="800" class="block h-auto w-full rounded-lg" />
		<span
			class="absolute bottom-2 left-2 rounded-md bg-brand-deep/85 px-2 py-0.5 text-fine font-semibold text-white"
		>
			{label}
		</span>
	</span>
{/snippet}
