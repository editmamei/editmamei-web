<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { PRO_FEATURES_SENTENCE } from '#lib/content/pro-features.ts';
	import {
		CHAT_PAGE,
		CHAT_URL,
		CONNECT_PRIVACY_URL,
		GITHUB_FAQ_DOCS_URL,
		GITHUB_GIMP_DOCS_URL,
		DESKTOP_INSTALL_UNIX,
		DESKTOP_INSTALL_WINDOWS,
		GITHUB_TROUBLESHOOTING_DOCS_URL
	} from '#lib/links.ts';

	type Faq = {
		q: string;
		a: string;
		link?: { href: string; label: string };
		extra?: { href: string; label: string; track: string };
	};

	// Each entry renders once on the page and once in the FAQPage JSON-LD.
	// `a` is the plain-text answer used in both places; the optional `link`
	// renders only on the page, under the answer. The JSON-LD flattens the
	// groups, so a question has to make sense out of its section: anything
	// true of only one product names that product in the question.
	const general: Faq[] = [
		{
			q: 'What is Editmamei?',
			a: `Editmamei lets your AI edit your photos with real editing tools, from what you describe. It comes ${CHAT_URL ? 'four' : 'three'} ways. Editmamei Desktop is an app for Windows, Mac and Linux, with its own chat, that edits in Photoshop, GIMP or PhotoCraft on your computer. Editmamei Engine is the same editing as an MCP server for the AI app you already use. Editmamei Connect is a connector you add to your AI app, such as Claude or ChatGPT: you send a photo, it’s edited on Editmamei’s server, and there’s nothing to install.${CHAT_URL ? ' Editmamei Chat edits in your browser, on a Connect account.' : ''}`
		},
		{
			q: 'Should I use Editmamei Desktop, the Engine or Editmamei Connect?',
			a: 'Desktop if you work in Photoshop, GIMP or PhotoCraft and want an app with its own chat, with each edit as layers in your own document, on your own computer. The Engine if you would rather keep using Claude Code, Cursor or another AI app you already have. Connect if you want to edit from a chat with your AI on any device, including your phone, without installing any editing software.'
		},
		{
			q: 'How is Editmamei different from asking ChatGPT to edit a photo?',
			a: 'Ask a typical AI app to edit your photo and it redraws it: it generates a new picture from yours, so faces, lettering and small details can change, and the size can shrink. With Editmamei, your AI edits the original photo with real editing tools (Photoshop, GIMP or PhotoCraft on your computer, or Connect’s editor on Editmamei’s server), so everything you didn’t ask to change stays as it was. The Desktop page shows one photo after each of four requests.',
			link: { href: '/desktop#compare', label: 'See the example' }
		},
		{
			q: 'Can I edit a photo in ChatGPT without it being redrawn?',
			a: 'Yes. Add Editmamei Connect to ChatGPT as a connector and ask for the edit with Editmamei. ChatGPT then works Connect’s editing tools on your original photo instead of generating a new image, and hands back a download link. Editmamei Connect is also listed as an app in ChatGPT.',
			link: { href: '/connect', label: 'See Editmamei Connect' },
			extra: {
				href: 'https://chatgpt.com/plugins/plugin_asdk_app_6aedbd2d8cc881919acaef935494c0b9',
				label: 'Add to ChatGPT',
				track: 'faq-add-to-chatgpt-clicked'
			}
		},
		{
			q: 'Is Editmamei a web app?',
			a: CHAT_URL
				? 'Editmamei Chat is: it runs in your browser, with nothing to set up. Editmamei Connect is hosted too, and you add it to your AI app as a connector. Editmamei Desktop and Editmamei Engine install on your computer.'
				: 'Editmamei Desktop and Editmamei Engine aren’t: they install on your computer, and nothing runs in a browser. Editmamei Connect is the hosted option. You add it to your AI app as a connector and your photos are edited on Editmamei’s server, so it works in a browser or a phone app with nothing installed.'
		},
		{
			q: 'Does Editmamei upload my photos?',
			a: 'Not on the desktop, unless you choose to. With Editmamei Desktop or Engine the editing happens in Photoshop, GIMP or PhotoCraft on your machine, and your photo files stay there unless you send them to your Editmamei account, for example with Remote control’s switch for finished photos. When you ask your AI app to look at a preview, a small downscaled version goes to that AI provider, the same as if you’d dropped the file into a chat with it. That’s a property of which AI provider you choose; if you pick Editmamei AI in Desktop’s chat, Editmamei is that provider. Desktop’s problem report can also include a picture of the app window, only if you attach one. Editmamei Connect, the cloud option, is different by design: you upload the photos you want edited, they’re edited on Editmamei’s server, and Connect’s chapter of our privacy policy covers what happens to them.'
		},
		{
			q: 'Is Editmamei free?',
			a: `Editmamei Desktop and Engine’s Community edition is free: install the app with one line, or the Engine from npm or as a Claude Desktop extension. ${PRO_FEATURES_SENTENCE} Pro needs a paid license, one for both Desktop and the Engine, with a 7-day free trial on the monthly plan. In GIMP, Pro adds mindsets, photo sets, folder batch, graphics, video and sound; every GIMP editing tool is free. Editmamei Connect uses credits: new accounts start with 250 free credits and get up to 100 free credits each month. Two larger plans, Pro Plus and Pro Max, have everything in Pro, with photo storage, and more credits every month in place of the free ones.`
		},
		{
			q: 'Is there a free trial?',
			a: 'Yes. Editmamei Pro, for Desktop and the Engine, has a 7-day free trial on the monthly plan. It needs a card, and unless you cancel during the trial it turns into the monthly plan automatically. Community is free with no time limit, and if a Pro subscription lapses, Editmamei keeps running as Community rather than locking you out. Pro Plus and Pro Max have no trial. Editmamei Connect has none to start: new accounts get 250 free credits.'
		},
		{
			q: 'Is Editmamei open source?',
			a: 'No. It is fair source. Editmamei Community’s source is public on GitHub under the Functional Source License (FSL-1.1-MIT), which is not an OSI-approved open-source license. You can read, run, modify and redistribute the code for almost anything, including commercial photo-editing work. For two years per release, the license holds back one thing: offering the code in a commercial product or service that competes with Editmamei Community or Pro. After those two years, each version converts to the plain MIT license. Editmamei Pro is a separate, commercially licensed module, and its source is not published. Editmamei Connect is a hosted service, and its source is not published either.',
			link: { href: '/license', label: 'Read the license summary' }
		},
		{
			q: 'Is Editmamei made by Adobe?',
			a: 'No. Editmamei is an independent product. It connects to Adobe Photoshop but is not made by, affiliated with, or endorsed by Adobe.'
		}
	];

	const desktop: Faq[] = [
		{
			q: 'What is Editmamei Desktop?',
			a: 'An app for Windows, Mac and Linux with its own chat. You ask for an edit in plain words, your AI makes it in Photoshop, GIMP or PhotoCraft on your computer, in layers you can keep editing, and the Editmamei Engine comes bundled inside it. It also sets up your other AI apps.',
			link: { href: '/desktop', label: 'See Editmamei Desktop' }
		},
		{
			q: 'How do I install Editmamei Desktop?',
			a: `Paste one line into PowerShell or Terminal. On Windows, paste ${DESKTOP_INSTALL_WINDOWS} into PowerShell. On Mac and Linux, run ${DESKTOP_INSTALL_UNIX}. You can also run npx -y editmamei install.`,
			link: { href: '/desktop/download', label: 'See the install page' }
		},
		{
			q: 'Which AI can the Editmamei Desktop chat use?',
			a: 'Your choice of provider: Anthropic, OpenAI, Google Gemini or OpenRouter, any OpenAI-compatible service, a model you run on your own computer with Ollama, or Editmamei AI, our own hosted service, which comes with your Editmamei account and uses its credits.'
		},
		{
			q: 'Can Editmamei Desktop set up my other AI apps?',
			a: 'Yes. In the app, Settings → AI apps sets up Claude Desktop, Claude Code, Cursor, and the ChatGPT desktop app with Codex, to edit through it. When you remove the app, they get back the setup they had before.'
		},
		{
			q: 'Which computers does Editmamei Desktop run on?',
			a: 'Windows, Mac and Linux. On a Mac it needs macOS 13.5 or later. Photoshop 2026 or later, GIMP 3.2 or PhotoCraft does the editing. On Linux, use GIMP (Flathub has it) or PhotoCraft, since there is no Photoshop for Linux.'
		},
		{
			q: 'Can I edit the photos on my computer from my phone?',
			a: 'Yes, with Pro, also during its free trial. In Editmamei Desktop on Windows or a Mac, sign in with the email address you bought Pro with, turn on Remote control and choose the folders to share. Then ask for an edit from your phone, and Photoshop or PhotoCraft makes it on your computer. The computer has to be on. The photo files stay there unless you switch on sending them. The AI app sees file names, photo details and previews, and you can switch the previews off.',
			link: { href: '/desktop/remote', label: 'See how to set it up' }
		},
		{
			q: 'How do I uninstall Editmamei Desktop?',
			a: 'On Windows, go to Settings → Apps → Editmamei Desktop → Uninstall. On a Mac, open the app, choose Settings → AI apps → Stop using Editmamei Desktop, then drag the app from Applications to the Trash. On Linux, choose Settings → AI apps → Stop using Editmamei Desktop, then run sudo apt remove editmamei-desktop (Ubuntu, Debian) or sudo dnf remove editmamei-desktop (Fedora). On NixOS, do the same and run nix profile remove editmamei-desktop. Your AI apps get back the setup they had before.',
			link: { href: '/desktop/download#remove', label: 'See the removal steps' }
		}
	];

	const engine: Faq[] = [
		{
			q: 'What is Editmamei Engine?',
			a: 'The editing half of Editmamei on its own: an MCP server you add to the AI app you already use, such as Claude Code, Cursor or Claude Desktop. It is on npm as editmamei (npx -y editmamei), and it comes as a one-click Claude Desktop extension and a Claude plugin too. Editmamei Desktop includes it.',
			link: { href: '/engine', label: 'See Editmamei Engine' }
		},
		{
			q: 'Is there an MCP server for Photoshop?',
			a: 'Editmamei Engine is one: a Model Context Protocol (MCP) server for Adobe Photoshop, GIMP and PhotoCraft. Your AI app connects to it, and it drives desktop Photoshop on your computer. You describe the edit, the AI plans the steps, and Photoshop carries them out.'
		},
		{
			q: 'Can Claude or another AI assistant edit photos in Photoshop for me?',
			a: 'Yes: connect Claude Desktop, Claude Code or Cursor to Editmamei Engine, a Photoshop MCP server, and it works the Photoshop tools on your computer, layer by layer, from what you say the photo needs.'
		},
		{
			q: 'Is Editmamei a Photoshop plugin?',
			a: 'No. It is not installed through Adobe’s marketplace and does not run inside Photoshop. It runs alongside Photoshop as a separate local program that sends editing instructions to it.'
		},
		{
			q: 'Do I need Photoshop to use Editmamei Engine?',
			a: 'For Photoshop editing, yes. Editmamei Engine drives desktop Adobe Photoshop and needs an active Photoshop license and an install on the same computer. Its GIMP 3.2 and PhotoCraft support (free) works with no Photoshop installed. Editmamei Connect needs no editing software at all.'
		},
		{
			q: 'Does Editmamei work with GIMP?',
			a: 'Yes, free, with GIMP 3.2 on Windows, macOS or Linux. GIMP runs in the background with nothing installed into it, so there is no window to watch. You follow the work through previews in chat, and every adjustment stays a live filter in the .xcf you open afterwards. It covers adjustments and effects, selections (a subject, the sky or a thing you name too), text, layers and composites, crop and resize, and checkpoints you can restore. It can’t heal or clone yet. The Engine page has a GIMP section on what it does and how to set it up.',
			link: { href: '/engine#gimp', label: 'Using GIMP, on the Engine page' }
		},
		{
			q: 'Does Editmamei work with PhotoCraft?',
			a: 'Yes, free, with PhotoCraft on Windows, macOS or Linux. PhotoCraft is an open-source photo editor. It runs in the PhotoCraft window, where you watch every edit happen, or headless with previews in chat. Adjustments stay adjustment layers, effects stay Smart Filters and masks stay real layer masks you can change by hand. It can also paint brush strokes and heal, clone and spot heal, which run only in PhotoCraft. Generative Remove and sky replacement stay in Photoshop. Pro’s mindsets, photo sets, batches, graphics, videos, warps and scripts work in PhotoCraft too. The Engine page has a PhotoCraft section on how to set it up.',
			link: { href: '/engine#photocraft', label: 'Using PhotoCraft, on the Engine page' }
		},
		{
			q: 'Which Photoshop versions does Editmamei support?',
			a: 'Photoshop 2026 or later, on Windows and macOS. It may also work with earlier versions, back to Photoshop 2020.'
		},
		{
			q: 'Does Editmamei Engine work on Mac, Windows and Linux?',
			a: 'Photoshop editing runs on macOS 13 and later and on Windows 10 and 11. With GIMP or PhotoCraft it also runs on Linux, including GIMP installed from Flathub.'
		},
		{
			q: 'Does Editmamei work with Lightroom or Photoshop Elements?',
			a: 'No. Editmamei works in Photoshop, GIMP and PhotoCraft. Photoshop Elements doesn’t expose the scripting interface that full Photoshop does, and Lightroom isn’t supported either.'
		},
		{
			q: 'What data does Editmamei Engine collect, and how is it used?',
			a: 'Nothing about the content of your edits goes to Editmamei: no images, documents or file paths. Editmamei sends content-free usage data (which tools ran, whether they succeeded, how long they took) tied to a random install ID, so it is pseudonymous rather than anonymous, and, with no install ID, daily counts of which editing features and tool options were used, named only from fixed lists. It is on by default, documented field by field, and you can switch it off in your settings. Editmamei also asks the public npm registry for the latest version at startup, with no identifiers, and you can switch that off. On Pro, activation sends the license key and a hashed device ID to a third-party licensing service, a daily check sends it the key, and each Pro startup asks the Editmamei delivery service, with the key, for a newer Pro module. None of these carry images, documents or file paths. Separately, when your AI app needs to see an edit, a downscaled preview goes to it. The privacy page has the full breakdown.',
			link: { href: '/privacy', label: 'Read the privacy page' }
		},
		{
			q: 'Does Editmamei Engine need an internet connection?',
			a: 'Editing doesn’t. Editmamei Engine drives the editor on your computer without a network call. Your AI app needs one, unless it is a model you run yourself. The requests Editmamei makes (usage data, the update check, and on Pro the license check and the module update) are best-effort and never block an edit, and Pro keeps working offline for up to seven days after its last license check.'
		},
		{
			q: 'Which AI apps work with Editmamei Engine?',
			a: 'Any AI app that supports the Model Context Protocol (MCP). The most common starting points today are Claude Desktop, Claude Code, and Cursor. Claude Desktop is the easiest setup if you are not sure where to begin.'
		},
		{
			q: 'Does Editmamei Engine use my AI credits or tokens?',
			a: 'Tokens, yes. Editmamei Engine has no credit system of its own and never charges per image, but it runs on whatever AI app you connect it to, and every edit spends that app’s tokens. That might mean a subscription, an API key, or a model you run yourself. A first edit is a long session, because the AI is working out the look as it goes. The blog post "What an edit costs" has the measurements.',
			link: { href: '/blog/what-an-edit-costs', label: 'Read "What an edit costs"' }
		},
		{
			q: 'Can AI automate Photoshop, like applying one look to a whole shoot?',
			a: 'Yes, in two parts, both in Pro. A photo set carries the look: the AI edits a hero photo with a mindset, then fits the rest of the set to it photo by photo, each with its own settings. A batch carries the mechanical part, running the crop, resize and export across the whole folder in one pass, in Photoshop, GIMP or PhotoCraft. You review the output rather than redo the work.'
		},
		{
			q: 'Can Editmamei Engine develop raw files?',
			a: 'In Photoshop, yes, two ways, both free. It develops the raw file before it opens, with Upright leveling, perspective and lens correction, crop with straighten and your saved Camera Raw presets, and can open the result at 16-bit. It also applies Camera Raw to an open photo as a re-editable filter. In GIMP, raw files open through darktable or RawTherapee, whichever is installed on your computer.'
		},
		{
			q: 'Does Editmamei Engine use generative AI to create or alter pixels?',
			a: 'Not unless you ask. Editmamei Engine edits with the editor’s own tools (Photoshop’s, GIMP’s or PhotoCraft’s): adjustments, masks, selections and filters. Color grading lands as adjustments you can reopen and retune at any time, and retouching uses Photoshop’s content-aware tools on a duplicated layer, so the original stays intact. The AI plans the edit and the editor carries it out. The exceptions are two of Photoshop’s own generative features: Generative Remove, and Relight in Photoshop 2027 and later. They run only when you ask, ask you first every time, and spend Adobe Firefly credits from your Adobe account.'
		}
	];

	const connect: Faq[] = [
		{
			q: 'What is Editmamei Connect?',
			a: 'A remote MCP server you add to your AI app as a connector. You send a photo, describe the edit, and your AI works through Connect’s editing tools on Editmamei’s server: it picks the tools, checks its work, and hands back a download link. There’s no editing software to install, so it works on the web, on the desktop and on your phone.',
			link: { href: '/connect', label: 'See Editmamei Connect' }
		},
		{
			q: 'How do I add Editmamei Connect to my AI app?',
			a: 'In Claude and ChatGPT, add it from their directories: search for Editmamei, or use the buttons on the Get started page. It then shows up in their desktop and phone apps too. In any other AI app, add https://connect.editmamei.com/mcp as a remote MCP server, which some call a custom connector. Either way, sign up with your email address when it asks you to sign in. In Claude Code, run claude mcp add --transport http editmamei-connect https://connect.editmamei.com/mcp, then run /mcp and choose it to sign in.'
		},
		{
			q: 'Can I edit photos from my phone with Editmamei Connect?',
			a: 'Yes. Add Connect to your AI app once, such as Claude or ChatGPT, then send a photo from the app on your phone and say what you want. The edit happens on Editmamei’s server, and you get a download link back in the chat.'
		},
		{
			q: 'Do I need Photoshop to use Editmamei Connect?',
			a: 'No. Connect does the editing on Editmamei’s server, so you don’t need Photoshop or any other editing software on your device, only an AI app to connect it to.'
		},
		{
			q: 'How do I get photos into Editmamei Connect?',
			a: 'Ask your AI to edit a photo and it gives you an upload link. Open it and choose photos from your camera roll on a phone or from your files on a laptop, up to 50 at once. Connect can also open a photo from an https:// link.'
		},
		{
			q: 'What can Editmamei Connect do?',
			a: 'Clean up a photo (remove an object by naming it, heal dust spots and small blemishes, fix brightness and color), make product photos (a white or gray background, a transparent cutout, the same item in other colors), retouch portraits (background blur and light skin smoothing), make cards, posters and posts (platform crops, carousel slides, story frames, photo grids, memes and stickers), and crop up to ten photos at once for the same place.',
			link: { href: '/connect#prompts', label: 'See what to ask for' }
		},
		{
			q: 'Can I get a layered file from Editmamei Connect?',
			a: 'Yes. Ask for a PSD and Connect exports the edit as a layered Photoshop file you can keep working on. It can also export JPEG, PNG, WebP or TIFF.'
		},
		{
			q: 'How much does Editmamei Connect cost?',
			a: 'Connect uses credits. New accounts start with 250 free credits and get up to 100 free credits each month on their sign-up date, and credit packs are available from your Connect account. The Pro Plus and Pro Max plans include more credits every month in place of the free ones. Your AI app’s own usage counts against your plan with it as usual, separately from Connect’s credits.',
			link: { href: '/pricing#credits', label: 'See pricing' }
		},
		{
			q: 'What happens to my photos on Editmamei Connect?',
			a: 'They’re uploaded to Editmamei’s server and edited there. An upload is deleted 24 hours after you upload it, and an edited file’s download link stops working 24 hours after it is made. If you don’t use your account again in that time, automatic cleanup removes any copy left within about 3 days. Connect never receives your conversation with your AI, only the tool requests it sends. When your AI looks at a preview, a downscaled copy goes to it, the same as any photo you put in a chat. The privacy policy has a chapter for Connect.',
			link: { href: CONNECT_PRIVACY_URL, label: 'Read Connect’s chapter' }
		},
		{
			q: 'Does Editmamei Connect use generative AI?',
			a: 'It doesn’t create images from a prompt, and it edits your original photo rather than making a new one. Most edits are ordinary editing tools: adjustments, masks, filters and crops. AI models do two specific jobs: finding what to select, such as the subject, the sky or an object you name, and, when you ask to remove an object, filling the space it leaves with background that matches its surroundings.'
		},
		{
			q: 'Which AI apps work with Editmamei Connect?',
			a: 'Claude (claude.ai, the Claude desktop and phone apps, and Claude Code), ChatGPT, Cursor, VS Code with GitHub Copilot, Codex, Gemini CLI, Goose, Google Antigravity and Muse all add Connect as a remote MCP server and sign in to it.'
		}
	];

	// Only a build that has the web chat's address answers for it.
	const connectAndChat: Faq[] = CHAT_PAGE
		? [
				...connect,
				{
					q: 'What is Editmamei Chat?',
					a: 'Editing in your browser, with nothing to set up. Add a photo, say what you want, and download the result. It uses a Connect account and its credits, and brings its own AI model.',
					link: { href: CHAT_PAGE, label: 'See Editmamei Chat' }
				}
			]
		: connect;

	const sections = [
		{
			id: 'desktop',
			title: 'Editmamei Desktop',
			intro:
				'An app with its own chat that edits in Photoshop, GIMP or PhotoCraft on your computer.',
			faqs: desktop
		},
		{
			id: 'connect',
			title: 'Editmamei Connect',
			intro:
				'A connector for your AI app that edits photos on Editmamei’s server. Nothing to install.',
			faqs: connectAndChat
		},
		{
			id: 'engine',
			title: 'Editmamei Engine',
			intro: 'The editing tools as an MCP server, for the AI app you already use.',
			faqs: engine
		},
		{ id: 'about', title: 'About Editmamei', intro: '', faqs: general }
	];

	const schema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: sections
			.flatMap((s) => s.faqs)
			.map(({ q, a }) => ({
				'@type': 'Question',
				name: q,
				acceptedAnswer: { '@type': 'Answer', text: a }
			}))
	};

	// JSON-LD has to be injected as a raw <script> tag ({@html} below). Two
	// guards: '<' inside the JSON is escaped to < so no answer text can
	// ever close the tag early, and the literal closing tag is split so the
	// Svelte/ESLint parsers don't terminate this script block on it.
	const jsonLd = `<script type="application/ld+json">${JSON.stringify(schema).replace(
		/</g,
		'\\u003c'
	)}${'<'}/script>`;
