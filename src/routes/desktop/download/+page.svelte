<script lang="ts">
	import { onMount, tick } from 'svelte';
	import SendLinkButton from '#lib/components/SendLinkButton.svelte';
	import CommandLine from '#lib/components/CommandLine.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { tabKeydown } from '#lib/tabs.ts';
	import {
		CHAT_URL,
		CURSOR_INSTALL_URL,
		DESKTOP_INSTALL_PS1_URL,
		DESKTOP_INSTALL_SH_URL,
		DESKTOP_INSTALL_UNIX,
		DESKTOP_INSTALL_WINDOWS,
		DESKTOP_NOTICES_URL,
		GITHUB_DESKTOP_NIX_URL,
		GITHUB_INSTALLATION_DOCS_URL,
		GITHUB_REPO_URL,
		GITHUB_TROUBLESHOOTING_DOCS_URL,
		INSTALL_SHORT_URL,
		MCPB_DOWNLOAD_URL,
		PHOTOCRAFT_RELEASES_URL,
		RELEASES_URL,
		TRY_CONNECT_HREF,
		VSCODE_INSTALL_URL
	} from '#lib/links.ts';
	import { outline, stepNumber, tab, tabOff, tabOn } from '#lib/ui.ts';

	// One job: get the visitor the one line for their own computer. The page is
	// prerendered with Windows open; in the browser it opens the visitor's own
	// system. Every panel is in the page, so a visitor can pick another and search
	// engines read them all. npm, the engine on its own and the details come after.
	type Os = 'windows' | 'mac' | 'linux';
	const systems: {
		id: Os;
		label: string;
		open: string;
		how: string;
		type: string;
		then: string;
		command: string;
		trackAs: string;
	}[] = [
		{
			id: 'windows',
			label: 'Windows',
			open: 'Open PowerShell',
			how: 'Click Start, type',
			type: 'PowerShell',
			then: 'and press Enter.',
			command: DESKTOP_INSTALL_WINDOWS,
			trackAs: 'download-windows-copied'
		},
		{
			id: 'mac',
			label: 'Mac',
			open: 'Open Terminal',
			how: 'Press Command and Space, type',
			type: 'Terminal',
			then: 'and press Return.',
			command: DESKTOP_INSTALL_UNIX,
			trackAs: 'download-mac-copied'
		},
		{
			id: 'linux',
			label: 'Linux',
			open: 'Open a terminal',
			how: 'The line asks for your password, to install the package.',
			type: '',
			then: '',
			command: DESKTOP_INSTALL_UNIX,
			trackAs: 'download-linux-copied'
		}
	];
	let os = $state<Os>('windows');

	const apps = [
		{ id: 'claude-desktop', label: 'Claude Desktop' },
		{ id: 'editors', label: 'Cursor or VS Code' },
		{ id: 'claude-code', label: 'Claude Code' },
		{ id: 'other', label: 'Another app' }
	] as const;
	let app = $state<(typeof apps)[number]['id']>('claude-desktop');

	// On a phone or tablet the steps are no use, so the page offers a link to send
	// to a computer, and Connect. Styles choose between them (see below), so the
	// right one is there from the first paint. A link to one section shows the steps.
	let showSteps = $state(false);

	/** The button goes away once pressed, so focus moves on to the steps it opened. */
	async function revealSteps() {
		showSteps = true;
		await tick();
		document.getElementById(`tab-${os}`)?.focus();
	}

	/** Opens what an address like #npm points at: the folded detail, an app’s tab, and on a phone the steps. */
	async function openTarget() {
		const id = location.hash.slice(1);
		if (!id) return;
		const target = document.getElementById(id);
		if (!target?.closest('.for-computer')) return;
		showSteps = true;
		// The steps for one AI app, which its tab opens.
		app = apps.find((a) => id === `app-panel-${a.id}`)?.id ?? app;
		if (target instanceof HTMLDetailsElement) target.open = true;
		await tick();
		(target.closest('#engine') ?? target).scrollIntoView();
	}

	onMount(() => {
		const ua = navigator.userAgent;
		const platform =
			(navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
				?.platform ?? navigator.platform;
		if (/Mac/i.test(platform)) os = 'mac';
		else if (/Linux|X11/i.test(platform) && !/Android/i.test(ua)) os = 'linux';
		openTarget();
	});

	const code = 'rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine';
	const link = 'font-semibold text-brand underline underline-offset-4';
	const strong = 'font-bold text-brand';
	const heading = 'text-section font-bold text-brand';
	const summary = 'cursor-pointer text-copy font-bold text-brand';
	const CLAUDE_CODE_CMD = 'claude mcp add --scope user editmamei -- npx -y editmamei';
</script>

<svelte:window onhashchange={openTarget} />

<Seo
	title="Install Editmamei Desktop on Windows, Mac and Linux"
	description="Install Editmamei Desktop with one line in PowerShell or Terminal, on Windows, Mac or Linux. Free, and it works with the AI apps you already use."
	path="/desktop/download"
/>

{#snippet step(n: number, title: string)}
	<span class={stepNumber} aria-hidden="true">{n}</span>
	<h2 class="text-card font-bold text-brand">
		{title}
	</h2>
{/snippet}

<div class="bg-paper text-copy text-brand/85">
	<div class="mx-auto max-w-[56.25rem] px-4 pt-9 md:px-10 md:pt-14">
		<h1 class="text-section font-[750] text-brand">
			Install Editmamei <span class="hidden phone:inline">on your computer</span>
		</h1>
	</div>

	<!-- Phones and tablets -->
	<div class="hidden phone:block">
		<div class="mx-auto max-w-[56.25rem] px-4 pt-5 pb-12 md:px-10">
			<p>Editmamei Desktop runs on Windows, Mac and Linux, so you install it there. It’s free.</p>
			<ol class="mt-7 grid gap-7">
				<li>
					<div class="flex gap-4">{@render step(1, 'On your computer, go to')}</div>
					<p class="mt-2 pl-12 text-lead font-bold break-words text-brand">
						editmamei.com/download
					</p>
					<div class="mt-4">
						<SendLinkButton
							value={INSTALL_SHORT_URL}
							title="Install Editmamei Desktop"
							trackAs="download-phone-link"
						/>
					</div>
				</li>
				<li>
					<div class="flex gap-4">{@render step(2, 'Copy one line and paste it')}</div>
					<p class="mt-1.5 pl-12">The page shows you the line and where it goes.</p>
				</li>
				<li>
					<div class="flex gap-4">{@render step(3, 'Open Editmamei and say what you need')}</div>
				</li>
			</ol>
		</div>
		<div class="bg-sage">
			<div class="mx-auto max-w-[56.25rem] px-4 py-12 md:px-10">
				<h2 class="text-section font-[750] text-balance text-brand">
					{CHAT_URL ? 'Or edit a photo right here.' : 'Or edit photos on your phone.'}
				</h2>
				<p class="mt-4">
					{#if CHAT_URL}Edit in your browser, or in the AI app you already use, with nothing to
						install.{:else}Editmamei Connect works from your phone, with nothing to install.{/if} Your
					first 250 credits are free.
				</p>
				<a
					href={TRY_CONNECT_HREF}
					data-track="download-phone-connect-clicked"
					class="{outline} mt-6 w-full">Get started</a
				>
			</div>
		</div>
		{#if !showSteps}
			<div class="px-4 py-8 text-center">
				<button
					type="button"
					data-track="download-phone-steps-shown"
					onclick={revealSteps}
					class="min-h-11 {link}">Show the steps for a computer</button
				>
			</div>
		{/if}
	</div>

	<!-- Computers -->
	<div class="for-computer {showSteps ? '' : 'phone:hidden'}">
		<section
			id="one-line"
			class="mx-auto max-w-[56.25rem] scroll-mt-20 px-4 pb-16 md:px-10 md:pb-20"
		>
			<p class="mt-4 text-lead">One line, and it’s free.</p>
			<div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Your computer">
				{#each systems as s (s.id)}
					<button
						type="button"
						role="tab"
						id="tab-{s.id}"
						aria-selected={os === s.id}
						aria-controls="panel-{s.id}"
						tabindex={os === s.id ? 0 : -1}
						onclick={() => (os = s.id)}
						onkeydown={(e) => tabKeydown(e, (n) => (os = systems[n].id))}
						class="{tab} {os === s.id ? tabOn : tabOff}">{s.label}</button
					>
				{/each}
			</div>

			{#each systems as s (s.id)}
				<div
					id="panel-{s.id}"
					role="tabpanel"
					aria-labelledby="tab-{s.id}"
					hidden={os !== s.id}
					class="mt-9"
				>
					<ol class="grid grid-cols-1 gap-9">
						<li>
							<div class="flex gap-4">{@render step(1, s.open)}</div>
							<p class="mt-1.5 md:pl-12">
								{s.how}
								{#if s.type}<strong class={strong}>{s.type}</strong> {s.then}{/if}
							</p>
						</li>
						<li>
							<div class="flex gap-4">
								{@render step(
									2,
									`Paste this line and press ${s.id === 'mac' ? 'Return' : 'Enter'}`
								)}
							</div>
							<div class="mt-4 md:pl-12">
								<CommandLine command={s.command} trackAs={s.trackAs} />
							</div>
						</li>
						<li>
							<div class="flex gap-4">
								{@render step(3, 'Open Editmamei and say what you need')}
							</div>
							<p class="mt-1.5 md:pl-12">
								{#if s.id === 'linux'}
									The app works with <a href={PHOTOCRAFT_RELEASES_URL} class={link}>PhotoCraft</a>,
									or <a href="https://www.gimp.org/downloads/" class={link}>GIMP</a> 3.2 or later:
									<code class={code}>flatpak install flathub org.gimp.GIMP</code>. Both are free.
								{:else}
									The app finds Photoshop, GIMP or PhotoCraft. Don’t have one? <a
										href={PHOTOCRAFT_RELEASES_URL}
										class={link}>PhotoCraft</a
									>
									and <a href="https://www.gimp.org/downloads/" class={link}>GIMP</a> 3.2 or later are
									free. For product photos pick PhotoCraft, which can select the subject and remove things.
								{/if}
							</p>
							<p class="mt-3 md:pl-12">
								Then choose your AI. Sign in to your Editmamei account and the app’s chat is ready,
								with Editmamei AI paid by your credits. Or connect Claude Desktop, Claude Code,
								Cursor or the ChatGPT desktop app and it runs on the plan you have. Or add a key
								from a provider such as OpenAI, Anthropic or Google Gemini, which bills you for what
								you use. A model on your own computer is free. <a
									href="/blog/what-an-edit-costs"
									class={link}>See what an edit costs</a
								>.
							</p>
						</li>
					</ol>
					{#if s.id === 'windows'}
						<p class="mt-9">
							If Smart App Control is on, Windows might block this app, because it isn’t signed yet.
							You can try
							<a href="#app-panel-other" class={link}>Editmamei Engine from npm</a> instead, or
							<a href="/connect" class={link}>edit with Connect</a>, which installs nothing.
						</p>
					{/if}
				</div>
			{/each}
			<p class="mt-9">
				Don’t want to install anything? <a href="/connect" class={link}>Connect</a> edits photos in Claude,
				ChatGPT and other AI apps.
			</p>
			<p class="mt-3 text-fine">
				Editmamei is an <a href="/about" class={link}>independent company</a> in Maryland, and the
				Community edition’s source is public on <a href={GITHUB_REPO_URL} class={link}>GitHub</a>.
			</p>
		</section>

		<!-- The engine's update notice links to this section, so its update steps stay here. -->
		<section id="engine" class="scroll-mt-16 bg-sage">
			<div class="mx-auto max-w-[56.25rem] px-4 py-14 md:px-10 md:py-16">
				<h2 class={heading}>Don’t want a separate app?</h2>
				<p class="mt-3">
					Skip the Editmamei app and add Editmamei Engine to the AI app you already have. The same
					steps update it.
				</p>
				<div class="mt-6 flex flex-wrap gap-2.5" role="tablist" aria-label="Your AI app">
					{#each apps as a (a.id)}
						<button
							type="button"
							role="tab"
							id="app-{a.id}"
							aria-selected={app === a.id}
							aria-controls="app-panel-{a.id}"
							tabindex={app === a.id ? 0 : -1}
							onclick={() => (app = a.id)}
							onkeydown={(e) => tabKeydown(e, (n) => (app = apps[n].id))}
							class="{tab} {app === a.id ? tabOn : tabOff}">{a.label}</button
						>
					{/each}
				</div>

				<div class="mt-7">
					<div
						id="app-panel-claude-desktop"
						role="tabpanel"
						aria-labelledby="app-claude-desktop"
						hidden={app !== 'claude-desktop'}
					>
						<p>
							Get the extension. In Claude Desktop, open Settings → Desktop app → Manage (next to
							Extensions) → Advanced settings → Install Extension…, pick the file, and restart
							Claude Desktop.
						</p>
						<a
							href={MCPB_DOWNLOAD_URL}
							data-track="download-page-mcpb-clicked"
							class="{outline} mt-5">Download editmamei.mcpb</a
						>
					</div>
					<div
						id="app-panel-editors"
						role="tabpanel"
						aria-labelledby="app-editors"
						hidden={app !== 'editors'}
					>
						<p>One click adds it. The app asks first, and needs Node.js 22 or later.</p>
						<div class="mt-5 flex flex-wrap gap-3">
							<a
								href={CURSOR_INSTALL_URL}
								target="_blank"
								rel="noopener"
								data-track="download-page-cursor-clicked"
								class={outline}>Add to Cursor</a
							>
							<a
								href={VSCODE_INSTALL_URL}
								target="_blank"
								rel="noopener"
								data-track="download-page-vscode-clicked"
								class={outline}>Add to VS Code</a
							>
						</div>
					</div>
					<div
						id="app-panel-claude-code"
						role="tabpanel"
						aria-labelledby="app-claude-code"
						hidden={app !== 'claude-code'}
					>
						<p>With Node.js 22 or later, run this in a terminal.</p>
						<div class="mt-5">
							<CommandLine command={CLAUDE_CODE_CMD} trackAs="download-claude-code-copied" />
						</div>
					</div>
					<div
						id="app-panel-other"
						role="tabpanel"
						aria-labelledby="app-other"
						hidden={app !== 'other'}
					>
						<p>
							With Node.js 22 or later, this finds the AI apps on your computer, ChatGPT and Codex
							included, and adds Editmamei to each one. Then restart them.
						</p>
						<div class="mt-5">
							<CommandLine
								command="npx -y editmamei install --engine-only"
								trackAs="download-engine-npm-copied"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section
			class="mx-auto max-w-[56.25rem] px-4 py-14 text-copy md:px-10"
			aria-label="More details"
		>
			<div class="divide-y divide-brand/18 border-y border-brand/18">
				<details id="npm" class="scroll-mt-20 py-5">
					<summary class={summary}>Install with npm instead</summary>
					<p class="mt-3">
						With Node.js 22 or later, run this in a terminal and press Enter at the question.
					</p>
					<div class="mt-4">
						<CommandLine command="npx -y editmamei install" trackAs="download-npm-copied" />
					</div>
					<p class="mt-4">
						Already have Editmamei Engine? The question keeps it unless you pick Desktop, or run
						<code class={code}>npx -y editmamei install --desktop</code>.
					</p>
				</details>
				<details class="py-5">
					<summary class={summary}>What does this line do?</summary>
					<p class="mt-3">
						It downloads Editmamei, checks that the file matches the fingerprint in the script, and
						installs it. You can read the script first:
						<a href={DESKTOP_INSTALL_PS1_URL} class={link}>install.ps1</a> for Windows,
						<a href={DESKTOP_INSTALL_SH_URL} class={link}>install.sh</a> for Mac and Linux. Only paste
						commands you got from this page. The npm install checks our signature instead.
					</p>
					<p class="mt-3">
						To start with usage statistics, diagnostics and update checks off, use one of these
						lines instead. The first is for Windows, the second for Mac and Linux.
					</p>
					<div class="mt-3 grid gap-3">
						<CommandLine
							command={`$env:EDITMAMEI_OFFLINE=1; ${DESKTOP_INSTALL_WINDOWS}`}
							trackAs="download-windows-offline-copied"
						/><CommandLine
							command={DESKTOP_INSTALL_UNIX.replace('| sh', '| EDITMAMEI_OFFLINE=1 sh')}
							trackAs="download-unix-offline-copied"
						/>
					</div>
					<p class="mt-3">
						You can change that later in Settings → General. What the app sends, and to whom, is on
						the
						<a href="/privacy" class={link}>privacy page</a>.
					</p>
				</details>
				<details class="py-5">
					<summary class={summary}>What do I need?</summary>
					<ul class="mt-3 list-disc space-y-3 pl-5">
						<li>
							Windows 10 or 11, macOS 13.5 or later, or Linux: Ubuntu 22.04 or later, Debian 12 or
							later, or recent Fedora.
						</li>
						<li>
							For photos, Photoshop 2026 or later, GIMP 3.2 or later, or PhotoCraft. There is no
							Photoshop for Linux, and most distributions ship an older GIMP.
						</li>
						<li>
							About 230 MB on Windows, and under 300 MB on a Mac or Linux. The app brings its own
							copy of Node.js.
						</li>
						<li>
							An AI: sign in to your Editmamei account and the app’s chat is ready, add a key under
							Settings → AI providers, or connect Claude Desktop, Claude Code, Cursor or the ChatGPT
							desktop app under Settings → AI apps. Claude Desktop has no Linux version: there, use
							the app’s own chat, Claude Code or Cursor.
						</li>
						<li>
							On a Windows PC with Smart App Control turned on, Windows might block Editmamei
							Desktop, because it isn’t signed yet. Try
							<a href="#app-panel-other" class={link}>Editmamei Engine from npm</a>, or
							<a href="/connect" class={link}>Connect</a>.
						</li>
						<li>
							On NixOS, the app comes as a Nix package with GIMP from nixpkgs. The
							<a href={GITHUB_DESKTOP_NIX_URL} rel="noopener" class={link}>Nix package notes</a> cover
							installing it, and updates go through Nix.
						</li>
						<li>
							Open-source packages in the app and their licenses are in the
							<a href={DESKTOP_NOTICES_URL} class={link}>third-party notices</a>.
						</li>
					</ul>
				</details>
				<details class="py-5">
					<summary class={summary}>I have Pro. How do I turn it on?</summary>
					<p class="mt-3">
						In the app, sign in with the email you bought Pro with, and Pro turns on. You can also
						enter your key under Settings → Plan and license. Without the app,
						<a href="/desktop/activate" class={link}>these steps</a> turn it on.
					</p>
				</details>
				<details class="py-5">
					<summary class={summary}>How do I update it?</summary>
					<div class="mt-3 space-y-3">
						<p>
							Installing over an older version on Windows? Close Claude, Cursor and other AI apps
							first.
						</p>
						<p>
							Without the app: AI apps that run <code class={code}>npx -y editmamei</code> pick up
							each new version when they restart. For Claude Desktop, install the new
							<code class={code}>.mcpb</code> the same way: your settings are kept, and if you use
							Pro, check the license key field is still filled in afterwards. If you installed
							globally with npm, run <code class={code}>npm install -g editmamei@latest</code> and restart
							your AI app.
						</p>
						<p>
							The <a href={GITHUB_INSTALLATION_DOCS_URL} rel="noopener" class={link}
								>installation guide</a
							>
							covers setup by hand, the
							<a href={RELEASES_URL} rel="noopener" class={link}>releases page</a> has release notes
							and earlier versions, and the
							<a href={GITHUB_TROUBLESHOOTING_DOCS_URL} rel="noopener" class={link}
								>troubleshooting guide</a
							> helps when something stops working.
						</p>
					</div>
				</details>
				<details id="remove" class="scroll-mt-20 py-5">
					<summary class={summary}>How do I remove it?</summary>
					<ul class="mt-3 list-disc space-y-3 pl-5">
						<li>
							<strong class={strong}>Windows:</strong> Settings → Apps → Editmamei Desktop → Uninstall.
							Your AI apps get back the setup they had before.
						</li>
						<li>
							<strong class={strong}>Mac:</strong> in the app, Settings → AI apps → Stop using Editmamei
							Desktop. Then drag the app from Applications to the Trash.
						</li>
						<li>
							<strong class={strong}>Linux:</strong> in the app, Settings → AI apps → Stop using
							Editmamei Desktop. Then <code class={code}>sudo apt remove editmamei-desktop</code>
							(Ubuntu, Debian) or <code class={code}>sudo dnf remove editmamei-desktop</code> (Fedora).
						</li>
						<li>
							<strong class={strong}>NixOS:</strong> in the app, Settings → AI apps → Stop using
							Editmamei Desktop. Then
							<code class={code}>nix profile remove editmamei-desktop</code>.
						</li>
					</ul>
				</details>
			</div>
		</section>
	</div>
</div>
