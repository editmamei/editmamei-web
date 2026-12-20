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
	'index.html': ['install', 'fork', 'ways', 'work'],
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

test('the chat is offered only in a build that has its address', { skip }, () => {
	const start = readFileSync(join(BUILD_DIR, 'connect', 'start.html'), 'utf8');
	assert.equal(start.includes('Editmamei Chat'), Boolean(process.env.VITE_CHAT_URL));
	const tabs = [
		...start.matchAll(/<button[^>]*role="tab" id="start-(\w+)" aria-selected="(\w+)"/g)
	];
	const order = ['claude', 'chatgpt', 'other'];
	if (process.env.VITE_CHAT_URL) order.unshift('chat');
	assert.deepEqual(
		tabs.map((tab) => tab[1]),
		order
	);
	assert.deepEqual(
		tabs.map((tab) => tab[2]),
		order.map((_, i) => String(i === 0))
	);
});
