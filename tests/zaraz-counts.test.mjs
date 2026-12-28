import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { track } = await import('../src/lib/analytics/clarity.ts');
const IDS = 'cfz_zaraz-analytics';

function run(href, fetchImpl) {
	const url = new URL(href);
	const calls = [];
	globalThis.window = { location: url };
	globalThis.fetch = (path, init) => {
		calls.push({ path, init });
		return fetchImpl ? fetchImpl() : Promise.resolve();
	};
	track('install-npm-clicked');
	return calls;
}

test('sends the event name and the page without its query string', () => {
	const [call] = run('https://editmamei.com/desktop/activate?customer_session_token=abc');
	assert.equal(call.path, '/z/c7f3a9');
	assert.equal(call.init.method, 'POST');
	assert.equal(call.init.credentials, 'omit');
	assert.equal(call.init.keepalive, true);
	assert.equal(call.init.referrerPolicy, 'no-referrer');
	const { events } = JSON.parse(call.init.body);
	assert.equal(events.length, 1);
	assert.deepEqual(events[0].client, { __zarazTrack: 'install-npm-clicked' });
	assert.deepEqual(events[0].system.page, { url: 'https://editmamei.com/desktop/activate' });
});

test('without a yes, the address is blank and every click has the same placeholder id', () => {
	const ids = ['https://editmamei.com/', 'https://editmamei.com/pricing'].map((href) => {
		const [call] = run(href);
		const { system } = JSON.parse(call.init.body).events[0];
		assert.deepEqual(Object.keys(system).sort(), ['cookies', 'device', 'page']);
		assert.deepEqual(system.device, { ip: '', language: '' });
		const { _cfa_clientId, _cfa_sId } = JSON.parse(system.cookies[IDS]);
		return [_cfa_clientId.v, _cfa_sId.v];
	});
	assert.deepEqual(ids, [
		['1', '1'],
		['1', '1']
	]);
});

test('counts nothing on previews or local dev', () => {
	assert.deepEqual(run('https://staging-editmamei-web.example.workers.dev/'), []);
	assert.deepEqual(run('http://localhost:5173/'), []);
});

test('a failed request never breaks the page', () => {
	assert.doesNotThrow(() => run('https://editmamei.com/', () => Promise.reject(new Error('down'))));
	assert.doesNotThrow(() =>
		run('https://editmamei.com/', () => {
			throw new Error('blocked');
		})
	);
});

test('the Zaraz script stays off the page: its cookies reach Connect and the page cannot remove them', () => {
	const html = readFileSync(new URL('../src/app.html', import.meta.url), 'utf8');
	assert.ok(!html.includes('cdn-cgi/zaraz'));
});
