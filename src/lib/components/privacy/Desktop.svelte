<p class="text-copy text-brand/85">
	This chapter covers Editmamei Desktop, the app you install, and the Editmamei engine inside it,
	which drives Photoshop, GIMP and PhotoCraft. You can also install the engine on its own, as the
	<code class="font-mono text-fine">editmamei</code> package that AI apps such as Claude Desktop, Claude
	Code or Cursor run. Everything below about the engine applies either way.
</p>

<h3 id="the-short-version" class="mt-8 text-card font-bold text-brand">The short version</h3>
<ul class="mt-4 space-y-2.5 text-copy text-brand/85">
	<li>
		Editmamei Desktop runs on your computer, and it drives Photoshop, GIMP or PhotoCraft on the same
		computer.
	</li>
	<li>
		The chat sends your messages, photos and files to the AI provider you choose, straight from your
		computer. Editmamei does not see them, unless the provider you choose is Editmamei AI.
	</li>
	<li>
		Usage statistics are counts, yes-or-no values and words from fixed lists, tied to a random
		install ID. They are on by default. You can turn them off, or turn on offline mode.
	</li>
	<li>A problem report is sent only when you press Send.</li>
	<li>Your chats, settings and keys are kept on your computer.</li>
	<li>
		Remote control is off until you turn it on. While it is on, the names and details of files in
		the folders you share, small pictures of photos there, and previews of the photos an AI app
		opens go through our servers to that app.
	</li>
	<li>
		Photo files go between this computer and your account only when you open, save or add them in
		Cloud photos, ask the chat to, switch that on for Remote control, or turn on the photo folder.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	The legal basis and how long we keep data are at the end of this chapter.
</p>

<h3 id="how-photoshop-and-gimp-are-driven" class="mt-12 text-card font-bold text-brand">
	How your photo editor is driven
</h3>
<p class="mt-3 text-copy text-brand/85">
	The engine runs on your computer and talks to Photoshop, GIMP or PhotoCraft on the same computer.
	It does not send your documents anywhere to edit them. That is so with
	<a href="#remote-control" class="font-semibold text-brand underline underline-offset-4"
		>Remote control</a
	> too. The app's video and graphics tools draw their pages with your system's own web view, on your
	computer. They download no browser.
</p>

<h3 id="the-chat-and-your-ai-provider" class="mt-12 text-card font-bold text-brand">
	The chat and your AI provider
