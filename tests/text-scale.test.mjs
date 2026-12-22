// The site's text sizes: a page that has moved to the shared scale (layout.css, --text-*) uses nothing else.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
/** The pages on the scale, and the sections they are made of. Add each one as it moves; none comes off. */
const PAGES = [
	'src/routes/+page.svelte',
	'src/routes/desktop/+page.svelte',
	'src/lib/components/landing/CompareLens.svelte',
	'src/lib/components/landing/StudioCampaign.svelte',
	'src/lib/components/landing/ReelShelf.svelte',
	'src/lib/components/landing/MindsetGallery.svelte'
];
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
