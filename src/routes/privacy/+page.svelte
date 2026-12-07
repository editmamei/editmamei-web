<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
	import { CONNECT_PRIVACY_URL, EDITMAMEI_AI_PRIVACY_URL } from '#lib/links.ts';
</script>

<Seo
	title="Editmamei privacy: Desktop, the engine, and this site"
	description="What Editmamei Desktop and the Editmamei engine do with your data: chat providers, usage statistics, problem reports, and this site's cookies."
	path="/privacy"
/>

<PageHero
	eyebrow="Privacy"
	title="What Editmamei Desktop does with your data."
	lede="This page covers three things: Editmamei Desktop, the app you install; the Editmamei engine inside it, which drives Photoshop and GIMP; and this website."
>
	<p class="max-w-[38em] text-[15px] leading-relaxed text-[#a9bcb4]">
		You can also install the engine on its own, as the
		<code class="font-mono text-[14px]">editmamei</code> package that AI apps such as Claude Desktop,
		Claude Code or Cursor run. Everything below about the engine applies either way.
	</p>
	<p class="mt-4 max-w-[38em] text-[15px] leading-relaxed text-[#a9bcb4]">
		Two Editmamei services have their own privacy policies, and this page does not describe how they
		handle data:
	</p>
	<ul class="mt-3 max-w-[38em] space-y-2 text-[15px] leading-relaxed text-[#a9bcb4]">
		<li>
			<strong class="font-semibold text-white">Editmamei Connect</strong> edits the photos you send
			it on our server.
			<a href={CONNECT_PRIVACY_URL} class="font-semibold text-accent underline underline-offset-4"
				>Its own Privacy Policy</a
			>.
		</li>
		<li>
			<strong class="font-semibold text-white">Editmamei AI</strong> is an optional hosted AI
			service the app's chat can use.
			<a
				href={EDITMAMEI_AI_PRIVACY_URL}
				rel="noopener noreferrer"
				class="font-semibold text-accent underline underline-offset-4">Its own Privacy Policy</a
			>.
		</li>
	</ul>
</PageHero>