</h3>
<p class="mt-3 text-copy text-brand/85">
	The app's chat works with the AI provider you pick in Settings, then AI providers:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">Ollama</strong>, which runs on your computer.
	</li>
	<li>
		<strong class="font-semibold text-brand">Anthropic, OpenAI, Google Gemini or OpenRouter</strong
		>, with your own API key.
	</li>
	<li>
		<strong class="font-semibold text-brand">Other:</strong> any service that speaks the OpenAI API, on
		your computer or hosted, such as LM Studio or a server you run yourself.
	</li>
	<li>
		<strong class="font-semibold text-brand">Editmamei AI</strong>, our own hosted service, once you
		sign in to your Editmamei account (see below).
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	When you use the chat, these go from your computer straight to the provider you chose, under that
	provider's own terms and privacy policy:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>What you type, and the conversation so far.</li>
	<li>
		Photos and files you attach. A photo is reduced to 1568 pixels on its long side first. A PDF of
		up to 10 MB can go as the file itself to a model that reads PDFs. For other documents and text
		files, their text goes.
	</li>
	<li>
		What the editing tools return: preview images of your document, and details such as layer names,
		measurements, file names and paths, and photo metadata. Metadata can include camera details and
		GPS location.
	</li>
	<li>
		What is in a folder, when the assistant looks in one: the names and sizes of the files, and for
		photos their pixel size, date, camera, stars, title and keywords. With previews on, it can also
		get small pictures of the photos, up to 20 at a time. Looking in a folder never gives it a
		photo's GPS position.
	</li>
	<li>
		What is in your cloud photos, when the assistant looks there: the names, albums, sizes and dates
		of the photos.
	</li>
	<li>
		The chat's instructions to the model. These include the paths of your working folder, your
		temporary folder and the folder where the app saves files. A path like this often includes your
		user name on the computer.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	Editmamei does not receive any of this, unless you choose Editmamei AI. The app's window cannot
	reach the internet itself. Every request to a provider is made by the app, to the address you set
	up for that provider.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">On your own computer.</strong> With Ollama, or another
	provider at an address on this computer, the conversation stays on your computer. Ollama can also
	run on another computer if you turn on Allow another host, and then the conversation goes there.
	For any other provider, the app sends to the address you entered: any
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">https://</code>
	address, or a plain
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">http://</code>
	address only on this computer.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Your keys.</strong> An API key goes only to the provider it
	belongs to. When you add a provider, the app also asks it for its list of models, using your key.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Editmamei AI.</strong> Editmamei AI is optional, and the
	chat works without it. When you choose it, everything listed above goes to Editmamei AI's server
	instead of another provider's, and
	<a href="#ai" class="font-semibold text-brand underline underline-offset-4">its own chapter</a> applies.
	While you are signed in, the app also asks for the credits you have left and what used them, and lists
	your cloud photos when you open that page. Your sign-in is kept in your computer's own password store.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">What you control:</strong>
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">Let the AI see previews,</strong> in Settings, then
		General, stops the editing tools from returning images to the model. It covers Photoshop, GIMP
		and PhotoCraft. Photos you attach yourself still go. From a terminal:
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>npx -y editmamei config set privacy.send_previews_to_llm false</code
		>.
	</li>
	<li>
		<strong class="font-semibold text-brand">Sees photos,</strong> set per model, sends that model no
		images at all.
	</li>
	<li>
		<strong class="font-semibold text-brand">The working folder.</strong> The assistant can open files
		in the working folder you set in Settings, and in folders you allow for a chat, without asking. Opening
		a file anywhere else asks you first.
	</li>
</ul>

<h3 id="using-the-engine-from-another-ai-app" class="mt-12 text-card font-bold text-brand">
	Using the engine from another AI app
</h3>
<p class="mt-3 text-copy text-brand/85">
	If you use the engine from another AI app, such as Claude Desktop, Claude Code, Cursor or Codex,
	that app talks to its own AI service under its own terms. When the assistant looks at an edit, a
	preview JPEG goes to that app and its AI service, as if you had dropped the file into a chat with
	it. Previews are 1024 pixels on the long edge by default, and the assistant can ask for up to
	8192, so a smaller photo can go at full size. Tool results go the same way, and they can include
	file paths, layer names, measurements and document metadata. When the assistant looks for a photo
	in a folder you name, they also include the date, camera, stars, title and keywords of the photos
	there, but never their GPS position. That is how a cloud AI works, and it depends on which
	assistant you choose. Editmamei is not in between. The same previews setting applies, also to the
	small pictures of photos in a folder.
</p>

<h3 id="remote-control" class="mt-12 text-card font-bold text-brand">Remote control</h3>
<p class="mt-3 text-copy text-brand/85">
	Remote control lets you edit the photos on this computer from Editmamei Chat, or from another AI
	app on any device. It is off until you turn it on. It works only after you sign in, choose which
	folders to share, and turn it on. It then stays on, also with the app's window closed, until you
	turn it off or quit the app. On Windows and Mac you can choose to have it turn on by itself each
	time you sign in to the computer. That is off unless you choose it.
