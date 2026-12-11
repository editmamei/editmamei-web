<script lang="ts">
	import { onMount } from 'svelte';
	import CommandLine from '#lib/components/CommandLine.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { tabKeydown } from '#lib/tabs.ts';
	import {
		CONNECT_URL,
		CURSOR_INSTALL_URL,
		DESKTOP_INSTALL_PS1_URL,
		DESKTOP_INSTALL_SH_URL,
		DESKTOP_INSTALL_UNIX,
		DESKTOP_INSTALL_WINDOWS,
		DESKTOP_NOTICES_URL,
		GITHUB_DESKTOP_NIX_URL,
		GITHUB_INSTALLATION_DOCS_URL,
		GITHUB_TROUBLESHOOTING_DOCS_URL,
		MCPB_DOWNLOAD_URL,
		RELEASES_URL,
		VSCODE_INSTALL_URL
	} from '#lib/links.ts';

	// npm leads; the one-line installers follow, one tab per system. The page is
	// prerendered with Windows open; in the browser it opens the visitor's own
	// system. Every tab is in the page, so a visitor can pick another and search
	// engines read them all.
	type Os = 'windows' | 'mac' | 'linux';
	const tabs: { id: Os; label: string }[] = [
		{ id: 'windows', label: 'Windows' },
		{ id: 'mac', label: 'Mac' },
		{ id: 'linux', label: 'Linux' }
	];
	let os = $state<Os>('windows');
	let phone = $state(false);

	onMount(() => {
		const ua = navigator.userAgent;
		const platform =
			(navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
				?.platform ?? navigator.platform;
		phone = /Android|iPhone|iPad|iPod/i.test(ua);
		if (/Mac/i.test(platform) && !phone) os = 'mac';
		else if (/Linux|X11/i.test(platform) && !/Android/i.test(ua)) os = 'linux';
	});

	const code = 'rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]';
	const link = 'font-semibold text-brand underline underline-offset-2';
	const button =
		'mt-4 inline-flex min-h-12 items-center rounded-2xl bg-brand px-6 text-[16px] font-bold text-white transition-colors hover:bg-brand-light';
	const CLAUDE_CODE_CMD = 'claude mcp add --scope user editmamei -- npx -y editmamei';
</script>

<Seo
	title="Download Editmamei Desktop for Windows, Mac and Linux"
	description="Install Editmamei Desktop with npm, or with one line in PowerShell or Terminal, on Windows, Mac or Linux. Free, and it sets up your AI apps."
	path="/desktop/download"
/>

<PageHero
	crumbs={[{ label: 'Editmamei Desktop', href: '/desktop' }, { label: 'Download' }]}
	eyebrow="Download"
	title="Get Editmamei Desktop"
	lede="Free for Windows, Mac and Linux. One line installs it and sets up your AI apps."
/>

<section class="bg-paper px-4 py-14 md:py-20">
	<div class="mx-auto max-w-3xl text-[16px] leading-relaxed text-neutral-700">
		{#if phone}
			<p class="mb-10 rounded-2xl bg-sage px-5 py-4 text-brand">
				Editmamei Desktop runs on a computer. On your phone, <a href={CONNECT_URL} class={link}
					>Editmamei Connect</a
				> edits photos with nothing to install.
			</p>
		{/if}

		<h2 id="npm" class="scroll-mt-20 text-2xl font-bold tracking-[-0.02em] text-brand">
			Install with npm
		</h2>
		<p class="mt-3">
			With Node.js 22 or later, run this in a terminal and press Enter at the question.
		</p>
		<div class="mt-4">
			<CommandLine command="npx -y editmamei install" trackAs="download-npm-copied" />
		</div>

		<h2 id="one-line" class="mt-14 scroll-mt-20 text-2xl font-bold tracking-[-0.02em] text-brand">
			Or install with one line
		</h2>
		<p class="mt-3">No Node.js? These need nothing else. Pick your computer:</p>

		<div
			class="mt-5 flex flex-wrap gap-2 rounded-2xl bg-white p-1.5 ring-1 ring-brand/10"
			role="tablist"
			aria-label="Your computer"
		>
			{#each tabs as t (t.id)}
				<button
					type="button"
					role="tab"
					id="tab-{t.id}"
					aria-selected={os === t.id}
					aria-controls="panel-{t.id}"
					tabindex={os === t.id ? 0 : -1}
					onclick={() => (os = t.id)}
					onkeydown={(e) => tabKeydown(e, (i) => (os = tabs[i].id))}
					class="min-h-11 flex-1 rounded-xl px-4 text-[15px] font-bold transition-colors {os ===
					t.id
						? 'bg-brand text-white'
						: 'text-brand hover:bg-paper'}">{t.label}</button
				>
			{/each}
		</div>

		<div id="panel-windows" role="tabpanel" aria-labelledby="tab-windows" hidden={os !== 'windows'}>
			<p class="mt-6">
				Windows 10 or 11: click Start, type <strong class="text-brand">PowerShell</strong>, press
				Enter, then paste this line and press Enter.
			</p>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_WINDOWS} trackAs="download-windows-copied" />
			</div>
		</div>

		<div id="panel-mac" role="tabpanel" aria-labelledby="tab-mac" hidden={os !== 'mac'}>
			<p class="mt-6">
				macOS 13.5 or later: press Command-Space, type <strong class="text-brand">Terminal</strong>,
				press Enter, then paste this line and press Enter.
			</p>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_UNIX} trackAs="download-mac-copied" />
			</div>
		</div>

		<div id="panel-linux" role="tabpanel" aria-labelledby="tab-linux" hidden={os !== 'linux'}>
			<p class="mt-6">
				Ubuntu 22.04+, Debian 12+ or recent Fedora: open a terminal, paste this line and press
				Enter. It asks for your password to install the package.
			</p>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_UNIX} trackAs="download-linux-copied" />
			</div>
			<p class="mt-4 text-[15px] text-neutral-600">
				Linux edits with GIMP 3.2 or later:
				<code class={code}>flatpak install flathub org.gimp.GIMP</code>.
			</p>
		</div>

		<h2 class="mt-14 text-2xl font-bold tracking-[-0.02em] text-brand">Then</h2>
		<p class="mt-3">
			Open Photoshop 2026 or later, or GIMP 3.2. In the app, add an AI key under Settings → AI
			providers, or connect Claude Desktop, Claude Code or Cursor under Settings → AI apps. Have
			Pro? Enter your key under Settings → Plan and license.
		</p>

		<!-- The engine's update notice links to this page, so its update steps stay here. -->
		<div id="engine" class="mt-16 scroll-mt-20 rounded-[22px] bg-cream p-7 md:p-9">
			<p class="lp-eyebrow text-terracotta-ink">Editmamei Engine</p>
			<h2 class="mt-2 text-2xl font-bold tracking-[-0.02em] text-brand">Just the engine</h2>
			<p class="mt-3">
				Already working in an AI app? Add only the engine to it. The same steps update it.
			</p>
			<h3 class="mt-7 text-lg font-bold text-brand">Claude Desktop</h3>
			<p class="mt-2">
				Download the extension, then install it under Settings → Desktop app → Manage (next to
				Extensions) → Advanced settings → Install Extension…, and restart Claude Desktop.
			</p>
			<a href={MCPB_DOWNLOAD_URL} data-track="download-page-mcpb-clicked" class={button}
				>Download editmamei.mcpb</a
			>

			<h3 class="mt-8 text-lg font-bold text-brand">Cursor or VS Code</h3>
			<p class="mt-2">One click adds it. The app asks first, and needs Node.js 22 or later.</p>
			<div class="flex flex-wrap gap-x-3">
				<a
					href={CURSOR_INSTALL_URL}
					target="_blank"
					rel="noopener"
					data-track="download-page-cursor-clicked"
					class={button}>Add to Cursor</a
				>
				<a
					href={VSCODE_INSTALL_URL}
					target="_blank"
					rel="noopener"
					data-track="download-page-vscode-clicked"
					class={button}>Add to VS Code</a
				>
			</div>

			<h3 class="mt-8 text-lg font-bold text-brand">Claude Code</h3>
			<div class="mt-3">
				<CommandLine command={CLAUDE_CODE_CMD} trackAs="download-claude-code-copied" />
			</div>

			<h3 class="mt-8 text-lg font-bold text-brand">Any other AI app</h3>
			<p class="mt-2">
				With Node.js 22 or later, this finds the AI apps on your computer, ChatGPT and Codex
				included, and adds the engine to each one. Then restart them.
			</p>
			<div class="mt-3">
				<CommandLine command="npx -y editmamei install" trackAs="download-engine-npm-copied" />
			</div>

			<p class="mt-8 text-[15px] text-neutral-600">
				Updating? Apps that run <code class={code}>npx -y editmamei</code> pick up each new version
				when they restart. For Claude Desktop, install the new <code class={code}>.mcpb</code> the same
				way.
			</p>
		</div>

		<h2 class="mt-16 text-xl font-bold tracking-[-0.02em] text-brand">More details</h2>
		<div class="mt-4 divide-y divide-brand/10 border-y border-brand/10 text-[15px]">
			<details class="group py-4">
				<summary class="cursor-pointer font-bold text-brand">What the install line runs</summary>
				<div class="mt-3 space-y-3">
					<p>
						Both installs check the download against Editmamei's signing key before anything runs.
						Read <a href={DESKTOP_INSTALL_PS1_URL} class={link}>install.ps1</a> and
						<a href={DESKTOP_INSTALL_SH_URL} class={link}>install.sh</a>, and only paste commands
						you got from this page. Set <code class={code}>EDITMAMEI_OFFLINE=1</code> before the line
						to start the app with usage statistics, diagnostics and update checks off; you can change
						that later in Settings → General.
					</p>
					<p>
						Installing over an older version on Windows? Close Claude, Cursor and other AI apps
						first. Already have the Editmamei engine? The npm question keeps it unless you pick
						Desktop, or run <code class={code}>npx -y editmamei install --desktop</code>.
					</p>
				</div>
			</details>
			<details class="group py-4">
				<summary class="cursor-pointer font-bold text-brand">Requirements and known limits</summary>
				<ul class="mt-3 list-disc space-y-3 pl-5">
					<li>
						About 200 MB once installed on Windows, and 260 MB on a Mac or Linux. The app brings its
						own copy of Node.js, so it doesn't depend on anything already on your computer.
					</li>
					<li>
						On a Windows PC with Smart App Control turned on, Windows blocks apps that aren't
						signed, so Editmamei Desktop can't run there yet.
					</li>
					<li>
						There is no Photoshop for Linux, and most distributions ship a GIMP older than 3.2.
						Claude Desktop has no Linux version either: use the app's own chat, Claude Code or
						Cursor.
					</li>
					<li>
						On NixOS, the app comes as a Nix package with GIMP from nixpkgs. The
						<a href={GITHUB_DESKTOP_NIX_URL} rel="noopener" class={link}>Nix package notes</a> cover installing
						it, and updates go through Nix.
					</li>
					<li>
						Open-source packages in the app and their licenses are in the
						<a href={DESKTOP_NOTICES_URL} class={link}>third-party notices</a>. What the app sends,
						and to whom, is on the <a href="/privacy" class={link}>privacy page</a>.
					</li>
				</ul>
			</details>
			<details class="group py-4">
				<summary class="cursor-pointer font-bold text-brand">Updating the engine on its own</summary
				>
				<div class="mt-3 space-y-3">
					<p>
						For the <code class={code}>.mcpb</code>, install the new one the same way: your settings
						are kept, and if you use Pro, check the license key field is still filled in afterwards.
						If you installed globally with npm, run
						<code class={code}>npm install -g editmamei@latest</code> and restart your AI app.
					</p>
					<p>
						The <a href={GITHUB_INSTALLATION_DOCS_URL} rel="noopener" class={link}
							>installation guide</a
						>
						covers adding the engine to an app by hand, the
						<a href={RELEASES_URL} rel="noopener" class={link}>releases page</a> has release notes
						and earlier versions, and the
						<a href={GITHUB_TROUBLESHOOTING_DOCS_URL} rel="noopener" class={link}
							>troubleshooting guide</a
						> helps when something stops working after an update.
					</p>
				</div>
			</details>
			<details class="group py-4">
				<summary class="cursor-pointer font-bold text-brand">Removing it</summary>
				<ul class="mt-3 list-disc space-y-3 pl-5">
					<li>
						<strong class="text-brand">Windows:</strong> Settings → Apps → Editmamei Desktop → Uninstall.
						Your AI apps get back the setup they had before.
					</li>
					<li>
						<strong class="text-brand">Mac:</strong> in the app, Settings → AI apps → Stop using Editmamei
						Desktop. Then drag the app from Applications to the Trash.
					</li>
					<li>
						<strong class="text-brand">Linux:</strong> in the app, Settings → AI apps → Stop using
						Editmamei Desktop. Then <code class={code}>sudo apt remove editmamei-desktop</code>
						(Ubuntu, Debian) or <code class={code}>sudo dnf remove editmamei-desktop</code> (Fedora).
					</li>
					<li>
						<strong class="text-brand">NixOS:</strong> in the app, Settings → AI apps → Stop using
						Editmamei Desktop. Then <code class={code}>nix profile remove editmamei-desktop</code>.
					</li>
				</ul>
			</details>
		</div>
	</div>
</section>
