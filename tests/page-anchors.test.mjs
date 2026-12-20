// Addresses that point into a page from outside this repo: the engine's update notice, older posts,
// and links people saved. Moving or folding a section must keep its id.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BUILD_DIR = join(
	resolve(dirname(fileURLToPath(import.meta.url)), '..'),
	'.svelte-kit',
	'cloudflare'
);
const skip = existsSync(join(BUILD_DIR, 'index.html'))
	? false
	: 'the build is absent: run npm run build first to enable these checks';

const ANCHORS = {
	'index.html': ['install', 'fork', 'ways', 'work', 'news'],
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

test('the phone home sends Try Connect to the start page, which has both ways in', { skip }, () => {
	const home = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
	for (const name of ['phone-home-hero-connect', 'phone-home-closing-connect']) {
		const tag = home.match(new RegExp(`<a[^>]*data-track="${name}"[^>]*>`))?.[0] ?? '';
		assert.match(tag, /href="\/connect\/start"/, `${name} no longer leads to /connect/start`);
	}
	const start = readFileSync(join(BUILD_DIR, 'connect', 'start.html'), 'utf8');
	assert.ok(start.includes('https://chatgpt.com/plugins/'), 'the ChatGPT listing link is gone');
	assert.ok(start.includes('https://connect.editmamei.com/mcp'), 'the connector address is gone');
});