</p>
<p class="mt-4 text-copy text-brand/85">
	While it is on, these leave your computer, and only when the AI app asks for them:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		The names of the files and folders inside the folders you share, and where those folders are on
		your computer. A path like this often includes your user name on the computer.
	</li>
	<li>
		Details of the photos in those folders, also ones the AI app does not open: the size, date
		taken, camera, star rating, title and keywords. A list of files never says where a photo was
		taken.
	</li>
	<li>
		Small numbered pictures of up to 20 photos at a time from those folders, so the AI app can find
		the right one, unless you switch previews off.
	</li>
	<li>
		Facts about a photo the AI app opens: its size, its layers and any text in them, its colors, and
		the details saved in the file, such as the camera, title and copyright.
	</li>
	<li>
		Previews of a photo it opens, at most 2048 pixels on the long side, unless you switch previews
		off. A preview can show one part of a photo up close.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	The edits are made on your computer, and finished photos are saved there. The photo files
	themselves stay there too, unless you turn on one of these two switches. Both are off until you
	do:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">Get photos you add.</strong>
		A photo you added on another device, such as your phone, is copied to the folder you chose for finished
		photos when an AI app opens it.
	</li>
	<li>
		<strong class="font-semibold text-brand">Send finished photos.</strong> A finished photo that was
		made from one in your account is copied there after it is saved. Any other finished photo is sent
		only when the AI app is asked to. Files with layers are never sent.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	These files go straight between your computer and Editmamei Connect, not through the relay, and
	never to the AI model.
	<a href="#connect" class="font-semibold text-brand underline underline-offset-4"
		>Connect's chapter</a
	> says how long your account keeps them.
</p>
<p class="mt-4 text-copy text-brand/85">
	All of this goes through Editmamei Connect and our relay, both hosted by Cloudflare, to the AI app
	you use. They pass it on and don't keep it. What the AI app does with it is up to that company's
	own policy. In Editmamei Chat,
	<a href="#chat" class="font-semibold text-brand underline underline-offset-4">the Chat chapter</a>
	says what is kept, and
	<a href="#connect" class="font-semibold text-brand underline underline-offset-4"
		>Connect's chapter</a
	> says what your account keeps about your computer.
</p>
<p class="mt-4 text-copy text-brand/85">
	On your computer, the app keeps a list of the newest 300 things AI apps did: when, which app, what
	it did and the photo's file name. You can clear it. The key that identifies your computer is kept
	in your system keychain, until you forget the computer.
</p>

<h3 id="photo-folder" class="mt-12 text-card font-bold text-brand">
	Your photo storage as a folder
</h3>
<p class="mt-3 text-copy text-brand/85">
	If your plan has photo storage, Editmamei Desktop on Windows can show those photos as a folder in
	File Explorer. It is off until you turn it on. While it is on:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		Every photo you put in the folder is uploaded to your account and kept there. So is a photo you
		save again: the original stays beside it.
	</li>
	<li>
		A photo in your account is downloaded when you, or a program on your computer, open it. Until
		then only its name, size and date are on your computer.
	</li>
	<li>
		What you rename, move or delete in the folder is renamed, moved or put in the trash in your
		account.
	</li>
	<li>
		The app asks Connect for changes every 10 seconds while you use the computer, and every minute
		when you don't. It also starts when you sign in to Windows, without a window. You can switch
		that off.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	No AI app is part of this. When you turn the folder off, the photos you downloaded stay on your
	computer as ordinary files, and the rest are in your account only.
</p>

<h3 id="what-editmamei-does-not-send-us" class="mt-12 text-card font-bold text-brand">
	What Editmamei's software does not send us
</h3>
<p class="mt-3 text-copy text-brand/85">
	Unless you choose Editmamei AI for the chat, add photos to your account, turn on Remote control or
	the photo folder, or attach a picture of the app window to a problem report, Editmamei's software
	does not send us:
</p>
<ul class="mt-3 space-y-2.5 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">Your photos.</strong> No photos, previews, thumbnails, layer
		renders or other pixels.
	</li>
	<li>
		<strong class="font-semibold text-brand">Your chats.</strong> No messages, replies or attached files.
	</li>
	<li>
		<strong class="font-semibold text-brand">Your file paths.</strong> Full paths are not sent to us.
		Where a file name appears in diagnostics or a problem report, its folders are cut off first.
	</li>
	<li>
		<strong class="font-semibold text-brand">Your metadata.</strong> No camera details, GPS or author
		fields.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	Two things you choose to send can contain words from your work. Diagnostic detail, if you turn it
	on, can name a layer, group or channel, or repeat a value you gave a tool. A problem report
	contains what you write. Both are described below.
</p>