</script>

<Seo
	title="Editmamei FAQ: Desktop, Connect, Engine and pricing"
	description="Answers about Editmamei Desktop (the app), Connect (for your phone and other AI apps) and Engine (the MCP server): setup, privacy and cost."
	path="/faq"
/>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static local JSON-LD, '<' escaped above -->
	{@html jsonLd}
</svelte:head>

<PageHero
	narrow
	title="Questions about Editmamei"
	lede="Desktop is the app for your computer. Connect works in the AI app on your phone. Engine is the MCP server on its own."
>
	<nav aria-label="FAQ sections" class="flex flex-wrap gap-2">
		{#each sections as s (s.id)}
			<a
				href="#{s.id}"
				class="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-brand px-4 text-copy font-semibold hover:bg-sage"
				>{s.title}</a
			>
		{/each}
	</nav>
</PageHero>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem]">
		{#each sections as s, i (s.id)}
			<section id={s.id} class="scroll-mt-24 {i > 0 ? 'mt-12 md:mt-14' : ''}">
				<h2 class="text-card font-bold text-brand">
					{s.title}
				</h2>
				{#if s.intro}
					<p class="mt-2 text-copy text-brand/85">{s.intro}</p>
				{/if}
				<div class="mt-6 divide-y divide-brand/20 border-y border-brand/20">
					{#each s.faqs as { q, a, link, extra } (q)}
						<details class="group">
							<summary
								class="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-copy font-bold [&::-webkit-details-marker]:hidden"
								>{q}<span
									aria-hidden="true"
									class="flex-none text-card leading-none font-normal group-open:rotate-45">+</span
								></summary
							>
							<div class="pb-5 text-copy wrap-anywhere text-brand/85">
								{a}
								{#if link}
									<a
										href={link.href}
										class="mt-2 flex min-h-11 w-fit items-center font-semibold text-brand underline underline-offset-4"
										>{link.label}</a
									>
								{/if}
								{#if extra}
									<a
										href={extra.href}
										target="_blank"
										rel="noopener"
										data-track={extra.track}
										class="flex min-h-11 w-fit items-center font-semibold text-brand underline underline-offset-4"
										>{extra.label}</a
									>
								{/if}
							</div>
						</details>
					{/each}
				</div>
			</section>
		{/each}

		<div class="mt-14 grid gap-3 text-copy text-brand/85">
			<p>
				Still have questions? See the full <a
					href={GITHUB_FAQ_DOCS_URL}
					class="font-semibold text-brand underline underline-offset-4">documentation on GitHub</a
				>
				or
				<a href="/contact" class="font-semibold text-brand underline underline-offset-4"
					>get in touch</a
				>.
			</p>
			<p>
				Using GIMP? The <a
					href={GITHUB_GIMP_DOCS_URL}
					class="font-semibold text-brand underline underline-offset-4">GIMP guide</a
				> covers requirements, detection, and what it can and can’t do yet.
			</p>
			<p>
				Something not working? The <a
					href={GITHUB_TROUBLESHOOTING_DOCS_URL}
					class="font-semibold text-brand underline underline-offset-4">troubleshooting guide</a
				> covers Pro not unlocking, Photoshop not responding, and checking an update applied.
			</p>
		</div>
	</div>
</section>
