<script lang="ts">
	import Sentences from '#lib/components/Sentences.svelte';
	import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { engineApp, faqPage } from '#lib/seo/schema.ts';
	import { track } from '#lib/analytics/clarity.ts';
	import {
		photoshopFeatureFloor,
		photoshopFeatureGroups
	} from '#lib/content/photoshop-features.ts';
	import {
		CURSOR_INSTALL_URL,
		GITHUB_INSTALLATION_DOCS_URL,
		GITHUB_REPO_URL,
		MCPB_DOWNLOAD_URL,
		VSCODE_INSTALL_URL
	} from '#lib/links.ts';
	import { outlineOnDark, solidOnDark } from '#lib/ui.ts';

	// A page for people who search for a Photoshop MCP server by that name: what
	// one is, how to add Editmamei to their AI app, and what it does in
	// Photoshop. Facts checked against the public repo's docs (clients.md,
	// installation.md, faq.md, privacy.md) and the /desktop page.

	const CLIENTS_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/clients.md`;

	const INSTALL_CMD = 'npx -y editmamei install --engine-only';
	const JSON_CONFIG = `{
  "mcpServers": {
    "editmamei": { "command": "npx", "args": ["-y", "editmamei"] }
  }
}`;
	const CLAUDE_CODE_CMD = 'claude mcp add --scope user editmamei -- npx -y editmamei';
	const TOML_CONFIG = `[mcp_servers.editmamei]
