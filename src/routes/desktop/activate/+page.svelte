<script lang="ts">
	import CommandLine from '#lib/components/CommandLine.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { PRO_FEATURES } from '#lib/content/pro-features.ts';
	import {
		CONNECT_PRO_URL,
		CUSTOMER_PORTAL_URL,
		GITHUB_PRO_TROUBLESHOOTING_URL
	} from '#lib/links.ts';

	const code = 'rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine';
	const link = 'font-semibold text-brand underline underline-offset-4';
</script>

<Seo
	title="Activate Editmamei Pro with your license key"
	description="Find your Editmamei Pro key and enter it in the Editmamei app, in Claude Desktop, or with one command. Your Pro tools appear."
	path="/desktop/activate"
/>

<PageHero
	narrow
	crumbs={[{ label: 'Editmamei Desktop', href: '/desktop' }, { label: 'Activate Pro' }]}
	title="Activate your Pro license"
	lede="Thanks for going Pro. In Editmamei Desktop, sign in with the email you bought it with and Pro turns on. Everywhere else, use your license key."
>
	<p class="max-w-[40em] text-copy text-brand/85">
		Already subscribed and just need to manage it?
		<a
			href={CONNECT_PRO_URL}
			data-track="activate-portal-clicked"
			class="font-semibold text-brand underline underline-offset-4">Open Pro in your account</a
		>
		to see your key and receipts, cancel, or get to your card and your computers. Sign in with the email
		you bought it with; no password needed. No account? Our payment partner Polar has the same in its
		<a
			href={CUSTOMER_PORTAL_URL}
			rel="noopener"
			class="font-semibold text-brand underline underline-offset-4">customer portal</a
		>.
	</p>
</PageHero>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<ol class="mx-auto grid max-w-[47rem] gap-5">
		<li class="bg-white p-6 md:p-7">
			<div class="flex items-start gap-4">
				<span
					class="grid size-8 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
					>1</span
				>
				<div class="min-w-0">
					<h2 class="text-card font-bold text-brand">Find your license key</h2>
					<p class="mt-2 text-copy text-brand/85">
						Using Editmamei Desktop? You don’t need the key, so go to step 2.
					</p>
					<p class="mt-2 text-copy text-brand/85">
						It’s in your purchase confirmation email, and any time in your
						<a href={CONNECT_PRO_URL} class={link}>account</a>
						(sign in with your purchase email). It looks like
						<code class={code}>XXXX-XXXX-…</code>.
					</p>
				</div>
			</div>
		</li>

		<li class="bg-white p-6 md:p-7">
			<div class="flex items-start gap-4">
				<span
					class="grid size-8 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
					>2</span
				>
				<div class="min-w-0 flex-1">
					<h2 class="text-card font-bold text-brand">Turn on Pro</h2>
					<p class="mt-2 text-copy text-brand/85">Pick where you use Editmamei.</p>
					<div class="mt-5 grid gap-4">
						<div class="min-w-0 rounded-2xl bg-accent p-5">
							<h3 class="font-bold text-brand">Editmamei Desktop</h3>
							<p class="mt-2 text-copy">
								On the <strong>Account</strong> page, sign in with the email you bought Pro with.
								Pro turns on by itself. You can also paste your key under
								<strong>Settings → Plan and license</strong>.
							</p>
						</div>
						<div class="min-w-0 rounded-2xl bg-paper p-5">
							<h3 class="font-bold text-brand">Claude Code, Cursor, VS Code and other apps</h3>
							<p class="mt-2 text-copy text-brand/85">Run this in your terminal:</p>
							<div class="mt-3">
								<CommandLine
									command="npx -y editmamei activate YOUR-KEY"
									trackAs="activate-command-copied"
								/>
							</div>
							<p class="mt-3 text-copy text-brand/85">
								Then restart your AI app. Check any time with <code class={code}
									>npx -y editmamei license</code
								>.
							</p>
						</div>
						<div class="min-w-0 rounded-2xl bg-paper p-5">
							<h3 class="font-bold text-brand">The Claude Desktop extension</h3>
							<p class="mt-2 text-copy text-brand/85">
								No terminal needed. Open <strong class="text-brand"
									>Settings → Desktop app → Manage (next to Extensions) → Editmamei</strong
								>, paste your key into the <strong class="text-brand">Pro license key</strong> field,
								and save. Then quit and reopen Claude Desktop so it picks up the key.
							</p>
						</div>
					</div>
				</div>
			</div>
		</li>

		<li class="bg-white p-6 md:p-7">
			<div class="flex items-start gap-4">
				<span
					class="grid size-8 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent"
					>3</span
				>
				<div class="min-w-0">
					<h2 class="text-card font-bold text-brand">Confirm Pro is on</h2>
					<p class="mt-2 text-copy text-brand/85">
						In Editmamei Desktop, the plan at the bottom left changes to Pro. In another AI app,
						restart it and the Pro tools appear:
					</p>
					<ul class="mt-3 grid gap-1.5 text-copy text-brand/85 sm:grid-cols-2">
						{#each PRO_FEATURES as feature (feature.title)}
							<li class="flex gap-2.5">
								<span aria-hidden="true" class="mt-2.5 size-1.5 flex-none rounded-full bg-brand"
								></span>{feature.title}
							</li>
						{/each}
					</ul>
					<p class="mt-3 text-copy text-brand/85">
						Not there yet? Check the key, and that you fully restarted the app.
					</p>
				</div>
			</div>
		</li>
	</ol>

	<div class="mx-auto mt-14 max-w-[47rem]">
		<h2 class="text-card font-bold text-brand">Good to know</h2>
		<dl class="mt-5 divide-y divide-brand/20 border-y border-brand/20 text-copy">
			<div class="py-5">
				<dt class="font-bold text-brand">Two devices per license</dt>
				<dd class="mt-1.5 leading-relaxed text-brand/85">
					Activate a second computer the same way. To switch, choose Deactivate this computer under
					Settings → Plan and license in the app, or run <code class={code}
						>npx -y editmamei deactivate</code
					>
					on the old one, or remove it in your
					<a href={CONNECT_PRO_URL} class={link}>account</a> if you no longer have it.
				</dd>
			</div>
			<div class="py-5">
				<dt class="font-bold text-brand">Works offline</dt>
				<dd class="mt-1.5 leading-relaxed text-brand/85">
					Pro checks its license about once a day and keeps working for seven days without a
					connection.
				</dd>
			</div>
			<div class="py-5">
				<dt class="font-bold text-brand">It never locks you out</dt>
				<dd class="mt-1.5 leading-relaxed text-brand/85">
					If a subscription lapses, Editmamei keeps running as the free Community edition, and your
					work and settings are untouched. Renew, restart your AI app, and Pro switches back on.
				</dd>
			</div>
		</dl>
		<p class="mt-8 text-copy text-brand/85">
			Stuck? If Pro isn’t unlocking, the
			<a href={GITHUB_PRO_TROUBLESHOOTING_URL} rel="noopener" class={link}>troubleshooting guide</a>
			walks through it step by step. Still stuck? <a href="/contact" class={link}>Get in touch</a> and
			we’ll sort it out.
		</p>
	</div>
</section>
