// Addresses that point into a page from outside this repo: the engine's update notice, older posts,
// and links people saved. Moving or folding a section must keep its id.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BUILD_DIR = join(
	resolve(dirname(fileURLToPath(import.meta.url)), '..'),
	'.svelte-kit',
	'cloudflare'
);
/** Pro in the account, for someone signed in and for everyone else. */
const PRO = 'https://connect.editmamei.com/account/sign-in?next=/account/pro';
/** Where a buy button leads: making an account comes first there, then the page of the plan. */
const buy = (plan) =>
	`https://connect.editmamei.com/account/sign-in?create=1&amp;next=/account/${plan}`;
const skip = existsSync(join(BUILD_DIR, 'index.html'))
	? false
	: 'the build is absent: run npm run build first to enable these checks';

const ANCHORS = {
	'index.html': ['compare', 'install', 'fork', 'ways', 'work'],
	'desktop.html': [
		'compare',
		'layers',
		'studio',
		'studio-range',
		'layouts',
		'video',
		'sound',
		'mindsets',
		'reels',
		'pro',
		'app',
		'install'
	],
	'connect.html': ['how', 'how-it-works', 'mindsets', 'prompts', 'demo', 'start'],
	'engine.html': [
		'eight-layers',
		'how',
		'edit-flow',
		'process',
		'gimp',
		'photocraft',
		'install',
		'limits'
	],
	// The Desktop and Connect pricing addresses redirect here, and a #fragment on an old link comes along.
	'pricing.html': ['pro', 'pro-plus', 'pro-max', 'credits', 'editions', 'mindsets', 'billing'],
	'desktop/download.html': ['engine', 'npm', 'one-line', 'remove']
};

test('the anchors other places link to are still on the page, once each', { skip }, () => {
	for (const [file, ids] of Object.entries(ANCHORS)) {
		const html = readFileSync(join(BUILD_DIR, file), 'utf8');
		for (const id of ids) {
			const found = html.split(` id="${id}"`).length - 1;
			assert.equal(found, 1, `${file} has ${found} elements with id="${id}"`);
		}
	}
});

test('the home button on a phone leads to the start page, which has both ways in', { skip }, () => {
	const home = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
	for (const name of ['home-hero-get-started', 'home-closing-get-started']) {
		const tag = home.match(new RegExp(`<a[^>]*data-track="${name}"[^>]*>`))?.[0] ?? '';
		assert.match(tag, /href="\/connect\/start"/, `${name} no longer leads to /connect/start`);
	}
	const start = readFileSync(join(BUILD_DIR, 'connect', 'start.html'), 'utf8');
	assert.ok(start.includes('https://chatgpt.com/plugins/'), 'the ChatGPT listing link is gone');
	assert.ok(start.includes('https://connect.editmamei.com/mcp'), 'the connector address is gone');
});

test('the first screen on a phone links to the desktop app', { skip }, () => {
	const home = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
	const link = home.match(/<a[^>]*data-track="home-hero-see-desktop"[^>]*>/)?.[0];
	assert.ok(link?.includes('href="/desktop"'), 'the desktop link is gone');
});

test(
	'the home page has a card for each product, and says what a phone needs the app for',
	{ skip },
	() => {
		const home = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
		for (const [name, href] of [
			['home-ways-install', '/desktop/download'],
			['home-ways-see-desktop', '/desktop'],
			['home-ways-connect', '/connect'],
			['home-ways-engine', '/engine']
		]) {
			const tag = home.match(new RegExp(`<a[^>]*data-track="${name}"[^>]*>`))?.[0] ?? '';
			assert.ok(tag.includes(`href="${href}"`), name);
		}
		assert.ok(home.includes('Get the desktop app for video and sound'));
	}
);

// The address the build was given: links.ts keeps the chat only for an https one.
const CHAT = /^https:\/\//.test(process.env.VITE_CHAT_URL ?? '')
	? process.env.VITE_CHAT_URL
	: undefined;
// Where the chat's own buttons lead: someone new goes straight to making an account.
const CHAT_START = CHAT && `${CHAT}?start`;
const page = (file) => readFileSync(join(BUILD_DIR, file), 'utf8');
const anchors = (html) => [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].map((m) => m[0]);
const text = (a) =>
	a
		.replace(/<[^>]+>/g, '')
		.replace(/\s+/g, ' ')
		.trim();

