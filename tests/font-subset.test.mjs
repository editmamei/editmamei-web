// Every page preloads a small cut of the brand font that holds only the characters the site uses. One character
// outside it makes the browser fetch the full file as well, for every reader of that page.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';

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

/** The characters a woff2 file really holds, from its own character table (WOFF2 sections 4 and 5; cmap format 4). */
function characters(file) {
	const b = readFileSync(join(ROOT, 'static', 'fonts', file));
	let at = 48;
	const base128 = () => {
		let n = 0;
		for (;;) {
			const byte = b[at++];
			n = n * 128 + (byte & 127);
			if (byte < 128) return n;
		}
	};
	let offset = 0;
	let cmap;
	for (let i = b.readUInt16BE(12); i > 0; i--) {
		const flags = b[at++];
		const known = flags & 63;
		const tag = known === 63 ? b.toString('latin1', at, (at += 4)) : known;
		let length = base128();
		// glyf (10) and loca (11) are transformed unless marked 3, every other table only when marked.
		const version = flags >> 6;
		if (tag === 10 || tag === 11 ? version !== 3 : version !== 0) length = base128();
		if (tag === 0) cmap = offset;
		offset += length;
	}
	const data = brotliDecompressSync(b.subarray(at, at + b.readUInt32BE(20))).subarray(cmap);
	const held = new Set();
	for (let i = 0; i < data.readUInt16BE(2); i++) {
		const t = data.subarray(data.readUInt32BE(8 + i * 8));
		if (t.readUInt16BE(0) !== 4) continue;
		const segments = t.readUInt16BE(6);
		for (let s = 0; s < segments; s += 2) {
			const to = t.readUInt16BE(14 + s);
			const from = t.readUInt16BE(16 + segments + s);
			for (let code = from; code <= to && code < 0xffff; code++) held.add(code);
		}
	}
	return held;
}

test('the small cut holds every character the page is told it holds', () => {
	const held = characters('bricolage-grotesque-basic-2.woff2');
	assert.ok(held.has(0x41) && !held.has(0x100), 'the character table was read');
	for (const [from, to] of ranges('bricolage-grotesque-basic-2.woff2'))
		for (let code = from; code <= to; code++)
			assert.ok(held.has(code), `U+${code.toString(16)} is drawn in another font`);
});

test('app.html preloads the small cut, and the two cuts of the font never overlap', () => {
	assert.match(
		readFileSync(join(ROOT, 'src', 'app.html'), 'utf8'),
		/href="\/fonts\/bricolage-grotesque-basic-2\.woff2"/
	);
	const rest = ranges('bricolage-grotesque-latin.woff2');
	for (const [from, to] of ranges('bricolage-grotesque-basic-2.woff2'))
		for (let code = from; code <= to; code++)
			assert.ok(!inside(rest, code), `U+${code.toString(16)} is in both`);
});

test('no built page needs the full font', { skip }, () => {
	const small = ranges('bricolage-grotesque-basic-2.woff2');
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
