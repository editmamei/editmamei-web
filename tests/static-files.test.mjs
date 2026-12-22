// Every picture and font that the source names by its address is in static/. A missing one is a 404 that no other
// check sees: the page still builds and looks almost right.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('every picture and font the source names is in static/', () => {
	const files = readdirSync(join(ROOT, 'src'), { recursive: true })
		.map(String)
		.filter((f) => /\.(?:svelte|ts|js|css|html|md)$/.test(f));
	const missing = new Set();
	let seen = 0;
	for (const file of files) {
		const source = readFileSync(join(ROOT, 'src', file), 'utf8');
		// Whole addresses only: one built from a variable (`${id}`, `{id}`) is not checked here.
		for (const [, path] of source.matchAll(
			/["'`( ](\/(?:landing|desktop|connect|icons|fonts|og|posts|listing)\/[\w./-]+\.(?:webp|png|jpe?g|woff2|ico))/g
		)) {
			seen++;
			if (!existsSync(join(ROOT, 'static', path))) missing.add(`${path} (${file})`);
		}
	}
	assert.ok(seen > 40);
	assert.deepEqual([...missing], []);
});
