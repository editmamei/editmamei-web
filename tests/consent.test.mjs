// The recording tool (Microsoft Clarity) sets lasting cookies as soon as its script loads, and /privacy says none
// are set before a visitor accepts. So its script may only be asked for after a stored yes.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const snippet = [
	...read('src/app.html').matchAll(/<script type="text\/javascript">([\s\S]*?)<\/script>/g)
]
	.map((m) => m[1])
	.find((code) => code.includes('startClarity'));

/** Runs the snippet in a page whose stored answer is `answer`, and says what it loaded. */
function page(answer, { storage = true } = {}) {
	const loaded = [];
	const window = { requestIdleCallback: (run) => run() };
	const localStorage = {
		getItem: () => {
			if (!storage) throw new Error('blocked');
			return answer;
		}
	};
	const document = {
		createElement: () => ({}),
		head: { appendChild: (script) => loaded.push(script.src) }
	};
	runInNewContext(snippet, { window, document, localStorage });
	return { window, loaded };
}

test('nothing is asked of Clarity before a yes, after a no, or with storage blocked', () => {
	for (const p of [page(null), page('denied'), page('granted', { storage: false })]) {
		assert.deepEqual(p.loaded, []);
		assert.equal(p.window.clarity, undefined);
	}
});

test('a stored yes holds on the next page, and Accept loads it once', () => {
	const stored = page('granted');
	assert.deepEqual(stored.loaded, ['https://www.clarity.ms/tag/wzto9hvwmu']);
	assert.equal(stored.window.clarity.q[0][0], 'consent');
	const fresh = page(null);
	fresh.window.startClarity();
	fresh.window.startClarity();
	assert.equal(fresh.loaded.length, 1);
});

test('the banner passes both answers on, and nothing else names the script', () => {
	const banner = read('src/lib/components/ConsentBanner.svelte');
	assert.match(banner, /grant\(\);\s*setConsent\(true\)/);
	assert.match(banner, /deny\(\);\s*setConsent\(false\)/);
	assert.equal(read('src/app.html').split('clarity.ms/tag').length - 1, 1);
});
