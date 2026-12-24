<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import {
		GITHUB_REPO_URL,
		GITHUB_SECURITY_ADVISORY_URL,
		GITHUB_SECURITY_POLICY_URL
	} from '#lib/links.ts';

	const link = 'font-semibold text-brand underline underline-offset-4';
	const code = 'rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine';
</script>

<Seo
	title="Security, and how to report an issue · Editmamei"
	description="What Editmamei runs on your computer, what it sends and to whom, how updates are checked, and how to report a security issue privately."
	path="/security"
/>

<PageHero
	narrow
	title="Security"
	lede="What Editmamei runs on your computer, what it sends, and how to report a security issue privately."
/>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem] text-copy text-brand/85">
		<h2 class="text-card font-bold text-brand">What runs on your computer</h2>
		<p class="mt-3">
			Editmamei Desktop and Editmamei Engine run on your computer and drive Photoshop, GIMP or
			PhotoCraft there. We don't receive your photos to edit them. Editmamei Connect and Editmamei
			Chat work differently: you upload a photo, and our server edits it.
		</p>
		<p class="mt-3">
			The software has the same access to your files as any other program you run. With Pro, your AI
			can also write and run its own scripts in Photoshop and PhotoCraft. That is on by default. To
			turn it off, run
			<code class={code}>npx -y editmamei config set automation.allow_execute_script false</code>.
		</p>

		<h2 class="mt-12 text-card font-bold text-brand">What Desktop and the engine send</h2>
		<ul class="mt-3 grid list-disc gap-3 pl-5">
			<li>
				<strong>To the AI you choose:</strong> previews of your photo, and details such as layer names,
				file paths and photo metadata. If that AI is a cloud service, they leave your computer. You can
				turn previews off.
			</li>
			<li>
				<strong>To us, usage statistics:</strong> which tools ran, whether they worked, and version numbers,
				with a random install ID. Never your photos, prompts or file paths. They are on by default, and
				you can turn them off.
			</li>
			<li>
				<strong>To us, only if you choose:</strong> extra error detail, which can include a layer name,
				and problem reports, which go when you press Send. If you pick Editmamei AI for the chat, your
				conversation and previews go to our server too.
			</li>
			<li>
				<strong>If you have Pro:</strong> your license key goes to our licensing provider and to our download
				service. The licensing provider also gets a scrambled ID for your computer.
			</li>
			<li>
				<strong>Updates and downloads:</strong> a check for new versions, and files that some Pro tools
				need the first time, such as fonts. These carry no install ID and nothing about your photos.
			</li>
		</ul>
		<p class="mt-4">
			Offline mode turns off the statistics, the error detail and the update checks. The
			<a href="/privacy#desktop" class={link}>privacy policy</a> has the full list.
		</p>

		<h2 class="mt-12 text-card font-bold text-brand">Signatures and source code</h2>
		<ul class="mt-3 grid list-disc gap-3 pl-5">
			<li>
				The Pro add-on and Desktop's own updates must carry our signature, or they are refused.
			</li>
			<li>
				Since version 1.0, each release of the <code class={code}>editmamei</code> npm package carries
				a signed record of the public source code it was built from.
			</li>
			<li>
				The source code of Editmamei Community is
				<a href={GITHUB_REPO_URL} rel="noopener noreferrer" class={link}>public on GitHub</a>.
			</li>
		</ul>

		<h2 class="mt-12 text-card font-bold text-brand">Reporting a security issue</h2>
		<p class="mt-3">
			Where a report goes depends on what it's about. Whichever it is, please report it privately,
			not in a public issue.
		</p>

		<h3 class="mt-8 font-bold text-brand">Editmamei Engine</h3>
		<p class="mt-3">
			For a vulnerability in the <code class={code}>editmamei</code> npm package (the CLI and the MCP
			server you install), the full policy lives on GitHub: scope, what to include, and our response timelines.
			The preferred channel is a private security advisory, which keeps your report confidential while
			we work on a fix. You'll get an acknowledgment within a few business days.
		</p>
		<ul class="mt-4 grid gap-2">
			<li>
				<a href={GITHUB_SECURITY_ADVISORY_URL} rel="noopener noreferrer" class={link}
					>Report a vulnerability privately</a
				>
				(preferred)
			</li>
			<li>
				Read the
				<a href={GITHUB_SECURITY_POLICY_URL} rel="noopener noreferrer" class={link}
					>security policy</a
				>
				on GitHub.
			</li>
		</ul>
		<p class="mt-4">
			Please don't open a public GitHub issue for a security bug. The tracker is public, so the
			report would be too.
		</p>

		<h3 class="mt-8 font-bold text-brand">Editmamei Connect</h3>
		<p class="mt-3">
			For an issue in Editmamei Connect at connect.editmamei.com, its sign-in or the files it
			handles, email
			<a href="mailto:security@editmamei.com" class={link}>security@editmamei.com</a>.
		</p>

		<h3 class="mt-8 font-bold text-brand">This website</h3>
		<p class="mt-3">
			For an issue in editmamei.com itself or its hosting, email
			<a href="mailto:security@editmamei.com" class={link}>security@editmamei.com</a>. A PGP key is
			available on request.
		</p>
	</div>
</section>