command = "npx"
args = ["-y", "editmamei"]
startup_timeout_sec = 60
tool_timeout_sec = 600`;
	const PS_ONLY_CMD = 'npx -y @editmamei/photoshop-mcp';

	let copied = $state<string | null>(null);
	async function copy(id: string, text: string) {
		track(`psmcp-copy-${id}`);
		try {
			await navigator.clipboard.writeText(text);
			copied = id;
			setTimeout(() => {
				if (copied === id) copied = null;
			}, 2000);
		} catch {
			/* no clipboard access; the text is still there to select */
		}
	}

	// What to look for in any Photoshop MCP server, and how Editmamei answers each.
	const checklist = [
		{
			title: 'Edits you can keep working on',
			body: 'Editmamei works the way a careful retoucher does: adjustment layers, masks and named groups, not baked-in pixels. Open the file afterwards and every step is still there to change by hand.'
		},
		{
			title: 'An AI that checks its own work',
			body: 'Your AI can measure the photo after each step and, in most apps, look at a small preview, so it corrects course instead of guessing.'
		},
		{
			title: 'Photoshop’s own tools, not a redraw',
			body: 'Editmamei doesn’t generate or redraw your photo. Every change is made by Photoshop on your full-size photo, and Photoshop’s generative features, like Relight, run only when you ask for them.'
		},
		{
			title: 'Nothing added to Photoshop',
			body: 'Editmamei talks to Photoshop through its built-in scripting interface. There is no plugin or panel to install, and it never moves your mouse or reads your screen.'
		},
		{
			title: 'Your photos stay on your computer',
			body: 'Your AI sees small previews and details it reads, like layer names, so it can check its work. You can switch previews off. Editmamei never sends your photos or previews to us.'
		},
		{
			title: 'Works in the AI app you already use',
			body: 'One server for Claude Desktop, the ChatGPT desktop app, Cursor, VS Code, Codex and any other app that runs local MCP servers, with one-click and one-command installs.'
		}
	];

	const faqs = [
		{
			q: 'What is a Photoshop MCP server?',
			a: 'MCP (Model Context Protocol) is the standard way AI apps plug into other software. A Photoshop MCP server lets an AI app use Photoshop’s own features, so when you ask for an edit in a chat, the AI can open your photo, add adjustment layers, make selections and export the result in Photoshop itself.'
		},
		{
			q: 'Is Editmamei free?',
			a: `Yes. The free edition uses more than ${photoshopFeatureFloor} of Photoshop’s features, from Curves and Select Subject to Content-Aware Fill, enough for a full edit of any photo. Camera Raw and your recorded Actions are included. Pro adds mindsets, Warp, batch editing across a folder, and graphics, videos and sound.`
		},
		{
			q: 'Does it work with ChatGPT?',
			a: 'Yes, in the ChatGPT desktop app, in Work mode. Run npx -y editmamei install --engine-only, then quit and reopen the app. ChatGPT in a browser cannot start a server on your computer; for that, use Editmamei Connect, the hosted version.'
		},
		{
			q: 'Which versions of Photoshop does it support?',
			a: 'Adobe Photoshop 2026 or later, on Windows 10 or 11 and macOS 13 or later. It may also work with earlier versions, back to Photoshop 2020. It does not work with Photoshop Elements, which lacks the scripting interface it uses, and it does not drive Lightroom.'
		},
		{
			q: 'Is it generative AI?',
			a: 'No. Your AI app decides the steps, and Photoshop carries them out with its own editing tools on your own photo. Photoshop has two generative features Editmamei can use, Relight and Generative Remove, and both ask you first every time.'
		},
		{
			q: 'Do my photos get uploaded?',
			a: 'No. The edit happens in Photoshop on your computer. Your AI app sees small previews so it can check its work, and you can switch previews off. Editmamei never sends your photos or previews to us.'
		},
		{
			q: 'Is it made by Adobe?',
			a: 'No. Editmamei is an independent product. It connects to Adobe Photoshop but is not made by, affiliated with, or endorsed by Adobe.'
		}
	];
</script>

<Seo
	title="Photoshop MCP server for Claude, ChatGPT, Cursor: Editmamei"
	description="A free Photoshop MCP server. Your AI app edits in Photoshop on your computer, in adjustment layers and masks you can keep editing. Install with one command."
	path="/photoshop-mcp-server"
	image="/og/photoshop-mcp-server-2.jpg"
	imageAlt="The Photoshop MCP server for your AI app. Beside it, a waterfall photo being edited in Photoshop."
	schema={[engineApp, faqPage(faqs)]}
/>

{#snippet code(id: string, text: string, label: string)}
	<div class="mt-3 flex min-w-0 overflow-hidden rounded-xl bg-brand-deep ring-1 ring-white/15">
		<pre class="min-w-0 flex-1 overflow-x-auto px-4 py-3 font-mono text-fine text-white"><code
				>{text}</code
			></pre>
		<button
			type="button"
			data-tracked
			onclick={() => copy(id, text)}
			aria-label={`Copy ${label}`}
			class="flex-none cursor-pointer border-l border-white/15 px-4 text-fine font-semibold text-accent transition-colors hover:bg-white/10"
			>{copied === id ? 'Copied' : 'Copy'}</button
		><span class="sr-only" aria-live="polite">{copied === id ? 'Copied' : ''}</span>
	</div>
{/snippet}

<PageHero
	crumbs={[{ label: 'Editmamei Engine', href: '/engine' }, { label: 'Photoshop MCP server' }]}
	title="The Photoshop MCP server for your AI app"
	lede="Editmamei connects Claude, ChatGPT, Cursor and other AI apps to Adobe Photoshop on your computer. Ask for an edit in the chat, and it happens in Photoshop with Photoshop’s own tools, as layers and masks you can keep editing. Free to use."
>
	<div class="max-w-xl">
		<p class="text-copy font-semibold text-brand/85">
			Install it in Claude Code, Claude Desktop, Cursor, Codex and the ChatGPT app at once:
		</p>
		{@render code('hero', INSTALL_CMD, 'the install command')}
		<p class="mt-3 text-fine text-brand/85">
			Needs Node.js 22 or later. Prefer one click?
			<a href="#setup" class="font-semibold text-brand underline underline-offset-4"
				>See every way to install</a
			>.
		</p>
	</div>
</PageHero>

<section class="bg-paper px-4 py-16 md:px-10 md:py-28" aria-labelledby="what-title">
	<figure class="mx-auto mb-14 max-w-[78rem] md:mb-20">
		<a href="/engine" data-track="psmcp-film-link" class="block"
			><img
				src="/desktop/hero-poster.webp"
				srcset="/desktop/hero-poster-720.webp 720w, /desktop/hero-poster.webp 1280w"
				sizes="(max-width: 480px) min(92vw, 240px), (max-width: 767px) 92vw, 1248px"
				width="1280"
				height="718"
				alt="A real session: Claude Desktop on the left, Photoshop on the right with a waterfall and its layers"
				loading="lazy"
				class="block h-auto w-full"
			/></a
		>
		<figcaption class="mt-3 text-fine text-brand/75">
			A real session in Claude Desktop and Photoshop. <a
				href="/engine"
				class="font-semibold text-brand underline underline-offset-4">Watch it on the Engine page</a
			>.
		</figcaption>
	</figure>
	<div class="mx-auto grid max-w-[78rem] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
		<div>
			<h2 id="what-title" class="text-section font-[750] text-balance text-brand">
				<Sentences text="Your AI decides. Photoshop edits." />
			</h2>
		</div>
		<div class="space-y-5 text-copy text-brand/85">
			<p>
				MCP is the standard way AI apps plug into other software. Editmamei is an MCP server that
				runs on your computer and lets your AI app use Photoshop’s own features: open a file, add a
				Curves layer, select the sky, mask a subject, retouch, add text, export.
			</p>
			<p>
				You ask for an edit in plain words. Your AI plans the steps, Editmamei carries each one out
				in Photoshop, and a small preview comes back so the AI can check the result before the next
				step. When it’s done, the document is still in layers, ready for you to keep editing.
			</p>
			<p>
				<a
					href="/engine"
					data-tracked
					onclick={() => track('psmcp-desktop-link')}
					class="font-semibold text-brand underline underline-offset-4"
					>See real requests and results on the Editmamei Engine page</a
				>
			</p>
		</div>
	</div>
</section>

<section
	id="setup"
	class="scroll-mt-16 bg-brand-deep px-4 py-16 text-paper md:px-10 md:py-28"
	aria-labelledby="setup-title"
>
	<div class="mx-auto max-w-[78rem]">
		<h2 id="setup-title" class="text-section font-[750] text-balance text-white">
			Add it to your AI app.
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-paper/80 md:mt-5">
			Pick your app. After any of these, restart the app, open Photoshop and ask “Is Photoshop
			connected?”
		</p>

		<div class="mt-8 hidden max-w-[26rem] phone:block">
			<CopyLinkButton
				value="https://editmamei.com/photoshop-mcp-server"
				label="Copy the link for your computer"
				trackAs="psmcp-phone-link-copied"
				tone="on-dark"
			/>
		</div>
		<div class="mt-10 flex flex-wrap gap-3 phone:hidden">
			<a
				href={MCPB_DOWNLOAD_URL}
				data-tracked
				onclick={() => track('psmcp-download-mcpb')}
				class={solidOnDark}
			>
				Download for Claude Desktop</a
			>
			<a
				href={CURSOR_INSTALL_URL}
				target="_blank"
				rel="noopener"
				data-tracked
				onclick={() => track('psmcp-install-cursor')}
				class={outlineOnDark}>Install in Cursor</a
			>
			<a
				href={VSCODE_INSTALL_URL}
				target="_blank"
				rel="noopener"
				data-tracked
				onclick={() => track('psmcp-install-vscode')}
				class={outlineOnDark}>Install in VS Code</a
			>
		</div>
		<p class="mt-3 text-fine text-paper/80">
			For Claude Desktop: Settings, Desktop app, Manage next to Extensions, then Advanced settings
			and Install Extension, and choose the downloaded <code class="text-accent"
				>editmamei.mcpb</code
			>. It brings its own Node.js.
		</p>

		<div class="mt-12 grid gap-6 lg:grid-cols-2">
			<div class="min-w-0 bg-white/6 p-6">
				<h3 class="text-card font-bold text-white">ChatGPT desktop app, Claude Code, Codex</h3>
				<p class="mt-2 text-copy text-paper/80">
					One command adds Editmamei to each of these it finds, and to Claude Desktop and Cursor:
				</p>
				{@render code('install', INSTALL_CMD, 'the install command')}
				<p class="mt-3 text-fine text-paper/80">
					In the ChatGPT desktop app, quit it fully from the system tray, reopen it, and use Work
					mode.
				</p>
			</div>
			<div class="min-w-0 bg-white/6 p-6">
				<h3 class="text-card font-bold text-white">Any other MCP app</h3>
				<p class="mt-2 text-copy text-paper/80">
					Windsurf, Gemini CLI, Cline, Warp, Kiro, JetBrains AI Assistant and most others take this
					entry in their MCP settings:
				</p>
				{@render code('json', JSON_CONFIG, 'the JSON config')}
				<p class="mt-3 text-fine text-paper/80">
					Each app’s file and quirks are in the
					<a href={CLIENTS_DOCS_URL} class="font-semibold text-accent underline underline-offset-4"
						>client guide</a
					>.
				</p>
			</div>
			<div class="min-w-0 bg-white/6 p-6">
				<h3 class="text-card font-bold text-white">By hand: Claude Code</h3>
				{@render code('claude-code', CLAUDE_CODE_CMD, 'the Claude Code command')}
			</div>
			<div class="min-w-0 bg-white/6 p-6">
				<h3 class="text-card font-bold text-white">By hand: ChatGPT desktop app and Codex</h3>
				<p class="mt-2 text-copy text-paper/80">
					Add to <code class="text-accent">~/.codex/config.toml</code>. The longer timeouts give the
					first start and the slower steps room to finish.
				</p>
				{@render code('toml', TOML_CONFIG, 'the TOML config')}
			</div>
		</div>

		<div class="mt-10 max-w-[47rem]">
			<h3 class="text-card font-bold text-white">Photoshop only</h3>
			<p class="mt-2 text-copy text-paper/80">
				Editmamei also drives GIMP and PhotoCraft. If your app caps how many MCP tools it loads,
				this package starts the same server for Photoshop only. In any config above, put this
				package after <code class="whitespace-nowrap text-accent">npx -y</code>
				instead of <code class="text-accent">editmamei</code>:
			</p>
			{@render code('ps-only', PS_ONLY_CMD, 'the Photoshop-only command')}
		</div>

		<p class="mt-10 text-copy text-paper/80">
			Requirements: Adobe Photoshop 2026 or later (earlier versions back to 2020 may also work) on
			Windows 10/11 or macOS 13+, and Node.js 22 or later (except with the Claude Desktop download).
			Full steps are in the
			<a
				href={GITHUB_INSTALLATION_DOCS_URL}
				class="font-semibold text-accent underline underline-offset-4">install guide</a
			>.
		</p>
	</div>
</section>

<section class="bg-white px-4 py-16 md:px-10 md:py-28" aria-labelledby="tools-title">
	<div class="mx-auto max-w-[78rem]">
		<h2 id="tools-title" class="max-w-[24ch] text-section font-[750] text-balance text-brand">
			More than {photoshopFeatureFloor} Photoshop features, free.
		</h2>
		<p class="mt-4 max-w-[42rem] text-lead text-brand/85 md:mt-5">
			Your AI works with Photoshop’s own adjustments, filters, selections and retouching, called by
			the same names you know from its menus.
		</p>
		<ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each photoshopFeatureGroups as g (g.title)}
				<!-- A last card on its own takes the whole row. -->
				<li class="bg-paper p-6 lg:last:nth-[3n+1]:col-span-3">
					<div class="flex items-baseline justify-between gap-3">
						<h3 class="text-card font-bold text-brand">{g.title}</h3>
						<span class="text-fine text-brand/85">{g.items.length}</span>
					</div>
					<p class="mt-2 text-copy text-brand/85">
						{g.summary ?? g.items.join(', ')}
					</p>
				</li>
			{/each}
		</ul>
		<p class="mt-8 max-w-[48rem] text-copy text-brand/85">
			<strong class="text-brand">Pro adds</strong> mindsets, which edit the way a kind of
			photographer would, photo sets edited as one, Warp, batch runs across a whole folder, and
			graphics, videos and sound made from any AI app.
			<a
				href="/desktop/pricing"
				data-tracked
				onclick={() => track('psmcp-pro-link')}
				class="font-semibold text-brand underline underline-offset-4">See Pro</a
			>
			·
			<a
				href="/engine/tools"
				data-tracked
				onclick={() => track('psmcp-tools-link')}
				class="font-semibold text-brand underline underline-offset-4"
				>How Editmamei reaches each one</a
			>
		</p>
	</div>
</section>

<section class="bg-paper px-4 py-16 md:px-10 md:py-28" aria-labelledby="look-title">
	<div class="mx-auto max-w-[78rem]">
		<h2 id="look-title" class="max-w-[22ch] text-section font-[750] text-balance text-brand">
			What to look for in a Photoshop MCP server.
		</h2>
		<ul class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#each checklist as item (item.title)}
				<li class="bg-white p-6">
					<h3 class="text-card font-bold text-brand">{item.title}</h3>
					<p class="mt-2 text-copy text-brand/85">{item.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="bg-white px-4 py-16 md:px-10 md:py-28" aria-labelledby="faq-title">
	<div class="mx-auto max-w-[47rem]">
		<h2 id="faq-title" class="text-section font-[750] text-balance text-brand">
			Common questions.
		</h2>
		<dl class="mt-10 divide-y divide-brand/20 border-y border-brand/20">
			{#each faqs as f (f.q)}
				<div class="py-6">
					<dt class="text-copy font-bold text-brand">{f.q}</dt>
					<dd class="mt-2 text-copy text-brand/85">{f.a}</dd>
				</div>
			{/each}
		</dl>
		<p class="mt-8 text-copy text-brand/85">
			More in the <a
				href="/faq#engine"
				class="font-semibold text-brand underline underline-offset-4">FAQ</a
			>.
		</p>

		<div class="mt-12 grid gap-4 sm:grid-cols-2">
			<a
				href="/engine#gimp"
				data-tracked
				onclick={() => track('psmcp-xlink-gimp')}
				class="group bg-paper p-6 transition-colors hover:bg-sage"
			>
				<span class="block text-copy font-bold text-brand">No Photoshop?</span>
				<span class="mt-1 block text-copy text-brand/85"
					><span class="font-semibold underline underline-offset-4">The same server</span> edits in GIMP
					or PhotoCraft, free, on Windows, macOS and Linux.</span
				>
			</a>
			<a
				href="/connect"
				data-tracked
				onclick={() => track('psmcp-xlink-connect')}
				class="group bg-brand p-6 text-white transition-colors hover:bg-brand-light"
			>
				<span class="block text-copy font-bold">Using ChatGPT or Claude in a browser?</span>
				<span class="mt-1 block text-copy text-white/80"
					><span class="font-semibold underline underline-offset-4">Editmamei Connect</span> is the hosted
					version, with nothing to install.</span
				>
			</a>
		</div>
	</div>
</section>