test(
	'a computer is offered the web chat beside Install only where the build has it',
	{ skip },
	() => {
		for (const [file, name] of [
			['index.html', 'home-hero-chat'],
			['index.html', 'home-closing-chat'],
			['index.html', 'home-ways-chat'],
			['connect.html', 'connect-hero-chat']
		]) {
			const tag = page(file).match(new RegExp(`<a[^>]*data-track="${name}"[^>]*>`))?.[0];
			if (CHAT) assert.ok(tag?.includes('href="/chat"'), name);
			else assert.equal(tag, undefined, `${name} is in a build without the chat`);
		}
		if (CHAT) {
			// The sentences around the chat link read whole (a block start drops a leading space).
			const words = (file) => text(page(file).replace(/<!--[\s\S]*?-->/g, ''));
			assert.ok(
				words('index.html').includes(
					'For Windows, Mac and Linux. Works with the Photoshop, GIMP or PhotoCraft you already have. Or edit in your browser.'
				)
			);
			assert.ok(words('index.html').includes('or in the AI app you already use. On a computer'));
			assert.ok(words('desktop/download.html').includes('with nothing to install. Your first'));
		}
		// Without the address, no page names the chat or links to it.
		for (const file of [
			'index.html',
			'connect.html',
			'desktop/download.html',
			'connect/start.html'
		]) {
			assert.equal(page(file).includes('Editmamei Chat'), Boolean(CHAT), file);
		}
	}
);

test(
	'the header names every product, the chat included where the build has it, then the rest',
	{ skip },
	() => {
		for (const file of ['index.html', 'pricing.html', 'engine.html']) {
			const header = page(file).match(/<header[\s\S]*?<\/header>/)[0];
			// The same bar everywhere, Home included: the name and a button on each size of screen.
			for (const part of ['Design Studio</span', '>Get started</a', 'Install'])
				assert.ok(header.includes(part), `${file}: ${part}`);
			const names = [...header.matchAll(/data-track="nav-bar-([\w-]+)"/g)].map((m) => m[1]);
			assert.deepEqual(
				names,
				[
					'desktop',
					'connect',
					...(CHAT ? ['chat'] : []),
					'engine',
					'pricing',
					'blog',
					'faq',
					'account'
				],
				file
			);
		}
	}
);

test(
	'the chat has a page of its own, which opens it, only where the build has its address',
	{ skip },
	() => {
		assert.equal(existsSync(join(BUILD_DIR, 'chat.html')), Boolean(CHAT));
		assert.equal(page('sitemap.xml').includes('editmamei.com/chat<'), Boolean(CHAT));
		if (!CHAT) return;
		const opens = anchors(page('chat.html')).filter((a) => text(a) === 'Start free');
		assert.equal(opens.length, 2);
		for (const a of opens) assert.ok(a.includes(`href="${CHAT_START}"`), a);
		assert.ok(page('connect/start.html').includes(`href="${CHAT_START}"`));
	}
);

test('every Start free for Connect leads to Get started', { skip }, () => {
	for (const [file, least] of [
		['connect.html', 3],
		['pricing.html', 1]
	]) {
		// "Start free trial" is Pro's own button, checked below.
		const starts = anchors(page(file)).filter((a) => /^Start free(?! trial)/.test(text(a)));
		assert.ok(starts.length >= least, `${file}: only ${starts.length} Start free links`);
		for (const a of starts) assert.match(a, /href="\/connect\/start"/, `${file}: ${a}`);
	}
});

test(
	'the pricing page sells Pro by the month and the year, and leads to the account for credits',
	{ skip },
	() => {
		const links = anchors(page('pricing.html'));
		const to = (label) =>
			links.filter((a) => text(a) === label).map((a) => a.match(/href="([^"]*)"/)[1]);
		const [trial, yearly] = [to('Start free trial'), to('Get Pro yearly')];
		// Sold in the account alone, by way of a sign-in that comes back to Pro.
		assert.deepEqual([trial, yearly], [[buy('pro')], [buy('pro')]]);
		// One button for each pack size.
		const account = 'https://connect.editmamei.com/account';
		assert.deepEqual(to('Buy credits'), [account, account]);
		// The larger plans, by the month and by the year: the sign-in brings a buyer to where they are sold.
		for (const name of ['Pro Plus', 'Pro Max'])
			for (const label of [`Get ${name}`, `Get ${name} yearly`])
				assert.deepEqual(to(label), [buy('credits')], label);
	}
);

