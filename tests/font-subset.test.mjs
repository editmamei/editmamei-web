// The site is set in Editmamei Wink (headlines) and Wink Text (everything read), one file per weight. A character
// they lack is drawn in another font, and a weight with no file is drawn in the wrong one. Each weight comes twice:
// "-basic" holds what our pages use, and one character outside it makes the browser fetch the other file as well.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = join(ROOT, '.svelte-kit', 'cloudflare');
const skip = existsSync(join(BUILD, 'index.html')) ? false : 'run npm run build first';

const css = readFileSync(join(ROOT, 'src', 'routes', 'layout.css'), 'utf8');
const all = [...css.matchAll(/url\('\/fonts\/(editmamei-wink[a-z-]*\.woff2)'\)/g)].map((m) => m[1]);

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
const small = all.filter((file) => file.endsWith('-basic.woff2'));
const files = all.filter((file) => !small.includes(file));

/** The ranges layout.css gives the face that uses this file. */
function ranges(file) {
	const face = css.split('@font-face').find((block) => block.includes(`/${file}'`));
	return [...face.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)].map(([, from, to]) => [
		parseInt(from, 16),
		parseInt(to ?? from, 16)
	]);
}
const inside = (list, code) => list.some(([from, to]) => code >= from && code <= to);

test('every weight holds the same characters, English and Western European', () => {
	assert.equal(files.length, 7);
	const first = [...characters(files[0])].sort((a, b) => a - b);
	for (const char of 'AZaz09éñüß×·–—‘’“”•…€™')
		assert.ok(first.includes(char.codePointAt(0)), `${char} is drawn in another font`);
	for (const file of files)
		assert.deepEqual(
			[...characters(file)].sort((a, b) => a - b),
			first,
			file
		);
});

test('each small file holds what the page is told it holds, and never overlaps the other', () => {
	assert.deepEqual(
		small.map((file) => file.replace('-basic', '')),
		files
	);
	const told = ranges(small[0]);
	const rest = ranges(files[0]);
	for (const file of small) {
		assert.deepEqual(ranges(file), told, file);
		const held = characters(file);
		assert.ok(!held.has(0xe8), `${file} is cut down`);
		for (const [from, to] of told)
			for (let code = from; code <= to; code++) {
				assert.ok(held.has(code), `U+${code.toString(16)} is missing from ${file}`);
				assert.ok(!inside(rest, code), `U+${code.toString(16)} is in both`);
			}
	}
	for (const file of files) {
		assert.deepEqual(ranges(file), rest, file);
		for (const code of characters(file))
			assert.ok(inside(told, code) || inside(rest, code), `U+${code.toString(16)} is in neither`);
	}
});

test('every weight the pages ask for has its own file', () => {
	const faces = css.split('@font-face').flatMap((block) => {
		const [, family] = block.match(/font-family: '(Editmamei Wink(?: Text)?)'/) ?? [];
		const [, from, to = from] = block.match(/font-weight: (\d+)(?: (\d+))?;/) ?? [];
		const [, file] = block.match(/editmamei-wink-(?:text-)?([a-z]+)\.woff2/) ?? [];
		return family && file ? [{ family, from: +from, to: +to, file }] : [];
	});
	const drawn = (family, weight) =>
		faces
			.filter((f) => f.family === family && f.from <= weight && weight <= f.to)
			.map((f) => f.file);
	const read = { 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold' };
	for (const [weight, file] of Object.entries(read))
		assert.deepEqual(drawn('Editmamei Wink Text', +weight), [file], weight);
	// Headlines ask for 750 and 780. Without the range they would all be drawn in Extrabold.
	const headline = { 600: 'semibold', 700: 'bold', 750: 'bold', 780: 'bold', 800: 'extrabold' };
	for (const [weight, file] of Object.entries(headline))
		assert.deepEqual(drawn('Editmamei Wink', +weight), [file], weight);
});

test('app.html preloads the two fonts every page opens with, and the license is beside the files', () => {
	const app = readFileSync(join(ROOT, 'src', 'app.html'), 'utf8');
	const preloaded = [...app.matchAll(/href="\/fonts\/([^"]+)"/g)].map((m) => m[1]);
	assert.deepEqual(preloaded.sort(), [
		'editmamei-wink-bold-basic.woff2',
		'editmamei-wink-text-regular-basic.woff2'
	]);
	for (const file of preloaded) assert.ok(small.includes(file), file);
	const license = readFileSync(join(ROOT, 'static', 'fonts', 'OFL.txt'), 'utf8');
	for (const part of [
		/Reserved Font Name "Editmamei Wink"/,
		/The Bricolage Grotesque Project Authors/,
		/SIL OPEN FONT LICENSE Version 1\.1/
	])
		assert.match(license, part);
});

test('no built page needs more than the small files', { skip }, () => {
	const told = ranges(small[0]);
	const rest = ranges(files[0]);
	// Signs, not letters: Wink has none of these, and the system draws them.
	const signs = new Set('→↗✓✎▾⇆');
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
			return !/\s/.test(c) && !signs.has(c) && !inside(told, code);
		});
		assert.deepEqual(
			extra.map((c) => `${c}${inside(rest, c.codePointAt(0)) ? '' : ' (not in Wink at all)'}`),
			[],
			`${page} uses characters outside the small files`
		);
	}
});
