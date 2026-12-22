<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_URL, CONNECT_ACCOUNT_URL, CUSTOMER_PORTAL_URL } from '#lib/links.ts';
	import { reading, solid, textLink } from '#lib/ui.ts';

	// Credits and Pro are two accounts on two sites. This page is where the menu's one Account link
	// leads, so nobody has to know that first.
	const accounts = [
		{
			id: 'credits',
			title: CHAT_URL ? 'Connect and Chat' : 'Connect',
			body: 'Your credits, purchases and settings. Sign in with your email address, and we send you a code.',
			button: 'Sign in',
			href: CONNECT_ACCOUNT_URL
		},
		{
			id: 'pro',
			title: 'Editmamei Pro',
			body: 'Your subscription, license key, invoices and computers. Use the email address you bought it with. No password needed.',
			button: 'Manage Pro',
			href: CUSTOMER_PORTAL_URL
		}
	];
</script>

<Seo
	title="Your Editmamei account"
	description="Sign in to your Editmamei Connect account for credits and settings, or manage your Editmamei Pro subscription."
	path="/account"
	noindex
/>

<PageHero narrow title="Your account" />

<section class="bg-paper pt-8 pb-16 text-brand md:pt-10 md:pb-28" aria-label="Accounts">
	<div class={reading}>
		<ul class="grid gap-4 md:gap-5">
			{#each accounts as a (a.id)}
				<li class="flex flex-col items-start bg-white p-6 md:p-8">
					<h2 class="text-card font-bold">{a.title}</h2>
					<p class="mt-2 mb-5 max-w-[34rem] text-copy text-brand/85">{a.body}</p>
					<a href={a.href} rel="noopener" data-track="account-{a.id}-clicked" class={solid}
						>{a.button}<span class="sr-only"> (opens another site)</span></a
					>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-copy text-brand/85">
			Have a license key?
			<a href="/desktop/activate" data-track="account-activate-clicked" class={textLink}
				>Activate Pro</a
			>. Something wrong?
			<a href="/contact" data-track="account-contact-clicked" class={textLink}>Get in touch</a>.
		</p>
	</div>
</section>
