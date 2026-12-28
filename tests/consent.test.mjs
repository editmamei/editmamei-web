// The recording tool (Microsoft Clarity) sets lasting cookies as soon as its script loads, and /privacy says none
// are set before a visitor accepts. So its script may only be asked for after a stored yes.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { identifyPage, setConsent } from '../src/lib/analytics/clarity.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const snippet = [
	...read('src/app.html').matchAll(/<script type="text\/javascript">([\s\S]*?)<\/script>/g)
]
	.map((m) => m[1])
	.find((code) => code.includes('startClarity'));

/**
 * Runs the snippet in a page whose stored answer is `answer`, and says what it loaded. With `idle`, the browser is
 * busy until settle().
 */
function page(answer, { storage = true, idle = false } = {}) {
	const loaded = [];
	const waiting = [];
	const window = {
		location: { pathname: '/', hostname: 'localhost' },
		requestIdleCallback: (run) => (idle ? waiting.push(run) : run())
	};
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
	return { window, loaded, settle: () => waiting.splice(0).forEach((run) => run()) };
}

test('nothing is asked of Clarity before a yes, after a no, on an older yes, or with storage blocked', () => {
	for (const p of [
		page(null),
		page('denied'),
		page('granted'),
		page('granted-2', { storage: false })
	]) {
		assert.deepEqual(p.loaded, []);
		assert.equal(p.window.clarity, undefined);
	}
});

test('a stored yes holds on the next page, and Accept loads it once', () => {
	const stored = page('granted-2');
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

/** Runs `steps` with the page's window and an empty tab store in place, as clarity.ts finds them in a browser. */
function inBrowser(p, steps) {
	const store = new Map();
	const sessionStorage = {
		getItem: (k) => store.get(k) ?? null,
		setItem: (k, v) => store.set(k, v),
		removeItem: (k) => store.delete(k)
	};
	const cleared = [];
	const document = {
		set cookie(line) {
			cleared.push(line.split('=')[0]);
		}
	};
	const before = [globalThis.window, globalThis.sessionStorage, globalThis.document];
	Object.defineProperty(globalThis, 'document', { value: document, configurable: true });
	Object.defineProperty(globalThis, 'window', { value: p.window, configurable: true });
	Object.defineProperty(globalThis, 'sessionStorage', {
		value: sessionStorage,
		configurable: true
	});
	try {
		steps(store, cleared);
	} finally {
		Object.defineProperty(globalThis, 'window', { value: before[0], configurable: true });
		Object.defineProperty(globalThis, 'sessionStorage', { value: before[1], configurable: true });
		Object.defineProperty(globalThis, 'document', { value: before[2], configurable: true });
	}
}

test('taking the yes back stops Clarity, clears the tab id, and a new yes starts it again', () => {
	const p = page(null);
	inBrowser(p, (store, cleared) => {
		identifyPage('/');
		assert.equal(store.size, 0, 'nothing is stored before an answer');
		setConsent(true);
		assert.equal(p.loaded.length, 1);
		assert.equal(store.size, 1);
		const calls = p.window.clarity.q;
		setConsent(false);
		assert.deepEqual(Array.from(calls, (c) => [...c]).slice(-2), [['consent', false], ['stop']]);
		assert.equal(p.window.clarity, undefined);
		assert.equal(store.size, 0);
		assert.deepEqual(cleared, ['_clck', '_clsk']);
		setConsent(true);
		assert.equal(p.loaded.length, 2);
	});
});

test('a yes taken back before the page is idle loads nothing', () => {
	const p = page(null, { idle: true });
	inBrowser(p, () => {
		setConsent(true);
		setConsent(false);
		p.settle();
		assert.deepEqual(p.loaded, []);
	});
});
