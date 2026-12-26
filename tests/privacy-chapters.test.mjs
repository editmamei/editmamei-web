// The privacy policy: every product's chapter is there, and a change to the chapters people agree to is noticed.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const chapter = (name) =>
	read(`src/lib/components/privacy/${name}.svelte`).replaceAll('\r\n', '\n');
/** The words alone: moving a line or a class is no change to what people agreed to. */
const words = (name) =>
	chapter(name)
		.replace(/<script[\s\S]*?<\/script>/g, '')
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<[^>]*>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

/**
 * What people with an Editmamei account agree to. When a change here matters to them, change the date in editmamei-remote's
 * docs/legal/connect-privacy.md, so Connect asks them to accept it. Every change, even one nobody has to accept, moves UPDATED
 * on the page and the date of /privacy in the sitemap. Then set the new hash and the day it changed.
 */
const AGREED = 'e533e04b787406d7';
const AGREED_CHANGED = '2026-12-26';

/** The day at the top of the page, as the sitemap writes it: "December 26, 2026" is 2026-12-26. */
const updated = () => {
	const [, day] = read('src/routes/privacy/+page.svelte').match(/const UPDATED = '([^']+)'/);
	return new Date(`${day} UTC`).toISOString().slice(0, 10);
};

test('a change to the chapters an account agrees to is made on purpose', () => {
	const text = ['Connect', 'Chat', 'Ai', 'Payments', 'Rights'].map(words).join('\n');
	const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
	assert.equal(hash, AGREED);
});

test('the date at the top of the page changes when the text does, as the page promises', () => {
	assert.match(words('Rights'), /When this policy changes, the date at the top changes too\./);
	assert.ok(updated() >= AGREED_CHANGED, `${updated()} is before the change of ${AGREED_CHANGED}`);
});

test('the sitemap gives the privacy page the date at its top', () => {
	const sitemap = read('src/routes/sitemap.xml/+server.ts');
	const [, lastmod] = sitemap.match(/path: '\/privacy', lastmod: '([^']+)'/);
	assert.equal(lastmod, updated());
});

const built = new URL('../.svelte-kit/cloudflare/privacy.html', import.meta.url);
test(
	'every chapter and the addresses that lead to one are on the page, once each',
	{ skip: existsSync(built) ? false : 'the build is absent: run npm run build first' },
	() => {
		const html = readFileSync(built, 'utf8');
		for (const id of [
			...['desktop', 'connect', 'chat', 'ai', 'cookies', 'email', 'payments', 'rights'],
			// Linked from the app, the engine's docs and older pages.
			...['the-short-version', 'usage-statistics', 'offline-mode', 'problem-reports'],
			...['other-requests-the-software-makes', 'what-stays-on-your-computer', 'desktop-legal']
		])
			assert.equal(html.split(` id="${id}"`).length - 1, 1, `id="${id}"`);
		for (const [, id] of html.matchAll(/href="#([a-z-]+)"/g))
			assert.ok(html.includes(` id="${id}"`), `#${id} leads nowhere`);
	}
);

test('no chapter claims for all what is true of one product', () => {
	const page = read('src/routes/privacy/+page.svelte');
	// Photos stay on the computer in Desktop only, and the page must say so beside the ones where they do not.
	assert.match(page, /Your photos stay on your computer\. The AI you choose sees previews\./);
	assert.match(page, /You upload them to our server/);
	assert.doesNotMatch(words('Connect') + words('Chat') + words('Ai'), /stays? on your computer/);
});
