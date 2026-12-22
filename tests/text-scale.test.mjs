// The site's text sizes: a page that has moved to the shared scale (layout.css, --text-*) uses nothing else.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

/** Drawings of an app, a phone or a diagram, whose small type is part of the picture. */
const DRAWINGS = new Set([
	'src/lib/components/landing/AppWindow.svelte',
	'src/lib/components/connect/ConnectHero.svelte',
	'src/lib/components/connect/ConnectFlow.svelte',
	'src/lib/components/desktop/ConnectionDiagram.svelte'
]);
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const list = (dir) =>
	readdirSync(new URL(`../${dir}/`, import.meta.url), { recursive: true })
		.map((file) => `${dir}/${String(file).replaceAll('\\', '/')}`)
		.filter((file) => file.endsWith('.svelte'));
/** Every page, and the sections pages are made of. The menu, the footer and small widgets keep their own sizes. */
const PAGES = [
	...list('src/routes'),
	...list('src/lib/components/landing'),
	...list('src/lib/components/connect'),
	...list('src/lib/components/desktop'),
	...['PageHero', 'StatusPage', 'ProductLinks', 'InstallSection', 'EditionsTable'].map(
		(name) => `src/lib/components/${name}.svelte`
	)
].filter((file) => !DRAWINGS.has(file));
/** The wordmark on the home page: the name drawn large, not a text size. */
const WORDMARK = 'text-[clamp(3.1rem,17.4vw,9.75rem)]';
const OTHER_SIZE = /\btext-(?:\[(?:\d|clamp|calc|min|max)[^\]]*\]|(?:xs|sm|base|lg|xl|[2-9]xl)\b)/g;

test('the scale has six sizes', () => {
	const sizes = [...read('src/routes/layout.css').matchAll(/^\s*--text-([a-z]+):/gm)].map(
		(m) => m[1]
	);
	assert.deepEqual(sizes, ['display', 'section', 'card', 'lead', 'copy', 'fine']);
});

test('pages on the scale use no other text size', () => {
	for (const page of PAGES) {
		const others = (read(page).match(OTHER_SIZE) ?? []).filter((size) => size !== WORDMARK);
		assert.deepEqual(others, [], page);
	}
});
