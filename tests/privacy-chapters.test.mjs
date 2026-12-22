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
 * docs/legal/connect-privacy.md, so Connect asks them to accept it, and UPDATED on the page. Then set the new hash.
 */
const AGREED = '0716be62f38e0835';

test('a change to the chapters an account agrees to is made on purpose', () => {
	const text = ['Connect', 'Chat', 'Ai', 'Payments', 'Rights'].map(words).join('\n');
	const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
	assert.equal(hash, AGREED);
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