test('Pricing leads with the plans, and no page divides the team by plan', { skip }, () => {
	const pricing = page('pricing.html');
	const at = [
		'id="plans"',
		'id="pro"',
		'id="pro-plus"',
		'id="pro-max"',
		'id="credits"',
		'id="billing"'
	].map((id) => {
		assert.ok(pricing.includes(id), id);
		return pricing.indexOf(id);
	});
	assert.deepEqual(
		at,
		[...at].sort((a, b) => a - b)
	);
	assert.doesNotMatch(pricing, /of the team|whole team|five experts/i);

	const desktop = page('desktop.html');
	const experts = [...desktop.matchAll(/<h3[^>]*>The (\w+)<\/h3>/g)].map((m) => m[1]);
	assert.equal(experts.length, 8);
	assert.equal(new Set(experts).size, 8);
	assert.doesNotMatch(desktop, /experts are free|whole team/i);
});

test('a year of any plan costs ten months of it', { skip }, () => {
	const { prices } = JSON.parse(
		readFileSync(join(BUILD_DIR, '..', '..', 'src/lib/pricing/prices.json'), 'utf8')
	);
	const pricing = page('pricing.html');
	for (const plan of ['pro', 'pro-plus', 'pro-max']) {
		for (const currency of ['usd', 'eur', 'gbp'])
			assert.equal(
				prices[`${plan}-annual`][currency],
				10 * prices[`${plan}-monthly`][currency],
				`${plan} ${currency}`
			);
		// The cards show both, the month first.
		const card = text(pricing.slice(pricing.indexOf(`id="${plan}"`)));
		const shown = [...card.matchAll(/\$(\d+)/g)].slice(0, 2).map((m) => Number(m[1]));
		assert.deepEqual(shown, [prices[`${plan}-monthly`].usd, prices[`${plan}-annual`].usd], plan);
	}
	assert.equal(pricing.split('2 months free').length - 1, 3);
});

test('every price of Pro written out by hand is the one in prices.json', { skip }, () => {
	const { prices } = JSON.parse(
		readFileSync(join(BUILD_DIR, '..', '..', 'src/lib/pricing/prices.json'), 'utf8')
	);
	const month = `$${prices['pro-monthly'].usd} a month`;
	const head = (file) => page(file).slice(0, page(file).indexOf('</head>'));
	for (const file of ['pricing.html', 'desktop.html'])
		assert.deepEqual([...new Set(head(file).match(/\$\d+ a month/g))], [month], file);
	const llms = readFileSync(join(BUILD_DIR, 'llms.txt'), 'utf8');
	assert.ok(
		llms.includes(
			`- Pro: ${month} (7-day free trial, card needed), or $${prices['pro-annual'].usd} a year.`
		)
	);
	const large = { 'Pro Plus': 'pro-plus', 'Pro Max': 'pro-max' };
	for (const [name, id] of Object.entries(large)) {
		const [m, y] = [prices[`${id}-monthly`].usd, prices[`${id}-annual`].usd];
		assert.ok(llms.includes(`- ${name}: $${m} a month, or $${y} a year, with no trial.`), name);
		assert.ok(head('pricing.html').includes(`${name} at $${m}`), name);
	}
});

test(
	'Remote control is sold as part of Pro, with what it needs, and its setup page is in search',
	{ skip },
	() => {
		const sold = {
			'pricing.html': /Yes, with Pro, also during the trial\. It is called Remote control/,
			'desktop.html': /Everything in Free, with a 7-day trial/,
			'desktop/remote.html': /You need Editmamei Pro, and Editmamei Desktop/,
			'faq.html': /Yes, with Pro, also during its free trial/
		};
		for (const [file, needsPro] of Object.entries(sold)) {
			const words = text(page(file));
			assert.match(words, needsPro, file);
			assert.match(words, /from your phone/, file);
			assert.match(words, /Windows/, file);
			assert.match(words, /Photoshop or (in )?PhotoCraft/, file);
			assert.ok(
				file === 'desktop/remote.html' || page(file).includes('href="/desktop/remote"'),
				file
			);
		}
		assert.doesNotMatch(page('desktop/remote.html'), /noindex/);
		// The larger plans include it, and none of them is what it needs.
		assert.match(text(page('desktop/remote.html')), /and so with Pro Plus and Pro Max/);
		for (const file of Object.keys(sold))
			assert.doesNotMatch(
				text(page(file)),
				/(get|need|comes with) (Editmamei )?Pro (Plus|Max)/,
				file
			);
	}
);

