// Pins the /tools directory data without Vite: the generated snapshot is read
// as JSON and the TypeScript copy files are parsed as text, then checked
// against the same rules src/lib/content/tools/index.ts enforces at build
// time. Also unit-tests the generator (scripts/sync-tools.mjs).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITOR_IDS } from '../src/lib/content/editors.ts';
import { parseEditors, parseToolsDoc, serialize, sortTools } from '../scripts/sync-tools.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');
const TOOLS_DIR = join(REPO_ROOT, 'src', 'lib', 'content', 'tools');

const snapshot = JSON.parse(readFileSync(join(TOOLS_DIR, 'tools.generated.json'), 'utf8'));
const copySource = readFileSync(join(TOOLS_DIR, 'tool-copy.ts'), 'utf8');
const categoriesSource = readFileSync(join(TOOLS_DIR, 'categories.ts'), 'utf8');

/** Tool names keyed in TOOL_COPY (one tab of indentation, unquoted key). */
const copyIds = Array.from(copySource.matchAll(/^\t([a-z][a-z0-9_]*): \{/gm), (m) => m[1]);

/** The block of text for one TOOL_COPY entry. */
function copyEntry(id) {
	const start = copySource.indexOf(`\t${id}: {`);
	const end = copySource.indexOf('\n\t}', start);
	return copySource.slice(start, end);
}

const categoryLabels = Array.from(
	categoriesSource.matchAll(/^\t\tlabel: '([^']+)',$/gm),
	(m) => m[1]
);

/** dev/none names from the leak guard's generated BLOCKED list. */
const blocked = (() => {
	const src = readFileSync(join(REPO_ROOT, 'scripts', 'check-leak-guard.mjs'), 'utf8');
	const m = src.match(/const BLOCKED = \[([^\]]*)\]/);
	assert.ok(m, 'BLOCKED list not found in scripts/check-leak-guard.mjs');
	return Array.from(m[1].matchAll(/'([^']+)'/g), (x) => x[1]);
})();

test('snapshot holds only community and pro tools, with known editors', () => {
	assert.ok(snapshot.tools.length > 0);
	for (const t of snapshot.tools) {
		assert.ok(['community', 'pro'].includes(t.edition), `${t.id}: edition ${t.edition}`);
		assert.ok(t.family, `${t.id}: no family`);
		assert.ok(Array.isArray(t.editors), `${t.id}: editors is not a list`);
		for (const e of t.editors) assert.ok(EDITOR_IDS.includes(e), `${t.id}: editor ${e}`);
	}
});

test('no dev or none tool appears in the snapshot or the copy', () => {
	assert.ok(blocked.length > 0, 'BLOCKED list is empty; the check would prove nothing');
	const ids = new Set(snapshot.tools.map((t) => t.id));
	for (const name of blocked) {
		assert.ok(!ids.has(name), `${name} is dev/none but is in tools.generated.json`);
		assert.ok(!copySource.includes(name), `${name} is dev/none but is named in tool-copy.ts`);
	}
});

test('no old-style tool identifier appears in the snapshot or the copy', () => {
	const old = /\b(?:ps|gimp|pc)_[a-z]/;
	assert.ok(!old.test(JSON.stringify(snapshot)), 'tools.generated.json names an old tool');
	assert.ok(!old.test(copySource), 'tool-copy.ts names an old tool');
});

test('every generated tool has copy, and every copy entry is a generated tool', () => {
	const generated = new Set(snapshot.tools.map((t) => t.id));
	const written = new Set(copyIds);
	assert.equal(written.size, copyIds.length, 'duplicate key in tool-copy.ts');
	for (const id of generated) assert.ok(written.has(id), `${id} has no entry in tool-copy.ts`);
	for (const id of written) assert.ok(generated.has(id), `tool-copy.ts has stale entry ${id}`);
});

test('every tool lands in a listed family', () => {
	assert.ok(categoryLabels.length > 0);
	for (const t of snapshot.tools) {
		assert.ok(
			categoryLabels.includes(t.family),
			`${t.id}: family "${t.family}" is not in categories.ts`
		);
	}
	const used = new Set(snapshot.tools.map((t) => t.family));
	for (const label of categoryLabels) assert.ok(used.has(label), `family "${label}" has no tool`);
});

