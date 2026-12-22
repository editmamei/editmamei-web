// Every page preloads a small cut of the brand font that holds only the characters the site uses. One character
// outside it makes the browser fetch the full file as well, for every reader of that page.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = join(ROOT, '.svelte-kit', 'cloudflare');
const skip = existsSync(join(BUILD, 'index.html')) ? false : 'run npm run build first';

/** The ranges layout.css gives the face that uses this file. */
function ranges(file) {
	const css = readFileSync(join(ROOT, 'src', 'routes', 'layout.css'), 'utf8');
	const face = css.split('@font-face').find((block) => block.includes(file));
	return [...face.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)].map(([, from, to]) => [
		parseInt(from, 16),
		parseInt(to ?? from, 16)
	]);
}

const inside = (list, code) => list.some(([from, to]) => code >= from && code <= to);

test('app.html preloads the small cut, and the two cuts of the font never overlap', () => {
	assert.match(
		readFileSync(join(ROOT, 'src', 'app.html'), 'utf8'),
		/href="\/fonts\/bricolage-grotesque-basic\.woff2"/
	);
	const rest = ranges('bricolage-grotesque-latin.woff2');
	for (const [from, to] of ranges('bricolage-grotesque-basic.woff2'))
		for (let code = from; code <= to; code++)
			assert.ok(!inside(rest, code), `U+${code.toString(16)} is in both`);
});

test('no built page needs the full font', { skip }, () => {
	const small = ranges('bricolage-grotesque-basic.woff2');
	const full = ranges('bricolage-grotesque-latin.woff2');
	const pages = readdirSync(BUILD, { recursive: true }).filter((f) => String(f).endsWith('.html'));
	assert.ok(pages.length > 30);
	for (const page of pages) {
		const html = readFileSync(join(BUILD, String(page)), 'utf8');
		// What is drawn in the brand font: not scripts, styles, or code, which has its own.
		const text = html
			.replace(/<head>[\s\S]*?<\/head>/, '')
			.replace(/<(script|style|code|pre|svg)\b[\s\S]*?<\/\1>/g, '')
			.replace(/<[^>]+>/g, '');
		const extra = [...new Set(text)].filter((c) => {
			const code = c.codePointAt(0);
			return !inside(small, code) && inside(full, code);
		});
		assert.deepEqual(extra, [], `${page} uses characters outside the small font`);
	}
});