<section class="bg-paper py-14 md:py-20">
	<div class="mx-auto max-w-3xl px-4">
		<h2 id="the-short-version" class="text-2xl font-bold tracking-[-0.02em] text-brand">
			The short version
		</h2>
		<ul class="mt-4 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>
				Editmamei Desktop runs on your computer, and it drives Photoshop or GIMP on the same
				computer.
			</li>
			<li>
				The chat sends your messages, photos and files to the AI provider you choose, straight from
				your computer. Editmamei does not see them, unless the provider you choose is Editmamei AI.
			</li>
			<li>
				Usage statistics are counts, yes-or-no values and words from fixed lists, tied to a random
				install ID. They are on by default. You can turn them off, or turn on offline mode.
			</li>
			<li>A problem report is sent only when you press Send.</li>
			<li>Your chats, settings and keys are kept on your computer.</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			The legal basis, how long we keep data, and your rights are further down this page.
		</p>

		<h2
			id="how-photoshop-and-gimp-are-driven"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			How Photoshop and GIMP are driven
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			The engine runs on your computer and talks to Photoshop or GIMP on the same computer. It does
			not send your documents anywhere to edit them. The app's video and graphics tools draw their
			pages with your system's own web view, on your computer. They download no browser.
		</p>

		<h2
			id="the-chat-and-your-ai-provider"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			The chat and your AI provider
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			The app's chat works with the AI provider you pick in Settings, then AI providers:
		</p>
		<ul class="mt-3 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Ollama</strong>, which runs on your computer.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>Anthropic, OpenAI, Google Gemini or OpenRouter</strong
				>, with your own API key.
			</li>
			<li>
				<strong class="font-semibold text-brand">Other:</strong> any service that speaks the OpenAI API,
				on your computer or hosted, such as LM Studio or a server you run yourself.
			</li>
			<li>
				<strong class="font-semibold text-brand">Editmamei AI</strong>, a hosted service with its
				own policy (see below).
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			When you use the chat, these go from your computer straight to the provider you chose, under
			that provider's own terms and privacy policy:
		</p>
		<ul class="mt-3 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>What you type, and the conversation so far.</li>
			<li>
				Photos and files you attach. A photo is reduced to 1568 pixels on its long side first. A PDF
				of up to 10 MB can go as the file itself to a model that reads PDFs. For other documents and
				text files, their text goes.
			</li>
			<li>
				What the editing tools return: preview images of your document, and details such as layer
				names, measurements, file names and paths, and photo metadata. Metadata can include camera
				details and GPS location.
			</li>
			<li>The names of files in a folder, when the assistant looks in one.</li>
			<li>
				The chat's instructions to the model. These include the paths of your working folder, your
				temporary folder and the folder where the app saves files. A path like this often includes
				your user name on the computer.
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Editmamei does not receive any of this, unless you choose Editmamei AI. The app's window
			cannot reach the internet itself. Every request to a provider is made by the app, to the
			address you set up for that provider.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">On your own computer.</strong> With Ollama, or
			another provider at an address on this computer, the conversation stays on your computer.
			Ollama can also run on another computer if you turn on Allow another host, and then the
			conversation goes there. For any other provider, the app sends to the address you entered: any
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">https://</code>
			address, or a plain
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">http://</code>
			address only on this computer.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Your keys.</strong> An API key goes only to the provider
			it belongs to. When you add a provider, the app also asks it for its list of models, using your
			key.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Editmamei AI.</strong> Editmamei AI is optional, and
			the chat works without it. If you add it and choose it, everything listed above goes to
			Editmamei AI's server instead of another provider's, and
			<a
				href={EDITMAMEI_AI_PRIVACY_URL}
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">its own privacy policy</a
			>
			applies. While it is added, the app also asks Editmamei AI for your remaining balance.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">What you control:</strong>
		</p>
		<ul class="mt-3 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Let the AI see previews,</strong> in Settings, then
				General, stops the editing tools from returning images to the model. It covers Photoshop and
				GIMP. Photos you attach yourself still go. From a terminal:
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>editmamei config set privacy.send_previews_to_llm false</code
				>.
			</li>
			<li>
				<strong class="font-semibold text-brand">Sees photos,</strong> set per model, sends that model
				no images at all.
			</li>
			<li>
				<strong class="font-semibold text-brand">The working folder.</strong> The assistant can open files
				in the working folder you set in Settings, and in folders you allow for a chat, without asking.
				Opening a file anywhere else asks you first.
			</li>
		</ul>

		<h2
			id="using-the-engine-from-another-ai-app"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			Using the engine from another AI app
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			If you use the engine from another AI app, such as Claude Desktop, Claude Code, Cursor or
			Codex, that app talks to its own AI service under its own terms. When the assistant looks at
			an edit, a preview JPEG goes to that app and its AI service, as if you had dropped the file
			into a chat with it. Previews are 1024 pixels on the long edge by default, and the assistant
			can ask for up to 8192, so a smaller photo can go at full size. Tool results go the same way,
			and they can include file paths, layer names, measurements and document metadata. That is how
			a cloud AI works, and it depends on which assistant you choose. Editmamei is not in between.
			The same previews setting applies.
		</p>

		<h2
			id="what-editmamei-does-not-send-us"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			What Editmamei's software does not send us
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Unless you choose Editmamei AI for the chat, or attach a picture of the app window to a
			problem report, Editmamei's software does not send us:
		</p>
		<ul class="mt-3 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Your photos.</strong> No photos, previews, thumbnails,
				layer renders or other pixels.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your chats.</strong> No messages, replies or attached
				files.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your file paths.</strong> Full paths are not sent to
				us. Where a file name appears in diagnostics or a problem report, its folders are cut off first.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your metadata.</strong> No camera details, GPS or author
				fields.
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Two things you choose to send can contain words from your work. Diagnostic detail, if you turn
			it on, can name a layer, group or channel, or repeat a value you gave a tool. A problem report
			contains what you write. Both are described below.
		</p>

		<h2 id="usage-statistics" class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Usage statistics
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Editmamei is built by a small team, so the software sends a thin stream of content-free
			signals that show what's working and what's breaking. It follows the way editors like VS Code
			handle telemetry, and every field is documented one by one in the
			<a
				href="https://github.com/editmamei/editmamei/blob/main/docs/privacy.md"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">privacy reference</a
			>.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">From the engine (on by default).</strong> Per edit: which
			tool ran, whether it succeeded, an error category if it didn't, and how long it took. Per session:
			the Editmamei version, your Photoshop version (no GIMP version is recorded), your operating system,
			which AI app connected (the app's own chat counts as one), which install route you used (npx, a
			global or project-local npm install, the one-click Claude Desktop extension, the Claude plugin,
			the Desktop app, or a source checkout), and a random install ID that is not derived from anything
			about you. On Pro installs, one extra startup signal records whether your Pro add-on loaded, so
			a purchase that failed to install is distinguishable from one that's working. No prompts, no arguments,
			no content.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">From the Desktop app (on by default).</strong> The app
			adds a few events of its own, with the same install ID. Once per launch: whether the engine started
			and how long it took, whether Photoshop and GIMP were found, whether this is the first launch, whether
			an update installed, how many AI models you added for each provider type, which provider type the
			chat is set to, which AI apps were set to use the app, whether a Pro license key has been entered
			(never the key), and the chat's approval setting. Once per session: how long the app was open, how
			many times each of its five screens was opened, how many chat runs, model replies and tool calls
			there were and how the runs ended, and how often the engine stopped. On Windows, the uninstaller
			sends one last event saying the app was removed.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Provider types and model names.</strong> The app
			reports provider types: Anthropic, OpenAI, Gemini, OpenRouter, Ollama or other. A provider at
			any other address counts as other, and that includes Editmamei AI. The app also counts use per
			model. It sends a model's name only when the name matches a fixed rule for public model names,
			set out in the
			<a
				href="https://github.com/editmamei/editmamei/blob/main/docs/privacy.md"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">privacy reference</a
			>. Any other name is sent as
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">custom</code>, so a
			model you named yourself stays on your computer. These per-model counts, and the counts of
			error types, carry no install ID.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand"
				>Feature names (on by default for new installs).</strong
			>
			Daily counts of which editing features were used: which filter, blend mode or effect a tool was
			asked for, and which operations a script used. A tool's option is counted only when its value is
			one of the fixed values that tool declares, and a script operation only when it is on a
			<a
				href="https://github.com/editmamei/editmamei/blob/main/docs/feature-names.md"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">published list</a
			>; any other name in a script is counted as
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">unknown</code>. A
			file path, layer name, text or the script itself is never sent. These counts carry no install
			ID. An install from before this setting existed is asked once, in your AI app, before anything
			is sent, and an unanswered question means off. Your answer is recorded with your install ID,
			so we know who was asked. Turn it off with
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei config set telemetry.features false</code
			>
			or the Share feature names toggle in Claude Desktop. Switching usage statistics off stops it too.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Diagnostic detail (off until you turn it on).</strong
			>
			When you opt in, a sanitized error message and the name of the step that failed, so a bug can be
			traced without you mailing a log by hand. File paths are reduced to bare names; still no image content.
			The message is the error's own text, so it can name a layer, group or channel, or repeat a value
			you gave a tool; those names are sent as written.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">What none of it carries:</strong> what you type or what
			the assistant says, API keys, the addresses of your providers, file names or paths (outside opt-in
			diagnostics, as above), anything from a photo, a custom mindset's name or text, or a time more precise
			than the day.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Turning it off.</strong> In the app: Settings, then
			General, then Usage statistics and Diagnostic detail. From a terminal:
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei config set telemetry.usage false</code
			>. In Claude Desktop: the extension's Share usage stats toggle. The app's events follow the
			same Usage statistics setting, and turning it off deletes anything the app had not sent yet.
			All of these settings live in
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>~/.editmamei/settings.json</code
			>, a plain text file that is yours to read at any time.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			This data goes to our own infrastructure, not a third-party analytics company.
		</p>

		<h2 id="offline-mode" class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Offline mode
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Offline mode, in Settings, then General, or
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei config set offline true</code
			>, keeps usage statistics, feature names, diagnostic detail and the engine's update check off,
			including the app's own events. While it is on, the app does not send problem reports: it
			offers to save them to a file instead. Things you set up yourself still connect: your AI
			provider, Editmamei Connect, a Pro license and its module updates, and an app update you ask
			for. The font download described below does not happen in offline mode. An engine that is
			already running follows offline mode from its next start.
		</p>

		<h2
			id="other-requests-the-software-makes"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			Other requests the software makes
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			None of these carries your images, documents or file paths.
		</p>
		<ul class="mt-4 space-y-3 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Engine update check (on by default).</strong>
				At startup, the engine asks the public npm registry for the latest version number. The request
				carries no identifiers and no usage data, and it is skipped when you're offline. In the app, this
				is Tell AI apps about new engine versions. Or run
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>editmamei config set update_check false</code
				>, or use the Check for updates toggle in the Claude Desktop extension settings.
			</li>
			<li>
				<strong class="font-semibold text-brand">App updates (only when you ask).</strong>
				The app checks for a new version only when you press Check for updates. It asks
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>downloads.editmamei.com</code
				>
				for the latest version and, if you choose to install, downloads the update from there. The request
				carries no install ID. Each update is checked against Editmamei's signature before it installs.
			</li>
			<li>
				<strong class="font-semibold text-brand">Installing from a terminal.</strong>
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>npx -y editmamei install</code
				>
				downloads the engine from the public npm registry. If you choose Desktop, it reads the list of
				app versions and downloads the installer from
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>downloads.editmamei.com</code
				>, checked against Editmamei's signature before it runs. The one-line installers
				(install.ps1 on Windows, install.sh on Mac and Linux) download the app from
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>downloads.editmamei.com</code
				>
				and check it against the fingerprint written in the script. None of these requests carry an install
				ID. On Linux, your package manager may also fetch the libraries the app needs from your distribution.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro activation.</strong>
				Activating Pro, in the app or from a terminal, sends your license key and a hashed device identifier
				to the licensing service, a third-party licensing provider, which assigns an activation ID to
				that device. The identifier is a salted hash, with no raw hostname or username in it.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro license check.</strong>
				About once a day, a Pro install sends your license key and activation ID to the licensing service
				to confirm the license is still valid. This request does not carry the hashed device identifier.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro module update.</strong>
				Each time Pro starts, the engine asks Editmamei's own delivery service whether a newer Pro module
				exists, and downloads it if so. The request carries your license key, your activation ID and a
				fixed user-agent that is the same for every install. From the Desktop app, it also names the app's
				module channel, which is the same for every app install. The update check setting does not switch
				it off.
			</li>
			<li>
				<strong class="font-semibold text-brand">Editmamei Connect (only if you link it).</strong>
				Linking your Connect account in the app opens Connect's sign-in page in your browser. The app
				registers itself with Connect and keeps the sign-in in your system keychain. Once linked, the
				app asks Connect for your list of photos when you open your Connect photos in the app, and downloads
				a photo you pick to
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>~/.editmamei/connect</code
				>. Unlinking asks Connect to end the sign-in. The app does not upload photos to Connect.
				What Connect does with your account is in
				<a href={CONNECT_PRIVACY_URL} class="font-semibold text-brand underline underline-offset-2"
					>Connect's own policy</a
				>.
			</li>
			<li>
				<strong class="font-semibold text-brand">Fonts for Pro video and graphics tools.</strong>
				These tools use fonts that come with the app. If a font file is missing from
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>~/.editmamei/fonts</code
				>, the engine downloads it from Google's public font collection on GitHub and checks it
				against a fixed checksum. Like any download, GitHub sees your IP address. Offline mode stops
				this download.
			</li>
		</ul>

		<h2 id="problem-reports" class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Problem reports
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			The app has a Report a problem button, on the sidebar and the Home screen. A report is sent
			only when you press Send, and it is separate from usage statistics. In offline mode the app
			sends nothing: it only offers to save the report as a file on your computer.
		</p>
		<ul class="mt-4 space-y-3 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">What is sent.</strong>
				What you wrote, the kind of problem you picked, the app's version, and your operating system and
				processor type. If usage statistics are on, your install ID goes too. If they are off, the report
				carries a random ID that lasts only until the app closes, so it can't be linked to usage data.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>Diagnostics (on, and you can turn them off).</strong
				>
				The app's state as its Home and Settings screens show it, including your Photoshop version, its
				recent log and errors, which AI apps were found and set up, and the engine's own diagnostic summary.
				That summary includes a short, cleaned tail of Claude Desktop's log, with the content of every
				message removed, when that log exists. See exactly what's sent shows the full text before you
				send it. API keys, license keys and sign-in tokens the app recognizes are removed first, and file
				paths are cut down to the file name. A key in a form the app does not recognize can still get
				through, so read the full text if you pasted something unusual.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>A picture of the app window (off by default).</strong
				>
				Only if you turn it on, every time. It shows the app window only, never the rest of your screen.
				It can show your photo or your chat, so the app shows you the picture before you send it.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your email address (optional).</strong>
				Only if you type one, so we can reply. It is deleted with the report.
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Reports go to our own server at
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>reports.editmamei.com</code
			>, run on Cloudflare, separate from usage statistics. Your IP address is used only to limit
			how often and how much can be sent, and it is not stored: to count each day's total, we keep a
			one-way fingerprint of it, made with a key that changes every day, and delete those counts the
			next day. The Editmamei team reads reports. To help look into a report, we may also use
			Anthropic's Claude, an AI service acting as our processor. It reads what you wrote and the
			diagnostics, with your email address, your install ID and the names of folders in your home
			folder taken out first. It never gets your picture. Under Anthropic's commercial terms it does
			not use the report to train its models, and it keeps the data for up to 30 days, or longer
			only if its safety systems flag it. What we keep from that work is a short technical note
			about our own code, with none of your words, your email, your install ID or your picture, so
			it is kept after the report itself is deleted. Each one is deleted 90 days after it arrives,
			with its picture and email address. After you send a report, the app shows its ID (like
			R-7F3K2Q). To have it deleted sooner, email
			<a
				href="mailto:support@editmamei.com"
				class="font-semibold text-brand underline underline-offset-2">support@editmamei.com</a
			>
			with that ID.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			<strong class="font-semibold text-brand">Diagnostic files you make yourself.</strong> The
			engine can also save a diagnostic file to your Downloads folder, with
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei report</code
			>
			or when your assistant uses its report tool. Nothing uploads that file. You read it, then share
			it if you choose. It holds recent engine log lines, your versions, your install ID and a content-free
			list of recent tool calls, with file paths reduced to file names.
		</p>

		<h2
			id="what-stays-on-your-computer"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			What stays on your computer
		</h2>
		<div class="mt-4 overflow-x-auto">
			<table
				class="w-full min-w-[32rem] border-collapse text-left text-[15px] leading-relaxed text-neutral-700"
			>
				<thead>
					<tr class="border-b border-[#ddd6c4] text-brand">
						<th scope="col" class="py-2 pr-4 font-semibold">What</th>
						<th scope="col" class="py-2 pr-4 font-semibold">Where</th>
						<th scope="col" class="py-2 font-semibold">How long</th>
					</tr>
				</thead>
				<tbody class="align-top">
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">
							Saved chats: your messages, the replies, tool results, and the photos in the chat (up
							to 64 MB of photos per chat). A PDF is not kept, but its text is.
						</td>
						<td class="py-3 pr-4"
							>The app's data folder, in <code
								class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">chats</code
							></td
						>
						<td class="py-3">
							The newest 100 chats. Saving the 101st deletes the oldest. Delete one chat, or all of
							them in Settings. Turn off Save chats in Settings to stop saving.
						</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4"
							>Your AI providers: names, addresses and model settings, with no keys</td
						>
						<td class="py-3 pr-4"
							><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>providers.json</code
							> in the app's settings folder</td
						>
						<td class="py-3">Until you remove the provider</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">API keys and the Connect sign-in</td>
						<td class="py-3 pr-4">
							Your system keychain (Windows Credential Manager, macOS Keychain, or the Secret
							Service on Linux). On Linux without a working keychain:
							<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>keys.json</code
							>
							in the app's settings folder, readable only by your user account. Settings tells you when
							that file is in use.
						</td>
						<td class="py-3">Until you remove the key or unlink</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">The Editmamei AI key</td>
						<td class="py-3 pr-4">
							<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>editmamei-ai-key.json</code
							>
							in the app's settings folder, on every system. On macOS and Linux it is readable only by
							your user account.
						</td>
						<td class="py-3">Until you remove it</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">Your Pro license key</td>
						<td class="py-3 pr-4"
							><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/license.json</code
							></td
						>
						<td class="py-3">Until you deactivate</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">Settings, and the install ID</td>
						<td class="py-3 pr-4"
							><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/settings.json</code
							></td
						>
						<td class="py-3">Until you delete it</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">Usage statistics not sent yet</td>
						<td class="py-3 pr-4"
							><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/desktop-telemetry.json</code
							>, and the engine's own small queue</td
						>
						<td class="py-3">Sent at the next launch; deleted when you turn usage statistics off</td
						>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">Engine session logs</td>
						<td class="py-3 pr-4"
							><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/sessions/</code
							></td
						>
						<td class="py-3">No automatic cleanup. Delete them whenever you like.</td>
					</tr>
					<tr class="border-b border-[#ddd6c4]">
						<td class="py-3 pr-4">Photos downloaded from Connect, the app's fonts, your mindsets</td
						>
						<td class="py-3 pr-4">
							<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/connect</code
							>,
							<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/fonts</code
							>,
							<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
								>~/.editmamei/mindsets</code
							>
						</td>
						<td class="py-3">Until you delete them</td>
					</tr>
					<tr>
						<td class="py-3 pr-4">A problem report you save to a file</td>
						<td class="py-3 pr-4">Your Downloads folder</td>
						<td class="py-3">Until you delete it</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Uninstalling the app does not remove the files in
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">~/.editmamei</code
			>, or the keys in your system keychain.
		</p>

		<h2
			id="changes-the-app-makes-to-other-apps"
			class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand"
		>
			Changes the app makes to other apps
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			When you choose AI apps during setup, the engine adds Editmamei to their settings files:
			Claude Desktop, Claude Code, Cursor or Codex. It records what was there before. Stop using
			Desktop in every AI app puts the earlier setup back, and on Windows the uninstaller does the
			same. On macOS and Linux, the AI apps start Editmamei through a small launcher in
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>~/.editmamei/bin</code
			>. If you remove the app, that launcher runs what each AI app used before, so it keeps
			working. When the app moves an AI app's entry to that launcher, it notes when and which app in
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>~/.editmamei/desktop-repoints.json</code
			>, and a problem report's diagnostics include that note. The app can also switch the Editmamei
			extension in Claude Desktop off and back on. These are files on your computer, and nothing
			about them is sent unless you send a problem report.
		</p>

		<div class="mt-12 border-t border-[#ddd6c4] pt-6">
			<a
				href="/engine#how"
				class="text-[15px] font-semibold text-brand underline underline-offset-2"
			>
				See how it fits together on the Engine page →
			</a>
		</div>
	</div>