<h3 id="usage-statistics" class="mt-12 text-card font-bold text-brand">Usage statistics</h3>
<p class="mt-3 text-copy text-brand/85">
	Editmamei is built by a small team, so the software sends a thin stream of content-free signals
	that show what's working and what's breaking. It follows the way editors like VS Code handle
	telemetry, and every field is documented one by one in the
	<a
		href="https://github.com/editmamei/editmamei/blob/main/docs/privacy.md"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">privacy reference</a
	>.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">From the engine (on by default).</strong> Per edit: which tool
	ran, whether it succeeded, an error category if it didn't, and how long it took. Per session: the Editmamei
	version, your Photoshop version (no GIMP or PhotoCraft version is recorded), your operating system,
	which AI app connected (the app's own chat counts as one), which install route you used (npx, a global
	or project-local npm install, the one-click Claude Desktop extension, the Claude plugin, the Desktop
	app, or a source checkout), and a random install ID that is not derived from anything about you. On
	Pro installs, one extra startup signal records whether your Pro add-on loaded, so a purchase that failed
	to install is distinguishable from one that's working. No prompts, no arguments, no content.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">From the Desktop app (on by default).</strong> The app adds
	a few events of its own, with the same install ID. Once per launch: whether the engine started and how
	long it took, whether Photoshop and GIMP were found, whether this is the first launch, whether an update
	installed, how many AI models you added for each provider type, which provider type the chat is set
	to, which AI apps were set to use the app, whether a Pro license key has been entered (never the key),
	and the chat's approval setting. Once per session: how long the app was open, how many times each of
	Home, Chat, Mindsets, Cloud photos and Settings was opened, how many chat runs, model replies and tool
	calls there were and how the runs ended, and how often the engine stopped. On Windows, the uninstaller
	sends one last event saying the app was removed.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Provider types and model names.</strong> The app reports
	provider types: Anthropic, OpenAI, Gemini, OpenRouter, Ollama or other. A provider at any other
	address counts as other, and that includes Editmamei AI. The app also counts use per model. It
	sends a model's name only when the name matches a fixed rule for public model names, set out in
	the
	<a
		href="https://github.com/editmamei/editmamei/blob/main/docs/privacy.md"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">privacy reference</a
	>. Any other name is sent as
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">custom</code>, so a model
	you named yourself stays on your computer. These per-model counts, and the counts of error types,
	carry no install ID.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Feature names (on by default for new installs).</strong>
	Daily counts of which editing features were used: which filter, blend mode or effect a tool was asked
	for, and which operations a script used. A tool's option is counted only when its value is one of the
	fixed values that tool declares, and a script operation only when it is on a
	<a
		href="https://github.com/editmamei/editmamei/blob/main/docs/feature-names.md"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">published list</a
	>; any other name in a script is counted as
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">unknown</code>. A file
	path, layer name, text or the script itself is never sent. These counts carry no install ID. An
	install from before this setting existed is asked once, in your AI app, before anything is sent,
	and an unanswered question means off. Your answer is recorded with your install ID, so we know who
	was asked. Turn it off with
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>npx -y editmamei config set telemetry.features false</code
	>
	or the Share feature names toggle in Claude Desktop. Switching usage statistics off stops it too.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Diagnostic detail (off until you turn it on).</strong>
	When you opt in, a sanitized error message and the name of the step that failed, so a bug can be traced
	without you mailing a log by hand. File paths are reduced to bare names; still no image content. The
	message is the error's own text, so it can name a layer, group or channel, or repeat a value you gave
	a tool; those names are sent as written.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">What none of it carries:</strong> what you type or what the
	assistant says, API keys, the addresses of your providers, file names or paths (outside opt-in diagnostics,
	as above), anything from a photo, a custom mindset's name or text, or a time more precise than the day.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Turning it off.</strong> In the app: Settings, then
	General, then Usage statistics and Diagnostic detail. From a terminal:
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>npx -y editmamei config set telemetry.usage false</code
	>. In Claude Desktop: the extension's Share usage stats toggle. The app's events follow the same
	Usage statistics setting, and turning it off deletes anything the app had not sent yet. All of
	these settings live in
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>~/.editmamei/settings.json</code
	>, a plain text file that is yours to read at any time.
