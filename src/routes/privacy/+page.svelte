<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
	import { CONNECT_PRIVACY_URL } from '#lib/links.ts';
</script>

<Seo
	title="Editmamei Desktop privacy: photos, telemetry, cookies"
	description="What Editmamei Desktop sends (never your photos; content-free usage data you can switch off) and what this site collects. Connect has its own policy."
	path="/privacy"
/>

<PageHero
	eyebrow="Privacy"
	title="What Editmamei Desktop does with your data."
	lede="This page covers Editmamei Desktop, the software you install, and this website."
>
	<p class="max-w-[38em] text-[15px] leading-relaxed text-[#a9bcb4]">
		Editmamei Connect works differently: it receives the photos you send it, to edit them on our
		server, and has
		<a href={CONNECT_PRIVACY_URL} class="font-semibold text-accent underline underline-offset-4"
			>its own Privacy Policy</a
		>.
	</p>
</PageHero>

<section class="bg-paper py-14 md:py-20">
	<div class="mx-auto max-w-3xl px-4">
		<p class="text-[17px] leading-relaxed text-neutral-700">
			Editmamei Desktop runs on your own computer and drives Photoshop or GIMP. Your photos aren't
			uploaded to us. The only usage data Editmamei sends us is content-free, and you can audit it
			and turn it off. The few other requests it makes, listed below, check for updates and handle a
			Pro license, and none of them carries your images. When your AI assistant needs to see an
			edit, a preview goes to that assistant, along with tool results, covered below. The legal
			basis, retention periods and your rights are further down this page.
		</p>

		<h2 class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			What Editmamei never sends to us
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			There is one line we don't cross, on any setting:
		</p>
		<ul class="mt-3 space-y-2.5 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Your images.</strong>
				No photos, previews, thumbnails, layer renders, or other pixel data are ever sent to Editmamei.
				(If you opt in to diagnostics, an error message can name a layer or repeat a value you gave a
				tool; see below.)
			</li>
			<li>
				<strong class="font-semibold text-brand">Your file paths.</strong>
				Full paths are never sent to Editmamei. Tool results can show them to your AI assistant.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your metadata.</strong>
				Camera info, GPS, and author fields are never sent to Editmamei. When your AI assistant inspects
				a document, the camera details it reads, GPS included, go to that assistant with the rest of the
				conversation.
			</li>
		</ul>

		<h2 class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">What Editmamei does send</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Editmamei is built by a small team, so it sends a thin stream of content-free signals that
			show what's working and what's breaking. It follows the way editors like VS Code handle
			telemetry, and every field is documented one by one.
		</p>
		<ul class="mt-4 space-y-3 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Usage and reliability (on by default).</strong>
				Per edit: which tool ran (a Photoshop or a GIMP tool), whether it succeeded, an error category
				if it didn't, and how long it took. Per session: the Editmamei version, your Photoshop version
				(no GIMP version is recorded), your operating system, which AI client connected, which install
				route you used (npx, a global or project-local npm install, the one-click Claude Desktop extension,
				or a source checkout), and a random install ID that is not derived from anything about you. On
				Pro installs, one extra startup signal records whether your Pro add-on actually loaded, so a purchase
				that failed to install is distinguishable from one that's working. No prompts, no arguments, no
				content.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>Feature names (on by default for new installs).</strong
				>
				Daily counts of which editing features were used: which filter, blend mode or effect a tool was
				asked for, and which operations a script used. A tool's option is counted only when its value
				is one of the fixed values that tool declares, and a script operation only when it is on a
				<a
					href="https://github.com/editmamei/editmamei/blob/main/docs/feature-names.md"
					rel="noopener noreferrer"
					class="font-semibold text-brand underline underline-offset-2">published list</a
				>; any other name in a script is counted as
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]">unknown</code>. A
				file path, layer name, text or the script itself is never sent. These counts carry no
				install ID. An install from before this setting existed is asked once, in your AI client,
				before anything is sent, and an unanswered question means off. Your answer is recorded with
				your install ID, so we know who was asked. Turn it off with
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>editmamei config set telemetry.features false</code
				>
				or the Share feature names toggle in Claude Desktop. Switching usage data off stops it too.
			</li>
			<li>
				<strong class="font-semibold text-brand">Diagnostics (off until you turn it on).</strong>
				When you opt in, a sanitized error message and the name of the step that failed, so a bug can
				be traced without you mailing a log by hand. File paths are reduced to bare names; still no image
				content. The message is the error's own text, so it can name a layer, group or channel, or repeat
				a value you gave a tool; those names are sent as written.
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			This data goes to our own infrastructure, not a third-party analytics company. You can see the
			current settings, and switch usage data off entirely, by editing
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>~/.editmamei/settings.json</code
			>
			or running
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei config</code
			>. The file is plain text and yours to inspect at any time.
		</p>

		<h2 class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Other requests Editmamei makes
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Besides usage data, Editmamei makes four other kinds of request. None of them carries images,
			documents or file paths.
		</p>
		<ul class="mt-4 space-y-3 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">Update check (on by default).</strong>
				At startup, Editmamei asks the public npm registry for the latest version number. The request
				carries no identifiers and no usage data, and it is skipped when you're offline. Switch it off
				with
				<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
					>editmamei config set update_check false</code
				>, or with the Check for updates toggle in the Claude Desktop extension settings.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro activation.</strong>
				Activating Pro sends your license key and a hashed device identifier to the licensing service,
				a third-party licensing provider, which assigns an activation ID to that device. The identifier
				is a salted hash, with no raw hostname or username in it.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro license check.</strong>
				About once a day, a Pro install sends your license key and activation ID to the licensing service
				to confirm the license is still valid. This request does not carry the hashed device identifier.
			</li>
			<li>
				<strong class="font-semibold text-brand">Pro module update.</strong>
				Each time Pro starts, Editmamei asks its own delivery service whether a newer Pro module exists,
				and downloads it if so. The request carries your license key, your activation ID and a fixed user-agent
				that is the same for every install. It is separate from the update check above, and the update
				check setting does not switch it off.
			</li>
		</ul>

		<h2 id="problem-reports" class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Problem reports (Editmamei Desktop)
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			The Editmamei Desktop app has a Report a problem button. A report is sent only when you press
			Send, and it is separate from the usage data above. In offline mode the app sends nothing: it
			only offers to save the report as a file on your computer.
		</p>
		<ul class="mt-4 space-y-3 text-[16px] leading-relaxed text-neutral-700">
			<li>
				<strong class="font-semibold text-brand">What is sent.</strong>
				What you wrote, the kind of problem you picked, the app's version, your operating system and processor
				type, and an ID. While usage data is on, that is the random install ID. While usage data is off,
				or offline mode is on, it is a random ID made just for that run of the app, so the report, and
				any email address in it, can't be matched to usage data.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>Diagnostics (on, and you can turn them off).</strong
				>
				The app's recent log and errors, whether Photoshop and GIMP were found, which AI apps were found,
				and the engine's own diagnostic summary. See exactly what's sent shows the full text before you
				send it. API keys, license keys and sign-in tokens the app recognizes are removed first, and file
				paths are cut down to the file name. A key in a form the app does not recognize can still get
				through, so read the full text if you pasted something unusual.
			</li>
			<li>
				<strong class="font-semibold text-brand"
					>A picture of the app window (off by default).</strong
				>
				Only if you turn it on, every time. It shows the app window only, and it can show your photo or
				your chat, so the app shows you the picture before you send it.
			</li>
			<li>
				<strong class="font-semibold text-brand">Your email address (optional).</strong>
				Only if you type one, so we can reply. It is deleted with the report.
			</li>
		</ul>
		<p class="mt-4 text-[16px] leading-relaxed text-neutral-700">
			Reports go to our own server, separate from usage data. Your IP address is used only to limit
			how often, and how much, can be sent, and it is not stored. To count a day's reports from one
			address, the server keeps a one-way fingerprint made with a key that changes daily, never the
			address, and deletes those counts the next day. Only the Editmamei team can read reports, and
			each one is deleted 90 days after it arrives, with its picture and email address. After you
			send a report, the app shows its ID (like R-7F3K2Q). To have it deleted sooner, email
			<a
				href="mailto:support@editmamei.com"
				class="font-semibold text-brand underline underline-offset-2">support@editmamei.com</a
			>
			with that ID.
		</p>

		<h2 class="mt-12 text-2xl font-bold tracking-[-0.02em] text-brand">
			Your AI assistant is a cloud service
		</h2>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			The AI assistant you drive Editmamei with is a cloud service. When you ask it to look at an
			image (for example, the visual-verification preview), a preview JPEG goes to
			<em>that AI provider</em>, exactly as if you'd dropped the file into a chat with it. Previews
			are 1024 pixels on the long edge by default, and your AI assistant can ask for up to 8192, so
			a smaller photo can go at full size. Tool results go to the same provider, and they can
			include file paths, layer names, measurements and document metadata. That's a property of
			using a cloud AI, and a function of which assistant you choose, not a hop Editmamei adds.
		</p>
		<p class="mt-3 text-[16px] leading-relaxed text-neutral-700">
			Turning off previews in Editmamei's settings stops preview images going to the AI provider, in
			both Photoshop and GIMP:
			<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
				>editmamei config set privacy.send_previews_to_llm false</code
			>.
		</p>

		<div class="mt-12 border-t border-[#ddd6c4] pt-6">
			<a
				href="/desktop#how"
				class="text-[15px] font-semibold text-brand underline underline-offset-2"
			>
				See how it fits together on the Desktop page →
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
					Usage and reliability data, and feature names (on by default), rest on legitimate
					interests: identifying defects, and establishing which features are used and on which
					Photoshop versions. You have the right to object, and the settings are the mechanism.
					Diagnostic detail (off by default) rests on consent, given by enabling it and withdrawn by
					disabling it. Usage and diagnostics are independent: switching usage off stops feature
					names too, but does not switch diagnostics off.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Retention</dt>
				<dd class="mt-1">
					Per-install daily counts: 24 months from the day they cover. The install record: 24 months
					after the install was last seen, and your latest answer to a consent question goes with
					it. Opt-in diagnostic records: 90 days. Daily feature names and consent counts carry no
					install ID: 24 months. All deleted automatically. Other aggregate daily totals carry no
					install ID and are not subject to these windows.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Your rights</dt>
				<dd class="mt-1">
					Access, rectification, erasure, and objection. Your install ID is the reference for all of
					them; print it with
					<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-[14px]"
						>editmamei config get telemetry.install_id</code
					>
					and send it to us with your request. Two limits apply: erasure removes the stored records but
					does not stop collection, because the same ID remains in your settings file, so disable telemetry
					first if you want both; and aggregate daily totals were summed on arrival with no ID attached,
					so they cannot be recalculated to exclude a single install. Without an install ID we cannot
					locate your records, because no email address, account, or IP address is stored alongside it.
				</dd>
			</div>
			<div>
				<dt class="font-semibold text-brand">Processing</dt>
				<dd class="mt-1">
					Editmamei's own infrastructure, on Cloudflare and on equipment we operate. No third-party
					analytics processor. Telemetry is not sold, shared, or used for advertising. Your IP
					address reaches that infrastructure with the request, as it does with any web request. It
					is used to rate-limit abuse and is not written to the telemetry store. Three values the
					network edge derives from the connection are recorded with your install ID: country, time
					zone, and the datacenter that served the request.
				</dd>
			</div>
		</dl>
		<p class="mt-6 text-[16px] leading-relaxed text-neutral-700">
			Every field Editmamei sends is documented one by one in the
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
			Everything above is about the Editmamei Desktop software. This marketing site is a separate
			system with its own, ordinary analytics.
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
