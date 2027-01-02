// The site's one list of editors (src/lib/content/editors.ts) against the engine's: the editors its tools run in, as
// scripts/sync-tools.mjs read them from its docs. And the site's own sentences against that list.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITOR_IDS, EDITORS } from '../src/lib/content/editors.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NAMES = EDITORS.map((e) => e.name);

/** The lists of three editors or more in a text that leave one of `names` out, with the line each starts on. */
function short(text, names) {
	const one = `(?:${names.join('|')})`;
	const list = new RegExp(`\\b${one}(?:,?\\s+(?:(?:and|or)\\s+)?${one}\\b){2,}`, 'g');
	return [...text.matchAll(list)]
		.filter(([found]) => !names.every((name) => found.includes(name)))
		.map((m) => `line ${text.slice(0, m.index).split('\n').length}: ${m[0].replace(/\s+/g, ' ')}`);
}

test('the site names the editors the engine works with, and no other', () => {
	const snapshot = JSON.parse(
		readFileSync(join(REPO_ROOT, 'src/lib/content/tools/tools.generated.json'), 'utf8')
	);
	const engine = new Set(snapshot.tools.flatMap((t) => t.editors));
	assert.deepEqual([...EDITOR_IDS].sort(), [...engine].sort());
});

test('a sentence that lists the editors leaves none out', () => {
	const src = join(REPO_ROOT, 'src');
	const files = readdirSync(src, { recursive: true })
		.map((f) => f.replaceAll('\\', '/'))
		// A post says what was true on its day.
		.filter((f) => /\.(svelte|ts|js|html)$/.test(f) && !f.startsWith('lib/content/posts/'))
		.map((f) => `src/${f}`);
	files.push('static/llms.txt');
	const missing = files.flatMap((f) =>
		short(readFileSync(join(REPO_ROOT, f), 'utf8'), NAMES).map((found) => `${f} ${found}`)
	);
	assert.deepEqual(missing, []);
});

test('the check finds a list an added editor is missing from, over a line break too', () => {
	const names = ['Photoshop', 'GIMP', 'PhotoCraft', 'Newpaint'];
	assert.deepEqual(short('In your\nPhotoshop, GIMP\n\tor PhotoCraft.', names), [
		'line 2: Photoshop, GIMP or PhotoCraft'
	]);
	assert.deepEqual(short('Photoshop, GIMP, PhotoCraft and Newpaint', names), []);
	// Two editors are named together on purpose, where a feature runs in those two.
	assert.deepEqual(short('Photoshop and PhotoCraft only', names), []);
});