</p>
<p class="mt-4 text-copy text-brand/85">
	This data goes to our own infrastructure, not a third-party analytics company.
</p>

<h3 id="offline-mode" class="mt-12 text-card font-bold text-brand">Offline mode</h3>
<p class="mt-3 text-copy text-brand/85">
	Offline mode, in Settings, then General, or
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>npx -y editmamei config set offline true</code
	>, keeps usage statistics, feature names, diagnostic detail and the engine's update check off,
	including the app's own events. While it is on, the app does not send problem reports: it offers
	to save them to a file instead, and it does not check for app updates when it opens. Things you
	set up yourself still connect: your AI provider, your Editmamei account, Remote control, the photo
	folder, a Pro license and its module updates, and an app update you ask for. The font download
	described below does not happen in offline mode. An engine that is already running follows offline
	mode from its next start.
</p>

<h3 id="other-requests-the-software-makes" class="mt-12 text-card font-bold text-brand">
	Other requests the software makes
</h3>
<p class="mt-3 text-copy text-brand/85">
	None of these carries your images, documents or file paths.
</p>
<ul class="mt-4 space-y-3 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">Engine update check (on by default).</strong>
		At startup, the engine asks the public npm registry for the latest version number. The request carries
		no identifiers and no usage data, and it is skipped when you're offline. In the app, this is Tell
		AI apps about new engine versions. Or run
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>npx -y editmamei config set update_check false</code
		>, or use the Check for updates toggle in the Claude Desktop extension settings.
	</li>
	<li>
		<strong class="font-semibold text-brand">App updates.</strong>
		The app can check for a new version of itself when it opens, and once a day while it stays open. This
		is on for new installs. If you already had the app, it asks you first and stays off until you say
		yes. Change it in Settings, then General, under Check for app updates (Check for app updates at launch
		in versions before 0.12.8, which check only when they open). App versions without that setting check
		only when you press Check for updates, which always works. The app asks
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>downloads.editmamei.com</code
		>
		for the latest version, with no install ID. Nothing installs until you choose to. The update is then
		downloaded from there and checked against Editmamei's signature before it installs.
	</li>
	<li>
		<strong class="font-semibold text-brand">Installing from a terminal.</strong>
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>npx -y editmamei install</code
		>
		downloads the engine from the public npm registry. If you choose Desktop, it reads the list of app
		versions and downloads the installer from
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>downloads.editmamei.com</code
		>, checked against Editmamei's signature before it runs. The one-line installers (install.ps1 on
		Windows, install.sh on Mac and Linux) download the app from
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>downloads.editmamei.com</code
		>
		and check it against the fingerprint written in the script. None of these requests carry an install
		ID. On Linux, your package manager may also fetch the libraries the app needs from your distribution.
	</li>
	<li>
		<strong class="font-semibold text-brand">Pro activation.</strong>
		Activating Pro, in the app or from a terminal, sends your license key and a hashed device identifier
		to the licensing service, a third-party licensing provider, which assigns an activation ID to that
		device. The identifier is a salted hash, with no raw hostname or username in it. If you have an Editmamei
		account under the email you bought Pro with, it can show you your key and the computers using it.
		Desktop does not send your account anything for this.
	</li>
	<li>
		<strong class="font-semibold text-brand">Pro license check.</strong>
		About once a day, a Pro install sends your license key and activation ID to the licensing service
		to confirm the license is still valid. This request does not carry the hashed device identifier.
	</li>
	<li>
		<strong class="font-semibold text-brand">Pro module update.</strong>
		Each time Pro starts, the engine asks Editmamei's own delivery service whether a newer Pro module
		exists, and downloads it if so. The request carries your license key, your activation ID and a fixed
		user-agent that is the same for every install. From the Desktop app, it also names the app's module
		channel, which is the same for every app install. The update check setting does not switch it off.
	</li>
	<li>
		<strong class="font-semibold text-brand">Your Editmamei account (only if you sign in).</strong>
		Signing in from the app opens the sign-in page of Editmamei Connect, which holds your account, in
		your browser. The app keeps the sign-in in your system keychain. While you are signed in, the app
		asks Connect for the Photos page and your list of photos when you open Cloud photos, and passes on
		what you change there, such as a name, an album or the trash. It downloads a photo you pick to
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
			>~/.editmamei/connect</code
		>. Signing out asks Connect to end the sign-in. Cloud photos uploads a photo to your account
		only when you add one there, say yes when the chat asks to, or turn on the photo folder. When a
		photo in your account has no small picture, the app makes one and uploads that. What Connect
		does with your account is in
		<a href="#connect" class="font-semibold text-brand underline underline-offset-4"
			>Connect's chapter</a
		>.
	</li>
	<li>
		<strong class="font-semibold text-brand">Pro through your account (only if you sign in).</strong
		>
		When you sign in, and when the app starts or comes back from a purchase without a working Pro license,
		it asks your Editmamei account whether you have one. If you do, the account passes your license key
		to the app, which activates it as if you had pasted it (see "Pro activation"). The key is saved on
		your computer, never in your account. Signing out turns off Pro that came this way and tells the licensing
		service that this computer no longer uses the license. You can use Pro without an account by pasting
		your key instead.
	</li>
	<li>
		<strong class="font-semibold text-brand">Fonts and recorded instruments (Pro).</strong>
		The graphics and video tools draw with fonts from Google's public collection. A font that is not yet
		on your computer is downloaded from GitHub the first time it is needed. The sound tool downloads a
		recorded instrument from downloads.editmamei.com the first time it plays one. Each file is kept on
		your computer. Nothing about you or your photos is sent, but like any download, the server sees your
		IP address. Offline mode stops both.
	</li>