test('every copy entry has a task and a summary of about 120 characters at most', () => {
	for (const id of copyIds) {
		const entry = copyEntry(id);
		assert.match(entry, /task: ['"].+['"]/, `${id}: no task`);
		const summary = entry.match(/summary:\s*(['"])(.+?)\1,?(?:\n|$)/s)?.[2];
		assert.ok(summary, `${id}: no summary`);
		assert.ok(summary.length <= 125, `${id}: summary is ${summary.length} characters`);
	}
});

test('copy uses no em-dashes', () => {
	for (const [name, src] of [
		['tool-copy.ts', copySource],
		['categories.ts', categoriesSource]
	]) {
		assert.ok(!src.includes('—'), `${name} contains an em-dash`);
	}
});

test('snapshot metadata is well formed and the list is sorted', () => {
	assert.match(snapshot.snapshotDate, /^\d{4}-\d{2}-\d{2}$/);
	assert.ok(!Number.isNaN(Date.parse(snapshot.snapshotDate)));
	assert.match(snapshot.source.version, /^\d+\.\d+\.\d+/);
	const ids = snapshot.tools.map((t) => t.id);
	assert.deepEqual(ids, [...ids].sort());
	assert.equal(new Set(ids).size, ids.length, 'duplicate tool name');
	for (const id of ids) assert.match(id, /^[a-z][a-z0-9_]*$/);
});

// Generator

const DOC = `
# Tools

**3 tools in all: 2 in Community and 1 in Pro.**

## Help

Some words.

| Tool | What it does | Edition | Editors |
| --- | --- | --- | --- |
| \`status\` | Lists what is connected. | Community | Both |
| \`report_problem\` | Writes a bundle. | Community | None needed |

## Editing

| Tool | What it does | Edition | Editors |
| --- | --- | --- | --- |
| \`select\` | Makes a selection. | Pro | Both. AI modes: Photoshop only. |

## Closing

No table here.
`;

test('generator reads families, editions and editors from the doc', () => {
	assert.deepEqual(sortTools(parseToolsDoc(DOC)), [
		{ id: 'report_problem', family: 'Help', edition: 'community', editors: [] },
		{
			id: 'select',
			family: 'Editing',
			edition: 'pro',
			editors: ['photoshop', 'gimp'],
			editorsNote: 'AI modes: Photoshop only.'
		},
		{ id: 'status', family: 'Help', edition: 'community', editors: ['photoshop', 'gimp'] }
	]);
});

test('generator output is deterministic regardless of doc order', () => {
	const tools = parseToolsDoc(DOC);
	const a = serialize({ tools: sortTools(tools) });
	const b = serialize({ tools: sortTools([...tools].reverse()) });
	assert.equal(a, b);
	assert.ok(a.endsWith('}\n'));
});

test('editors cells parse into lists and notes', () => {
	assert.deepEqual(parseEditors('Both'), { editors: ['photoshop', 'gimp'] });
	assert.deepEqual(parseEditors('Photoshop only'), { editors: ['photoshop'] });
	assert.deepEqual(parseEditors('GIMP only'), { editors: ['gimp'] });
	assert.deepEqual(parseEditors('None needed'), { editors: [] });
	assert.deepEqual(parseEditors('All three'), { editors: ['photoshop', 'gimp', 'photocraft'] });
	assert.deepEqual(parseEditors('Photoshop and PhotoCraft'), {
		editors: ['photoshop', 'photocraft']
	});
	assert.deepEqual(parseEditors('GIMP and PhotoCraft'), { editors: ['gimp', 'photocraft'] });
	assert.deepEqual(parseEditors('PhotoCraft only'), { editors: ['photocraft'] });
	assert.deepEqual(parseEditors('All three. Undo and redo: Photoshop and PhotoCraft only.'), {
		editors: ['photoshop', 'gimp', 'photocraft'],
		editorsNote: 'Undo and redo: Photoshop and PhotoCraft only.'
	});
	assert.deepEqual(
		parseEditors(
			'`open_raw`: all three. `adjust_layer` and `read_layer`: Photoshop and PhotoCraft. The rest: Photoshop only.'
		),
		{
			editors: ['photoshop', 'gimp', 'photocraft'],
			editorsNote:
				'open_raw: all three. adjust_layer and read_layer: Photoshop and PhotoCraft. The rest: Photoshop only.'
		}
	);
	assert.deepEqual(parseEditors(''), { editors: [] });
	assert.deepEqual(parseEditors('Both. Undo and redo: Photoshop only.'), {
		editors: ['photoshop', 'gimp'],
		editorsNote: 'Undo and redo: Photoshop only.'
	});
	assert.deepEqual(parseEditors('`open_raw`: both. The rest: Photoshop only.'), {
		editors: ['photoshop', 'gimp'],
		editorsNote: 'open_raw: both. The rest: Photoshop only.'
	});
	assert.throws(() => parseEditors('Sometimes'), /names no editor/);
});

test('generator fails loudly on a row it cannot read', () => {
	const bad = (from, to) => () => parseToolsDoc(DOC.replace(from, to));
	assert.throws(bad('| Community | Both |', '| Free | Both |'), /not Community or Pro/);
	assert.throws(bad('`status`', 'status'), /backticked identifier/);
	assert.throws(bad('| Both |\n| `report', '| Both | extra |\n| `report'), /4 columns/);
	assert.throws(bad('| Lists what is connected. |', '|  |'), /no description/);
	assert.throws(bad('`report_problem`', '`status`'), /duplicate/);
	assert.throws(
		bad('| Tool | What it does | Edition | Editors |', '| Tool | Text | Edition | Editors |'),
		/header/
	);
	assert.throws(
		bad(
			'**3 tools in all: 2 in Community and 1 in Pro.**',
			'**4 tools in all: 3 in Community and 1 in Pro.**'
		),
		/rows give/
	);
	assert.throws(() => parseToolsDoc('# Tools\n\nNo tables.'), /no tool rows/);
	assert.throws(() => parseToolsDoc('| `a` | b | Pro | Both |'), /before any family/);
});