</section>

<section id="legal" class="border-t border-[#ddd6c4] bg-paper py-16 md:py-20">
	<div class="mx-auto max-w-3xl px-4">
		<h2 class="text-2xl font-bold tracking-[-0.02em] text-brand">
			Your rights, and the legal basis
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Who is responsible for this data, the basis for collecting each kind, how long it is kept, and
			what you can require us to do. This applies to everyone, not only to people in the EU or UK.
		</p>
		<dl class="mt-6 space-y-4 text-[16px] leading-relaxed text-neutral-700">
			<div>
				<dt class="font-semibold text-brand">Controller</dt>
				<dd class="mt-1">
					EMBD Artifacts LLC, doing business as Editmamei. Contact us at
					<a href="/contact" class="font-semibold text-brand underline underline-offset-2"
						>editmamei.com/contact</a
					>.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">The install ID</dt>
				<dd class="mt-1">
					A random value generated on your machine. It is not derived from your name, account,
					email, hardware, or anything else about you, and on its own it identifies nobody. It is
					stable across sessions, and stable identifiers can be correlated with other information,
					so data protection law classifies it as <em>pseudonymous</em> rather than anonymous: personal
					data, and subject to the rights below.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Lawful basis</dt>
				<dd class="mt-1">
					Usage statistics, the app's events and feature names (on by default) rest on legitimate
					interests: identifying defects, and establishing which features are used, and on which
					versions and setups. You have the right to object, and the settings are the mechanism.
					Diagnostic detail (off by default) rests on consent, given by enabling it and withdrawn by
					disabling it. A problem report rests on your consent, given when you press Send; you can
					withdraw it by asking us to delete the report. Usage and diagnostics are independent:
					switching usage off stops feature names and the app's events too, but does not switch
					diagnostics off.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Retention</dt>
				<dd class="mt-1">
					Per-install daily counts, from the engine and from the app: 24 months from the day they
					cover. The install record, and the app's record of an install: 24 months after the install
					or app was last seen, and your latest answer to a consent question goes with it. Opt-in
					diagnostic records: 90 days. Daily feature names, consent counts and the app's per-model
					counts carry no install ID: 24 months. Problem reports, with their picture and email
					address: 90 days. All deleted automatically. Other aggregate daily totals carry no install
					ID and are not subject to these windows.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Your rights</dt>
				<dd class="mt-1">
					Access, rectification, erasure, and objection. Your install ID is the reference for usage
					data; print it with
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
						>editmamei config get telemetry.install_id</code
					>
					and send it to us with your request. For a problem report, the report ID is enough. Two limits
					apply: erasure removes the stored records but does not stop collection, because the same ID
					remains in your settings file, so disable usage statistics first if you want both; and aggregate
					daily totals were summed on arrival with no ID attached, so they cannot be recalculated to exclude
					a single install. Usage data stores no email address, account or IP address alongside the install
					ID, so without the ID we cannot find your records. A problem report sent with usage statistics
					on stores the install ID, and your email address if you typed one.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Processing</dt>
				<dd class="mt-1">
					Editmamei's own infrastructure, on Cloudflare and on equipment we operate. No third-party
					analytics processor. Usage data is not sold, shared, or used for advertising. Your IP
					address reaches that infrastructure with each request, as it does with any web request. It
					is used to rate-limit abuse and is not written to the usage store or the reports store.
					Three values the network edge derives from the connection are recorded with your install
					ID in usage data: country, time zone, and the datacenter that served the request.
				</dd>
			</div>
		</dl>
		<p class="mt-6 text-[16px] leading-relaxed text-neutral-700">
			Every field the software sends is documented one by one in the
			<a
				href="https://github.com/editmamei/editmamei/blob/main/docs/privacy.md"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">privacy reference</a
			>.
		</p>
	</div>