// Desktop shows Remote control only to someone who is signed in to an account that has it.
test('the setup of Remote control starts with signing in', { skip }, () => {
	const steps = text(page('desktop/remote.html'));
	const at = ['open Account and sign in', 'Remote control then appears', 'Press Turn on'].map((s) =>
		steps.indexOf(s)
	);
	assert.ok(at[0] > 0 && at[0] < at[1] && at[1] < at[2], String(at));
});

test(
	'no page says that photos never leave the computer without the switch that sends them',
	{ skip },
	() => {
		const faq = text(page('faq.html'));
		assert.match(faq, /stay there unless you send them to your Editmamei account/);
		assert.match(faq, /stay there unless you switch on sending them/);
		assert.match(faq, /The AI app sees file names, photo details and previews/);
		assert.match(text(page('desktop.html')), /get a copy unless you send one to your account/);
	}
);

test('only Pro has a trial, and moving up from it keeps the license key', { skip }, () => {
	const words = text(page('pricing.html'));
	assert.match(words, /Pro Plus and Pro Max have no trial/);
	assert.match(words, /Your plan changes right away and your license key stays the same/);
	assert.equal(words.match(/Start free trial/g).length, 1);
	assert.match(words, /3,000 credits every month/);
	assert.match(words, /12,000 credits every month/);
	// Whoever is not found here, or has cancelled, pays in full.
	for (const said of [
		'Sign in with the email address you bought Pro with',
		'the trial ends and you pay the full price',
		'A monthly plan is a new purchase with a new license key',
		'already cancelled Pro, a larger plan is a new purchase too',
		'until the end of the time you paid for, and the smaller one starts then',
		'if you move to Pro, we keep your stored photos for at least 30 more days',
		'What is left does not carry over'
	])
		assert.ok(words.includes(said), said);
});

test('search engines read the price and the pace of every plan', { skip }, () => {
	const { prices } = JSON.parse(
		readFileSync(join(BUILD_DIR, '..', '..', 'src/lib/pricing/prices.json'), 'utf8')
	);
	const html = page('pricing.html');
	const offerOf = (name) => html.split(`"name":"${name}",`).slice(1);
	const plans = { Pro: 'pro', 'Pro Plus': 'pro-plus', 'Pro Max': 'pro-max' };
	for (const [name, id] of Object.entries(plans))
		for (const [word, key, pace] of [
			['monthly', 'monthly', 'P1M'],
			['yearly', 'annual', 'P1Y']
		]) {
			const found = offerOf(`${name} ${word}`);
			assert.ok(found.length > 0, `${name} ${word}`);
			for (const o of found) {
				assert.ok(o.startsWith(`"price":"${prices[`${id}-${key}`].usd}"`), `${name} ${word}`);
				assert.equal(o.match(/"billingDuration":"(\w+)"/)[1], pace, `${name} ${word}`);
			}
		}
});

test('Account in the menu and the footer goes straight to the sign-in at Connect', { skip }, () => {
	assert.equal(existsSync(join(BUILD_DIR, 'account.html')), false);
	for (const file of ['index.html', 'pricing.html', 'contact.html']) {
		const links = anchors(page(file)).filter((a) => text(a) === 'Account');
		assert.ok(links.length >= 2, file);
		for (const a of links)
			assert.ok(a.includes('href="https://connect.editmamei.com/account"'), `${file}: ${a}`);
	}
	const manage = anchors(page('pricing.html')).filter((a) => text(a) === 'manage your plan');
	assert.equal(manage.length, 1);
	assert.ok(manage[0].includes(`href="${PRO}"`), manage[0]);
});

test('no page sells anything past the account', { skip }, () => {
	const pages = readdirSync(BUILD_DIR, { recursive: true }).filter((f) => f.endsWith('.html'));
	assert.ok(pages.length > 20, `${pages.length} pages`);
	for (const file of pages) assert.doesNotMatch(page(file), /buy\.polar\.sh/, file);
});