</ul>

<h3 id="problem-reports" class="mt-12 text-card font-bold text-brand">Problem reports</h3>
<p class="mt-3 text-copy text-brand/85">
	The app has a Report a problem button, on the sidebar and the Home screen. A report is sent only
	when you press Send, and it is separate from usage statistics. In offline mode the app sends
	nothing: it only offers to save the report as a file on your computer.
</p>
<ul class="mt-4 space-y-3 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">What is sent.</strong>
		What you wrote, the kind of problem you picked, the app's version, and your operating system and processor
		type. If usage statistics are on, your install ID goes too. If they are off, the report carries a
		random ID that lasts only until the app closes, so it can't be linked to usage data.
	</li>
	<li>
		<strong class="font-semibold text-brand">Diagnostics (on, and you can turn them off).</strong>
		The app's state as its Home and Settings screens show it, including your Photoshop version, your plan
		and whether a license key is active (never the key itself), your main settings, and which AI provider
		and model the chat uses. They also have the app's recent log and errors, which AI apps were found
		and set up, and the engine's own diagnostic summary. That summary includes a short, cleaned tail of
		Claude Desktop's log, with the content of every message removed, when that log exists. See exactly
		what's sent shows the full text before you send it. API keys, license keys and sign-in tokens the
		app recognizes are removed first, and file paths are cut down to the file name. A key in a form the
		app does not recognize can still get through, so read the full text if you pasted something unusual.
	</li>
	<li>
		<strong class="font-semibold text-brand">A picture of the app window (off by default).</strong>
		Only if you turn it on, every time. It shows the app window only, never the rest of your screen. It
		can show your photo or your chat, so the app shows you the picture before you send it.
	</li>
	<li>
		<strong class="font-semibold text-brand">Your email address (optional).</strong>
		Only if you type one, so we can reply. It is deleted with the report.
	</li>
</ul>
<p class="mt-4 text-copy text-brand/85">
	Reports go to our own server at
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>reports.editmamei.com</code
	>, run on Cloudflare, separate from usage statistics. Your IP address is used only to limit how
	often and how much can be sent, and it is not stored: to count each day's total, we keep a one-way
	fingerprint of it, made with a key that changes every day, and delete those counts the next day.
	The Editmamei team reads reports. To help look into a report, we may also use Anthropic's Claude,
	an AI service acting as our processor. It reads what you wrote and the diagnostics, with your
	email address, your install ID and the names of folders in your home folder taken out first. It
	never gets your picture. How Anthropic handles it is in
	<a
		href="https://privacy.claude.com"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">Anthropic's privacy center</a
	>. What we keep from that work is a short technical note about our own code, with none of your
	words, your email, your install ID or your picture, so it is kept after the report itself is
	deleted. Each one is deleted 90 days after it arrives, with its picture and email address. After
	you send a report, the app shows its ID (like R-7F3K2Q). To have it deleted sooner, email
	<a
		href="mailto:support@editmamei.com"
		class="font-semibold text-brand underline underline-offset-4">support@editmamei.com</a
	>
	with that ID.
