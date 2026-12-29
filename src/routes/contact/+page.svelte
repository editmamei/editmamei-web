<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import {
		CONNECT_URL,
		CONNECT_PRO_URL,
		CUSTOMER_PORTAL_URL,
		GITHUB_ISSUES_URL,
		GITHUB_README_URL,
		GITHUB_SECURITY_ADVISORY_URL
	} from '#lib/links.ts';
	import { solid } from '#lib/ui.ts';

	const link = 'font-semibold text-brand underline underline-offset-4';
</script>

<Seo
	title="Contact Editmamei: support, billing and bug reports"
	description="Bugs and setup questions go to GitHub issues; billing, licenses, Connect accounts and anything private to support@editmamei.com; vulnerabilities privately."
	path="/contact"
/>

<PageHero
	narrow
	title="Get in touch"
	lede="Bugs and setup questions go to GitHub, where the answer helps the next person too. Billing, accounts and anything private go to support@editmamei.com."
/>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem]">
		<dl class="divide-y divide-brand/20 border-y border-brand/20 text-copy">
			<div class="py-7">
				<dt class="text-card font-bold text-brand">Support</dt>
				<dd class="mt-2 text-brand/85">
					For installation help, bug reports and general questions about Editmamei Desktop and
					Editmamei Engine, open a public issue on GitHub first, since the answer will help others
					too. For anything private, email
					<a href="mailto:support@editmamei.com" class={link}>support@editmamei.com</a>.
				</dd>
				<dd class="mt-4">
					<a href={GITHUB_ISSUES_URL} class={solid}>Open an issue on GitHub</a>
				</dd>
			</div>

			<div class="py-7">
				<dt class="text-card font-bold text-brand">Editmamei Connect</dt>
				<dd class="mt-2 text-brand/85">
					Your credit balance, purchases and the option to delete your account are in your account
					at <a href={CONNECT_URL} data-track="contact-connect-account-clicked" class={link}
						>connect.editmamei.com</a
					>. For anything else about your Connect account, email
					<a href="mailto:support@editmamei.com" class={link}>support@editmamei.com</a> from the address
					on the account.
				</dd>
			</div>

			<div class="py-7">
				<dt class="text-card font-bold text-brand">Billing and Pro licenses</dt>
				<dd class="mt-2 text-brand/85">
					For billing, license or account questions, email
					<a href="mailto:support@editmamei.com" class={link}>support@editmamei.com</a>. Please
					don’t raise them in the public GitHub tracker, where invoice details would be visible to
					everyone. To see your key and receipts, cancel, or get to your card and your computers,
					open
					<a href={CONNECT_PRO_URL} class={link}>Pro in your account</a>. No account? Our payment
					partner Polar has the same in its
					<a href={CUSTOMER_PORTAL_URL} rel="noopener" class={link}>customer portal</a>.
				</dd>
			</div>

			<div class="py-7">
				<dt class="text-card font-bold text-brand">Security disclosures</dt>
				<dd class="mt-2 text-brand/85">
					Found a vulnerability in the Editmamei software? Report it privately rather than in a
					public issue: through a
					<a href={GITHUB_SECURITY_ADVISORY_URL} rel="noopener noreferrer" class={link}
						>GitHub security advisory</a
					>
					(preferred), or by email to
					<a href="mailto:security@editmamei.com" class={link}>security@editmamei.com</a>, which
					also takes reports about Editmamei Connect and this website. You’ll get an acknowledgment
					within a few business days. More on the
					<a href="/security" class={link}>security page</a>.
				</dd>
			</div>

			<div class="py-7">
				<dt class="text-card font-bold text-brand">Documentation</dt>
				<dd class="mt-2 text-brand/85">
					The
					<a href={GITHUB_README_URL} class={link}>README on GitHub</a>
					covers installation and requirements, the
					<a href="/engine/tools" class={link}>tools page</a>
					lists every tool, and the
					<a href="/engine/docs" class={link}>docs page</a> links each guide. Common questions are
					answered in the <a href="/faq" class={link}>FAQ</a>.
				</dd>
			</div>
		</dl>
		<p class="mt-8 text-fine text-brand/75">
			Editmamei is an independent product, not affiliated with Adobe.
		</p>
	</div>
</section>