test(
	'pricing does not promise a price for good, since the Terms allow a new one at a renewal',
	{ skip },
	() => {
		assert.doesNotMatch(text(page('pricing.html')), /price (stays|never changes)|lock(ed)? in/i);
	}
);

test('the old pricing addresses are gone, and redirect to the one page', { skip }, () => {
	const moves = readFileSync(join(BUILD_DIR, '_redirects'), 'utf8');
	for (const old of ['desktop/pricing', 'connect/pricing']) {
		assert.equal(existsSync(join(BUILD_DIR, `${old}.html`)), false, old);
		assert.match(moves, new RegExp(`^/${old}\\s+/pricing\\s+301$`, 'm'), old);
	}
});

test('Open Connect stays the first card on the Connect page', { skip }, () => {
	const cards = [...page('connect.html').matchAll(/data-track="connect-page-([\w-]+)-clicked"/g)];
	assert.equal(cards[0]?.[1], 'open-connect');
	if (CHAT) assert.equal(cards.at(-1)?.[1], 'editmamei-chat');
});

test(
	'every install button says Install, and a phone gets the address for a computer',
	{ skip },
	() => {
		for (const file of ['desktop.html', 'pricing.html']) {
			const toInstall = anchors(page(file)).filter((a) => /href="\/desktop\/download"/.test(a));
			assert.ok(
				toInstall.some((a) => text(a).trim() === 'Install free'),
				`${file} has no install button`
			);
			assert.doesNotMatch(text(page(file)), /install link/i, file);
		}
		const install = text(page('desktop/download.html'));
		assert.match(install, /On your computer, go to\W+editmamei\.com\/download/);
		assert.match(install, /Send this to my computer/);
	}
);

test(
	'each plan names its features, and every link in a plan leads to a place that is there',
	{ skip },
	() => {
		const html = page('pricing.html');
		const plans = html.slice(html.indexOf('id="plans"'), html.indexOf('id="credits"'));
		const words = text(plans);
		for (const name of ['Remote control', '16 mindsets', 'Photo sets', 'Video', 'Folder batch'])
			assert.ok(words.includes(name), name);
		// The largest plan's credits and storage take the place of the smaller one's.
		assert.match(words, /12,000 credits every month\W+Instead of 3,000/);
		assert.match(words, /500 GB of photo storage\W+Instead of 50 GB/);
		const inner = [...plans.matchAll(/href="(\/[^"#]*|)(?:#([\w-]+))?"/g)];
		assert.ok(inner.length > 10, `${inner.length} links`);
		for (const [, path, id] of inner) {
			const file = path ? `${path.slice(1)}.html` : 'pricing.html';
			assert.ok(existsSync(join(BUILD_DIR, file)), file);
			if (id) assert.ok(page(file).includes(`id="${id}"`), `${file}#${id}`);
		}
	}
);

test('Get started opens on the chat alone, with the other apps folded below it', { skip }, () => {
	const start = page('connect/start.html');
	const main = start.slice(start.indexOf('<h1'));
	assert.equal(start.includes('Editmamei Chat'), Boolean(CHAT));
	const folded = [...main.matchAll(/<details[^>]*>/g)].map((m) => m[0]);
	assert.deepEqual(
		folded.map((tag) => tag.match(/ id="(\w+)"/)[1]),
		['claude', 'chatgpt', 'other']
	);
	// Without the chat, the first app's steps are open.
	assert.deepEqual(
		folded.map((tag) => / open/.test(tag)),
		[!CHAT, false, false]
	);
	if (!CHAT) return;
	const first = anchors(main)[0];
	assert.ok(first.includes(`href="${CHAT_START}"`), `the first link is ${first}`);
	assert.ok(main.indexOf(first) < main.indexOf('<details'));
});

test('Claude and ChatGPT are added from their directory listings', { skip }, () => {
	for (const file of ['connect/start.html', 'connect.html']) {
		const html = page(file);
		assert.ok(html.includes('href="https://claude.ai/directory/editmamei-connect"'), file);
		assert.ok(html.includes('href="https://chatgpt.com/plugins/'), file);
	}
	// Claude is not set up through Settings and a custom connector any more, on the steps or in the FAQ.
	for (const file of ['connect/start.html', 'faq.html'])
		assert.doesNotMatch(text(page(file)), /Settings\W+Connectors|custom connector and paste/, file);
});
