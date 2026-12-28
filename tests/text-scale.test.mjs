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
	...list('src/lib/components/home'),
	...list('src/lib/components/tools'),
	...[
		'PageHero',
		'StatusPage',
		'ProductLinks',
		'InstallSection',
		'EditionsTable',
		'ExpertTile',
		'PricingPlans',
		'CommandLine',
		'CopyLinkButton'
	].map((name) => `src/lib/components/${name}.svelte`)
].filter((file) => !DRAWINGS.has(file));
/** The wordmark on the home page: the name drawn large, not a text size. Smaller on a phone held sideways. */
const WORDMARK = new Set(['text-[clamp(3.1rem,17.4vw,9.75rem)]', 'text-[4.5rem]']);
const OTHER_SIZE = /\btext-(?:\[(?:\d|clamp|calc|min|max)[^\]]*\]|(?:xs|sm|base|lg|xl|[2-9]xl)\b)/g;

test('the scale has six sizes', () => {
	const sizes = [...read('src/routes/layout.css').matchAll(/^\s*--text-([a-z]+):/gm)].map(
		(m) => m[1]
	);
	assert.deepEqual(sizes, ['display', 'section', 'card', 'lead', 'copy', 'fine']);
});

test('pages on the scale use no other text size', () => {
	for (const page of PAGES) {
		const others = (read(page).match(OTHER_SIZE) ?? []).filter((size) => !WORDMARK.has(size));
		assert.deepEqual(others, [], page);
	}
});

const ALL = list('src').map((file) => [file, read(file)]);
const classLists = (source) => [...source.matchAll(/class="([^"]*)"/g)].map((m) => m[1]);

test('a section that uses the dark stage styles brings them, whatever page it is on', () => {
	for (const [file, source] of ALL) {
		if (!/\blp-(?:stage|grain|fade)\b/.test(source)) continue;
		assert.ok(source.includes("import '#lib/components/landing/landing.css'"), file);
	}
});

test('white text never lands on a pale hover color, and a ring color comes with a ring', () => {
	for (const [file, source] of ALL) {
		for (const list of classLists(source)) {
			if (/(?<![\w:-])text-white(?![\w/-])/.test(list) && !list.includes('{'))
				assert.doesNotMatch(list, /hover:bg-(?:sage|paper|white|accent)(?![\w/-])/, file);
			if (/(?<![\w:-])ring-(?:white|accent|brand|black)\b/.test(list))
				assert.match(list, /(?<![\w:-])ring-\d/, `${file}: ${list}`);
		}
	}
});
