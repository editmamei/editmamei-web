// Visits in Cloudflare Zaraz. /privacy says what is kept, only after a yes, and that taking the yes back
// removes it, so each of those is pinned here.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const CONSENT = 'editmamei-cookie-consent';
const VISIT = 'editmamei-zaraz-visit';
const IDS = 'cfz_zaraz-analytics';
const YES = 'granted-2';
const DAY = 24 * 60 * 60 * 1000;

let fresh = 0;
/**
 * A page load on the live site: its own copy of the module, with the browser it finds. Each request waits in `sent`
 * until answer() gives it Zaraz's reply.
 */
async function load({
	href = 'https://editmamei.com/',
	referrer = '',
	type = 'navigate',
	kept = {}
} = {}) {
	const store = new Map(Object.entries(kept));
	const sent = [];
	const set = (name, value) =>
		Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
	set('window', { location: new URL(href) });
	set('document', { referrer });
	set('localStorage', {
		getItem: (k) => store.get(k) ?? null,
		setItem: (k, v) => store.set(k, v),
		removeItem: (k) => store.delete(k)
	});
	set('performance', { getEntriesByType: () => [{ type }] });
	set('fetch', (path, init) => {
		const [event] = JSON.parse(init.body).events;
		return new Promise((resolve, reject) => {
			sent.push({
				path,
				init,
				name: event.client.__zarazTrack,
				system: event.system,
				fail: () => reject(new Error('down')),
				answer: async (ids) => {
					const cookies = ids ? { [IDS]: [encodeURIComponent(ids), '; Path=/'] } : {};
					resolve({ json: async () => ({ results: [{ cookies }] }) });
					await settle();
				}
			});
		});
	});
	const zaraz = await import(`../src/lib/analytics/zaraz.ts?load=${++fresh}`);
	return { ...zaraz, store, sent };
}
const settle = () => new Promise((done) => setImmediate(done));
const idsKept = (page) => JSON.parse(page.store.get(VISIT)).ids;

test('without this yes there is no page view, and nothing is kept', async () => {
	for (const kept of [{}, { [CONSENT]: 'denied' }, { [CONSENT]: 'granted' }]) {
		const page = await load({ kept });
		page.viewPage();
		assert.equal(page.sent.length, 0);
		page.countAction('install-npm-clicked');
		assert.equal(page.sent.length, 1);
		await page.sent[0].answer('{"visitor":"9"}');
		assert.equal(page.store.has(VISIT), false);
	}
});

test('after a yes, the ids Zaraz answers with go with everything that follows', async () => {
	const page = await load({
		href: 'https://editmamei.com/desktop/activate?customer_session_token=abc',
		referrer: 'https://www.example.com/a/page?q=1',
		kept: { [CONSENT]: YES }
	});
	page.viewPage();
	assert.equal(page.sent[0].name, 'Pageview');
	assert.equal(page.sent[0].init.credentials, 'omit');
	assert.deepEqual(page.sent[0].system, {
		page: {
			url: 'https://editmamei.com/desktop/activate',
			referrer: 'https://www.example.com/'
		},
		cookies: {}
	});

	page.countAction('install-npm-clicked');
	assert.equal(page.sent.length, 1, 'the click waits for the ids');
	await page.sent[0].answer('{"visitor":"9"}');
	assert.equal(page.sent.length, 2, 'and is counted once');
	assert.deepEqual(page.sent[1].system, {
		page: { url: 'https://editmamei.com/desktop/activate' },
		cookies: { [IDS]: '{"visitor":"9"}' }
	});

	await page.sent[1].answer('{"visitor":"9","later":true}');
	assert.equal(idsKept(page), '{"visitor":"9","later":true}');
	page.viewPage();
	assert.equal(
		page.sent[2].system.page.referrer,
		undefined,
		'a second one would start a new visit'
	);
});

test('a view that fails holds no click back', async () => {
	const page = await load({ kept: { [CONSENT]: YES } });
	page.viewPage();
	page.countAction('install-npm-clicked');
	page.sent[0].fail();
	await settle();
	assert.deepEqual(
		page.sent.map((s) => s.name),
		['Pageview', 'install-npm-clicked']
	);
});

test('our own addresses, the checkout and a reload are not a source', async () => {
	for (const from of [
		{ referrer: 'https://editmamei.com/pricing' },
		{ referrer: 'https://connect.editmamei.com/' },
		{ referrer: 'https://buy.polar.sh/x' },
		{ referrer: 'https://www.example.com/', type: 'reload' },
		{ referrer: '' }
	]) {
		const page = await load({ ...from, kept: { [CONSENT]: YES } });
		page.viewPage();
		assert.equal(page.sent[0].system.page.referrer, undefined, JSON.stringify(from));
	}
	const lookalike = await load({
		referrer: 'https://noteditmamei.com/',
		kept: { [CONSENT]: YES }
	});
	lookalike.viewPage();
	assert.equal(lookalike.sent[0].system.page.referrer, 'https://noteditmamei.com/');
});

test('a yes taken back forgets the ids, and an answer on its way does not bring them back', async () => {
	const page = await load({ kept: { [CONSENT]: YES } });
	page.viewPage();
	await page.sent[0].answer('{"visitor":"9"}');
	page.countAction('install-npm-clicked');
	page.store.set(CONSENT, 'denied');
	page.forgetVisit();
	assert.equal(page.store.has(VISIT), false);
	await page.sent[1].answer('{"visitor":"9"}');
	assert.equal(page.store.has(VISIT), false);
	page.countAction('install-npm-clicked');
	assert.equal(page.sent[2].system.device.ip, '');
	assert.ok(!page.sent[2].system.cookies[IDS].includes('visitor'));
});

test('a click that waits for a view is sent without ids when the yes is taken back meanwhile', async () => {
	const page = await load({ kept: { [CONSENT]: YES } });
	page.viewPage();
	page.countAction('install-npm-clicked');
	page.store.set(CONSENT, 'denied');
	page.forgetVisit();
	await page.sent[0].answer('{"visitor":"9"}');
	assert.equal(page.sent[1].system.device.ip, '');
	assert.equal(page.store.has(VISIT), false);
});

test('the ids last a year from the first one, however often the visitor returns', async () => {
	const visit = (days) =>
		JSON.stringify({ ids: '{"visitor":"9"}', since: Date.now() - days * DAY });
	const recent = await load({ kept: { [CONSENT]: YES, [VISIT]: visit(364) } });
	const { since } = JSON.parse(recent.store.get(VISIT));
	recent.viewPage();
	assert.equal(recent.sent[0].system.cookies[IDS], '{"visitor":"9"}');
	await recent.sent[0].answer('{"visitor":"9"}');
	assert.equal(JSON.parse(recent.store.get(VISIT)).since, since);

	const old = await load({ kept: { [CONSENT]: YES, [VISIT]: visit(366) } });
	old.viewPage();
	assert.deepEqual(old.sent[0].system.cookies, {});
});

test('previews and local dev send nothing, whatever the answer', async () => {
	const page = await load({ href: 'http://localhost:5173/', kept: { [CONSENT]: YES } });
	page.viewPage();
	page.countAction('install-npm-clicked');
	assert.equal(page.sent.length, 0);
});

test('the page and the snippet that loads Clarity read the same yes', () => {
	const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
	assert.ok(read('src/lib/stores/cookieConsent.ts').includes(`const GRANTED = '${YES}'`));
	assert.ok(read('src/app.html').includes(`=== '${YES}'`));
});
