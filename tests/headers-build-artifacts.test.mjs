// Pins the cache rules for SvelteKit's files in the built _headers (.svelte-kit/cloudflare). The adapter appends
// /_app/* (no-cache) and then /_app/immutable/* (a year, with `! Cache-Control` to drop the no-cache). If the site's
// own _headers has an /_app/immutable/* block, the adapter merges its rules into that block instead, ahead of /_app/*,
// and the hashed files get Cache-Control set twice. `wrangler dev` adds the no-cache to hashed files whatever the
// order (production does not), so check caching on the deployed site, not locally. Like the other artifact tests
// this SKIPS when the build is absent.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { handle } from '../src/hooks.server.ts';
import { localizeResponse } from '../src/lib/pricing/local-prices.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');
const BUILT_HEADERS = join(REPO_ROOT, '.svelte-kit', 'cloudflare', '_headers');

const skip = existsSync(BUILT_HEADERS)
	? false
	: 'the build is absent — run npm run build first to enable artifact checks';

/** The rule blocks of a _headers file: path -> its header lines, in file order. */
function blocks(text) {
	const out = [];
	for (const line of text.split('\n')) {
		if (!line.trim() || line.trimStart().startsWith('#')) continue;
		if (/^\S/.test(line)) out.push({ path: line.trim(), lines: [] });
		else out.at(-1)?.lines.push(line.trim());
	}
	return out;
}

test('the source _headers leaves /_app/immutable/* to the adapter', () => {
	const source = readFileSync(join(REPO_ROOT, '_headers'), 'utf8');
	assert.ok(
		!blocks(source).some((b) => b.path === '/_app/immutable/*'),
		'an /_app/immutable/* block here makes the adapter merge its rules into it, ahead of /_app/*'
	);
});

test('the 404 page, which the Worker renders, gets the security headers the files get', () => {
	const files = blocks(readFileSync(join(REPO_ROOT, '_headers'), 'utf8')).find(
		(b) => b.path === '/*'
	);
	const hook = readFileSync(join(REPO_ROOT, 'src', 'hooks.server.ts'), 'utf8');
	const expected = files.lines.map((line) => {
		const [, name, value] = line.match(/^([^:]+): (.*)$/);
		return [name.toLowerCase(), value];
	});
	const table = hook.match(/SECURITY_HEADERS[^=]*= \{([\s\S]*?)\n\};/)[1];
	const given = [...table.matchAll(/'([a-z-]+)':\s*(?:'([^']*)'|"([^"]*)")/g)].map((m) => [
		m[1],
		m[2] ?? m[3]
	]);
	assert.ok(expected.length > 0);
	assert.deepEqual(given.sort(), expected.sort());
});

test('an address that is not found is never kept, so the page is there as soon as it exists', async () => {
	const answer = async (status, headers = {}) =>
		handle({ event: {}, resolve: async () => new Response('x', { status, headers }) });
	for (const status of [404, 400, 500]) {
		const res = await answer(status, { 'cache-control': 'public, max-age=60' });
		assert.equal(res.headers.get('cache-control'), 'no-store', String(status));
		assert.equal(res.headers.get('x-frame-options'), 'DENY', String(status));
	}
	// Anything else keeps the lifetime it came with, and is given none.
	const page = await answer(200, { 'cache-control': 'public, max-age=60' });
	assert.equal(page.headers.get('cache-control'), 'public, max-age=60');
	assert.equal(page.headers.get('x-frame-options'), 'DENY');
	assert.equal((await answer(200)).headers.get('cache-control'), null);

	// The Worker that shows local prices marks the 404 page too, and leaves that as it is.
	const request = new Request('https://editmamei.com/nope', { headers: { 'cf-ipcountry': 'DE' } });
	const missing = async () => answer(404, { 'content-type': 'text/html' });
	const marked = await localizeResponse(request, missing, new Map());
	assert.equal(marked.headers.get('cache-control'), 'no-store');
});

test('the Worker script is not served as a file', { skip }, () => {
	const build = dirname(BUILT_HEADERS);
	assert.ok(existsSync(join(build, '_worker.js')));
	assert.ok(readFileSync(join(build, '.assetsignore'), 'utf8').includes('_worker.js'));
});

test('hashed files are cached for a year, after the /_app/* no-cache rule', { skip }, () => {
	const built = blocks(readFileSync(BUILT_HEADERS, 'utf8'));
	const app = built.findIndex((b) => b.path === '/_app/*');
	const immutable = built.findIndex((b) => b.path === '/_app/immutable/*');
	assert.ok(app >= 0, '/_app/* rule missing');
	assert.ok(immutable > app, '/_app/immutable/* must come after /_app/*');
	assert.deepEqual(built[immutable].lines, [
		'! Cache-Control',
		'Cache-Control: public, immutable, max-age=31536000'
	]);
});