</p>
<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Diagnostic files you make yourself.</strong> The engine
	can also save a diagnostic file to your Downloads folder, with
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">editmamei report</code>
	or when your assistant uses its report tool. Nothing uploads that file. You read it, then share it if
	you choose. It holds recent engine log lines, your versions, your install ID and a content-free list
	of recent tool calls, with file paths reduced to file names.
</p>

<h3 id="what-stays-on-your-computer" class="mt-12 text-card font-bold text-brand">
	What stays on your computer
</h3>
<div class="mt-4 overflow-x-auto">
	<table class="w-full min-w-[32rem] border-collapse text-left text-copy text-brand/85">
		<thead>
			<tr class="border-b border-brand/20 text-brand">
				<th scope="col" class="py-2 pr-4 font-semibold">What</th>
				<th scope="col" class="py-2 pr-4 font-semibold">Where</th>
				<th scope="col" class="py-2 font-semibold">How long</th>
			</tr>
		</thead>
		<tbody class="align-top">
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">
					Saved chats: your messages, the replies, tool results, and the photos in the chat (up to
					64 MB of photos per chat). A PDF is not kept, but its text is.
				</td>
				<td class="py-3 pr-4"
					>The app's data folder, in <code
						class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">chats</code
					></td
				>
				<td class="py-3">
					The newest 100 chats. Saving the 101st deletes the oldest. Delete one chat, or all of them
					in Settings. Turn off Save chats in Settings to stop saving.
				</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4"
					>Your AI providers: names, addresses and model settings, with no keys</td
				>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>providers.json</code
					> in the app's settings folder</td
				>
				<td class="py-3">Until you remove the provider</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">API keys and the sign-in to your Editmamei account</td>
				<td class="py-3 pr-4">
					Your system keychain (Windows Credential Manager, macOS Keychain, or the Secret Service on
					Linux). On Linux without a working keychain:
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">keys.json</code>
					in the app's settings folder, readable only by your user account. Settings tells you when that
					file is in use.
				</td>
				<td class="py-3">Until you remove the key or sign out</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">The Editmamei AI key</td>
				<td class="py-3 pr-4">
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>editmamei-ai-key.json</code
					>
					in the app's settings folder, on every system. On macOS and Linux it is readable only by your
					user account.
				</td>
				<td class="py-3">Until you remove it</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Remote control: the folders you share and your switches</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>remote.json</code
					> in the app's settings folder</td
				>
				<td class="py-3">Until you delete it</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Remote control: what AI apps did, the newest 300</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>remote-activity.json</code
					> in the app's data folder</td
				>
				<td class="py-3">Until you clear the list</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4"
					>Photos copied to and from your account: which file here is which photo there</td
				>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>remote-photos.json</code
					>,
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>photo-folder.json</code
					>
					and
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>photo-folder-known.json</code
					> in the app's folders</td
				>
				<td class="py-3">Until you delete them</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4"
					>The key that identifies this computer for Remote control and your stored photos</td
				>
				<td class="py-3 pr-4">Your system keychain, as above</td>
				<td class="py-3">Until you forget the computer in the app</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Your Pro license key</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/license.json</code
					></td
				>
				<td class="py-3">Until you deactivate</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Settings, and the install ID</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/settings.json</code
					></td
				>
				<td class="py-3">Until you delete it</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Usage statistics not sent yet</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/desktop-telemetry.json</code
					>, and the engine's own small queue</td
				>
				<td class="py-3">Sent at the next launch; deleted when you turn usage statistics off</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Engine session logs</td>
				<td class="py-3 pr-4"
					><code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/sessions/</code
					></td
				>
				<td class="py-3">No automatic cleanup. Delete them whenever you like.</td>
			</tr>
			<tr class="border-b border-brand/20">
				<td class="py-3 pr-4">Photos downloaded from Connect, the app's fonts, your mindsets</td>
				<td class="py-3 pr-4">
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/connect</code
					>,
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
						>~/.editmamei/fonts</code
					>,
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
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
<p class="mt-4 text-copy text-brand/85">
	Uninstalling the app does not remove the files in
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">~/.editmamei</code>, or
	the keys in your system keychain.
