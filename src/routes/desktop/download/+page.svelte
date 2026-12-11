<script lang="ts">
	import { onMount } from 'svelte';
	import CommandLine from '#lib/components/CommandLine.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { tabKeydown } from '#lib/tabs.ts';
	import {
		CONNECT_URL,
		DESKTOP_INSTALL_PS1_URL,
		DESKTOP_INSTALL_SH_URL,
		DESKTOP_INSTALL_UNIX,
		DESKTOP_INSTALL_WINDOWS,
		DESKTOP_NOTICES_URL,
		GITHUB_DESKTOP_NIX_URL,
		GITHUB_INSTALLATION_DOCS_URL,
		GITHUB_TROUBLESHOOTING_DOCS_URL,
		MCPB_DOWNLOAD_URL,
		RELEASES_URL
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
	lede="Free for Windows, Mac and Linux. Install it with one npm command, or with one line in PowerShell or Terminal if you don't have Node.js. Both check the download before anything runs."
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
			Works on Windows, Mac and Linux with Node.js 22 or later. Run it in a terminal and press Enter
			at the question to install Editmamei Desktop. It checks the download against Editmamei's
			signing key before anything runs.
		</p>
		<div class="mt-4">
			<CommandLine command="npx -y editmamei install" trackAs="download-npm-copied" />
		</div>
		<p class="mt-3 text-[15px] text-neutral-600">
			Already have the Editmamei engine on this computer? The question then keeps the engine unless
			you pick Desktop, or run <code class={code}>npx -y editmamei install --desktop</code>.
		</p>

		<h2 id="one-line" class="mt-16 scroll-mt-20 text-2xl font-bold tracking-[-0.02em] text-brand">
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
			<h3 class="mt-8 text-xl font-bold tracking-[-0.02em] text-brand">
				Windows 10 or 11 (64-bit)
			</h3>
			<ol class="mt-4 list-decimal space-y-2 pl-5">
				<li>
					Open PowerShell: click Start, type <strong class="text-brand">PowerShell</strong> and press
					Enter. A normal window is right; you don't need "Run as administrator".
				</li>
				<li>Paste this line and press Enter:</li>
			</ol>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_WINDOWS} trackAs="download-windows-copied" />
			</div>
			<p class="mt-4 text-[15px] text-neutral-600">
				It installs Editmamei Desktop and opens it. Installing over an older version? Close Claude,
				Cursor and other AI apps first.
			</p>
		</div>

		<div id="panel-mac" role="tabpanel" aria-labelledby="tab-mac" hidden={os !== 'mac'}>
			<h3 class="mt-8 text-xl font-bold tracking-[-0.02em] text-brand">
				Mac, Apple Silicon or Intel
			</h3>
			<ol class="mt-4 list-decimal space-y-2 pl-5">
				<li>
					Open Terminal: press Command-Space, type <strong class="text-brand">Terminal</strong> and press
					Enter.
				</li>
				<li>Paste this line and press Enter:</li>
			</ol>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_UNIX} trackAs="download-mac-copied" />
			</div>
			<p class="mt-4 text-[15px] text-neutral-600">
				It picks the right version for your Mac, installs Editmamei Desktop and opens it. Needs
				macOS 13.5 or later.
			</p>
		</div>

		<div id="panel-linux" role="tabpanel" aria-labelledby="tab-linux" hidden={os !== 'linux'}>
			<h3 class="mt-8 text-xl font-bold tracking-[-0.02em] text-brand">
				Linux: Ubuntu 22.04+, Debian 12+ or recent Fedora
			</h3>
			<ol class="mt-4 list-decimal space-y-2 pl-5">
				<li>Open a terminal.</li>
				<li>Paste this line and press Enter. It asks for your password to install the package.</li>
			</ol>
			<div class="mt-4">
				<CommandLine command={DESKTOP_INSTALL_UNIX} trackAs="download-linux-copied" />
			</div>
			<p class="mt-4 text-[15px] text-neutral-600">
				It picks the right package for your system, x86-64 or ARM64. Then open Editmamei Desktop
				from your apps.
			</p>
			<p class="mt-4 rounded-2xl bg-cream px-5 py-4 text-[15px]">
				<strong class="text-brand">Linux edits with GIMP 3.2 or later.</strong> There is no
				Photoshop for Linux, and most distributions still ship an older GIMP the app can't use.
				Install the current GIMP from Flathub:
				<code class={code}>flatpak install flathub org.gimp.GIMP</code>.
			</p>
			<p class="mt-4 text-[15px] text-neutral-600">
				<strong class="text-brand">On NixOS?</strong> The same app comes as a Nix package, on x86-64
				and ARM64, with GIMP from nixpkgs. The
				<a href={GITHUB_DESKTOP_NIX_URL} rel="noopener" class={link}>Nix package notes</a> cover installing
				it to your profile or as an overlay in your system configuration. Update it through Nix rather
				than the app's own update check.
			</p>
		</div>

		<p class="mt-8 text-[15px] text-neutral-600">
			Want to see what it runs first? Read <a href={DESKTOP_INSTALL_PS1_URL} class={link}
				>install.ps1</a
			>
			and <a href={DESKTOP_INSTALL_SH_URL} class={link}>install.sh</a>. Only paste commands you got
			from this page. Both read one option: set <code class={code}>EDITMAMEI_OFFLINE=1</code> before the
			line to start the app with usage statistics, diagnostics and update checks off. You can change that
			later in Settings → General.
		</p>

		<h2 class="mt-16 text-2xl font-bold tracking-[-0.02em] text-brand">Once it's open</h2>
		<ul class="mt-4 space-y-3">
			<li>
				<strong class="text-brand">Your editor:</strong> open Photoshop 2026 or later, or GIMP 3.2. The
				app's Home page shows when it's connected.
			</li>
			<li>
				<strong class="text-brand">The app's chat:</strong> in Settings → AI providers, add a key from
				Anthropic, OpenAI, Google Gemini or OpenRouter, or use Ollama on your own computer.
			</li>
			<li>
				<strong class="text-brand">Claude Desktop, Claude Code or Cursor:</strong> Settings → AI apps
				sets them up to edit through the app.
			</li>
			<li>
				<strong class="text-brand">Pro:</strong> enter your license key in Settings → Plan and
				license.
				<a href="/desktop/pricing" class={link}>See Pro</a>.
			</li>
		</ul>

		<h2 class="mt-16 text-2xl font-bold tracking-[-0.02em] text-brand">Good to know</h2>
		<ul class="mt-4 list-disc space-y-3 pl-5">
			<li>
				About 200 MB once installed on Windows, and 260 MB on a Mac or Linux. The app brings its own
				copy of Node.js, which the Editmamei engine runs on, so it doesn't depend on anything
				already on your computer.
			</li>
			<li>
				On a Windows PC with Smart App Control turned on, Windows blocks apps that aren't signed, so
				Editmamei Desktop can't run there yet.
			</li>
			<li>
				Claude Desktop has no Linux version. On Linux, use the app's own chat, Claude Code or
				Cursor.
			</li>
			<li>
				Open-source packages in the app and their licenses are in the <a
					href={DESKTOP_NOTICES_URL}
					class={link}>third-party notices</a
				>. What the app sends, and to whom, is on the
				<a href="/privacy" class={link}>privacy page</a>.
			</li>
		</ul>

		<h2 class="mt-16 text-2xl font-bold tracking-[-0.02em] text-brand">Removing it</h2>
		<ul class="mt-4 list-disc space-y-3 pl-5">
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
				Editmamei Desktop. Then <code class={code}>sudo apt remove editmamei-desktop</code> (Ubuntu,
				Debian) or <code class={code}>sudo dnf remove editmamei-desktop</code> (Fedora).
			</li>
			<li>
				<strong class="text-brand">NixOS:</strong> in the app, Settings → AI apps → Stop using
				Editmamei Desktop. Then <code class={code}>nix profile remove editmamei-desktop</code>.
			</li>
		</ul>

		<!-- The engine's update notice links to this page, so its update steps stay here. -->
		<div id="engine" class="mt-20 scroll-mt-20 rounded-[22px] bg-cream p-7 md:p-9">
			<p class="lp-eyebrow text-terracotta-ink">Editmamei Engine</p>
			<h2 class="mt-2 text-2xl font-bold tracking-[-0.02em] text-brand">Just the engine</h2>
			<p class="mt-3">
				If you already work in an AI app and only need the engine, install it into that app one of
				these ways. The same steps update it when the engine tells you a new version is out. The app
				above comes with its own engine and keeps it up to date by itself.
			</p>
			<h3 class="mt-7 text-lg font-bold text-brand">Claude Desktop extension (.mcpb)</h3>
			<p class="mt-2">
				Download the <code class={code}>.mcpb</code> and install it under
				<strong class="font-semibold text-brand"
					>Settings → Desktop app → Manage (next to Extensions) → Advanced settings → Install
					Extension…</strong
				>, then restart Claude Desktop. To update, install the new one the same way: your settings
				are kept, and if you use Pro, check the license key field is still filled in afterwards.
			</p>
			<a
				href={MCPB_DOWNLOAD_URL}
				data-track="download-page-mcpb-clicked"
				class="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-brand px-6 text-[16px] font-bold text-white transition-colors hover:bg-brand-light"
				>Download editmamei.mcpb</a
			>
			<h3 class="mt-7 text-lg font-bold text-brand">Claude Code, Cursor and other MCP apps</h3>
			<p class="mt-2">
				With Node.js 22 or later, run <code class={code}>npx -y editmamei install</code>. It finds
				the AI apps on your computer, adds the engine to each one, and you restart them. The
				<a href={GITHUB_INSTALLATION_DOCS_URL} rel="noopener" class={link}>installation guide</a>
				covers adding it to an app by hand.
			</p>
			<p class="mt-2">
				To update, there is usually nothing to do: an AI app that runs
				<code class={code}>npx -y editmamei</code> fetches the latest version each time it starts,
				so restarting it is enough. If you installed globally with npm, run
				<code class={code}>npm install -g editmamei@latest</code> and restart your AI app.
			</p>
			<p class="mt-5 text-[15px] text-neutral-600">
				Release notes and earlier versions are on the
				<a href={RELEASES_URL} rel="noopener" class={link}>releases page</a>. Something not working
				after an update? See the
				<a href={GITHUB_TROUBLESHOOTING_DOCS_URL} rel="noopener" class={link}
					>troubleshooting guide</a
				>.
			</p>
		</div>
	</div>
</section>