</section>

<section id="cookies" class="border-t border-[#ddd6c4] bg-cream py-16 md:py-20">
	<div class="mx-auto max-w-3xl px-4">
		<h2 class="text-2xl font-bold tracking-[-0.02em] text-brand">This website</h2>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Everything above is about Editmamei Desktop and the Editmamei engine. This marketing site is a
			separate system with its own, ordinary analytics.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			It uses <a
				href="https://clarity.microsoft.com"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">Microsoft Clarity</a
			> for analytics: session recordings and heatmaps that help us understand how visitors use the site.
			Clarity operates in two modes depending on your consent:
		</p>
		<ul class="mt-4 space-y-2 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">No cookies (default).</strong> If you decline or haven't
				yet made a choice, Clarity runs without setting any cookies. No cookies are persisted to your
				device; Clarity may use session storage to correlate page views within a single tab, which is
				cleared when the tab closes.
			</li>
			<li>
				<strong class="font-semibold text-brand">With cookies (if you accept).</strong>
				Clarity sets two first-party cookies:
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">_clck</code>
				(persists a user ID across sessions, expires in 1 year) and
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">_clsk</code>
				(ties page views within a session, expires in 30 minutes). Both are set by
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>editmamei.com</code
				>
				and processed by Microsoft per their
				<a
					href="https://privacy.microsoft.com/en-us/privacystatement"
					rel="noopener noreferrer"
					class="font-semibold text-brand underline underline-offset-2">privacy statement</a
				>.
			</li>
		</ul>
		<p class="mt-6 text-[16px] leading-relaxed text-neutral-700">
			You can change your choice at any time using the
			<button
				onclick={() => cookieConsent.reopen()}
				class="cursor-pointer font-semibold text-brand underline underline-offset-2"
			>
				Cookie preferences
			</button>
			link in the site footer.
		</p>
		<p class="mt-6 text-[16px] leading-relaxed text-neutral-700">
			The site also uses
			<a
				href="https://www.cloudflare.com/web-analytics/"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">Cloudflare Web Analytics</a
			>
			to count page views and visits, see which sites send visitors here, and measure page speed. It reports
			the page, the referring site, your browser and device type, your country, and load timings. It sets
			no cookies, so it runs whichever choice you make above. The site also counts some actions, such
			as clicks on install and pricing links, using Cloudflare Zaraz. Each count reports the name of the
			action and the page it happened on. Like any request to this site, it reaches Cloudflare with your
			IP address and browser details. It sets no cookies and stores nothing on your device, so it also
			runs whichever choice you make. These counts aren't sent to anyone else. Cloudflare processes this
			data under its
			<a
				href="https://www.cloudflare.com/privacypolicy/"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">privacy policy</a
			>.
		</p>
	</div>