</p>

<h3 id="changes-the-app-makes-to-other-apps" class="mt-12 text-card font-bold text-brand">
	Changes the app makes to other apps
</h3>
<p class="mt-3 text-copy text-brand/85">
	When you choose AI apps during setup, the engine adds Editmamei to their settings files: Claude
	Desktop, Claude Code, Cursor or Codex. It records what was there before. Stop using Desktop in
	every AI app puts the earlier setup back, and on Windows the uninstaller does the same. On macOS
	and Linux, the AI apps start Editmamei through a small launcher in
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">~/.editmamei/bin</code>.
	If you remove the app, that launcher runs what each AI app used before, so it keeps working. When
	the app moves an AI app's entry to that launcher, it notes when and which app in
	<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
		>~/.editmamei/desktop-repoints.json</code
	>, and a problem report's diagnostics include that note. The app can also switch the Editmamei
	extension in Claude Desktop off and back on. These are files on your computer, and nothing about
	them is sent unless you send a problem report.
</p>

<h3 id="desktop-legal" class="mt-12 text-card font-bold text-brand">
	The legal basis, and how long we keep it
</h3>
<dl class="mt-4 space-y-4 text-copy text-brand/85">
	<div>
		<dt class="font-semibold text-brand">The install ID</dt>
		<dd class="mt-1">
			A random value generated on your machine. It is not derived from your name, account, email,
			hardware, or anything else about you, and on its own it identifies nobody. It is stable across
			sessions, and stable identifiers can be correlated with other information, so data protection
			law classifies it as <em>pseudonymous</em> rather than anonymous: personal data, and subject to
			the rights below.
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
			Per-install daily counts, from the engine and from the app: 24 months from the day they cover.
			The install record, and the app's record of an install: 24 months after the install or app was
			last seen, and your latest answer to a consent question goes with it. Opt-in diagnostic
			records: 90 days. Daily feature names, consent counts and the app's per-model counts carry no
			install ID: 24 months. Problem reports, with their picture and email address: 90 days. All
			deleted automatically. Other aggregate daily totals carry no install ID and are not subject to
			these windows.
		</dd>
	</div>
	<div>
		<dt class="font-semibold text-brand">Asking for your data, or for it to go</dt>
		<dd class="mt-1">
			Access, rectification, erasure, and objection. Your install ID is the reference for usage
			data; print it with
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine"
				>npx -y editmamei config get telemetry.install_id</code
			>
			and send it to us with your request. For a problem report, the report ID is enough. Two limits apply:
			erasure removes the stored records but does not stop collection, because the same ID remains in
			your settings file, so disable usage statistics first if you want both; and aggregate daily totals
			were summed on arrival with no ID attached, so they cannot be recalculated to exclude a single install.
			Usage data stores no email address, account or IP address alongside the install ID, so without the
			ID we cannot find your records. A problem report sent with usage statistics on stores the install
			ID, and your email address if you typed one.
		</dd>
	</div>
	<div>
		<dt class="font-semibold text-brand">Processing</dt>
		<dd class="mt-1">
			Editmamei's own infrastructure, on Cloudflare and on equipment we operate. No third-party
			analytics processor. Usage data is not sold, shared, or used for advertising. Your IP address
			reaches that infrastructure with each request, as it does with any web request. It is used to
			rate-limit abuse and is not written to the usage store or the reports store. Three values the
			network edge derives from the connection are recorded with your install ID in usage data:
			country, time zone, and the datacenter that served the request.
		</dd>
	</div>
</dl>