</section>

<section id="email" class="border-t border-[#ddd6c4] bg-paper py-16 md:py-20">
	<div class="mx-auto max-w-3xl px-4">
		<h2 class="text-2xl font-bold tracking-[-0.02em] text-brand">The email list</h2>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			If you sign up for updates, we store the address you gave us and which page or link you signed
			up from, and nothing else. No name, no company, and nothing about how you use Editmamei.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Signing up stores your address right away, marked unconfirmed, and sends you a confirmation
			link that expires after 48 hours. Until you click it, nothing is ever sent to that address
			again. Addresses are held by
			<a
				href="https://resend.com"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">Resend</a
			>, who send the mail on our behalf. Every message has an unsubscribe link, and using it takes
			you off the list immediately.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			The sign-up form uses
			<a
				href="https://www.cloudflare.com/turnstile-privacy-policy/"
				rel="noopener noreferrer"
				class="font-semibold text-brand underline underline-offset-2">Cloudflare Turnstile</a
			> to check that a person, not a script, is signing up. It loads only when you use the form, and
			Cloudflare sees your browser and IP address for that check.
		</p>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			The list is never joined to product telemetry. Telemetry carries a random install identifier
			and never an email address or a name, so there is nothing to connect an address to, and we do
			not try. They are separate systems with separate consent, and we intend to keep it that way.
		</p>
	</div>
</section>
