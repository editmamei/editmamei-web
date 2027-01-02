#!/usr/bin/env node
/**
 * Writes src/lib/content/tools/tools.generated.json, the list of tools behind
 * the /engine/tools directory, from the public editmamei repo's docs/tools.md.
 *
 * Usage:
 *   node scripts/sync-tools.mjs [--source <editmamei checkout>] [--date YYYY-MM-DD] [--check]
 *
 * --source  Path to a checkout of github.com/editmamei/editmamei. Defaults to
 *           the EDITMAMEI_SRC environment variable, then ../Editmamei.
 * --date    The snapshot date to record. By default the existing date is kept
 *           when the tool list and version are unchanged, and today's date is
 *           used otherwise.
 * --check   Compare only. Exits 1 if the committed file is out of date.
 *
 * docs/tools.md holds one table per family. Each `## <Family>` heading is
 * followed by `| Tool | What it does | Edition | Editors |` and one row per
 * tool: `| `name` | text | Community or Pro | editors text |`. A public test
 * pins that table to the tools a build serves. Any table row that does not
 * parse throws, so a format change fails the sync instead of dropping a tool.
 * The output is sorted by id so reruns are byte-identical.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');
export const OUTPUT_PATH = join(
	REPO_ROOT,
	'src',
	'lib',
	'content',
	'tools',
	'tools.generated.json'
);

const HEADER_CELLS = ['Tool', 'What it does', 'Edition', 'Editors'];
const ROW_NAME = /^`([a-z][a-z0-9_]*)`$/;
// As the doc writes them today. An editor added to the doc is added here by hand: its words decide the rows below.
const ALL_EDITORS = ['photoshop', 'gimp', 'photocraft'];
const EDITORS_LEAD = [
	[/^all three\b/i, ALL_EDITORS],
	[/^both\b/i, ['photoshop', 'gimp']],
	[/^photoshop and photocraft\b/i, ['photoshop', 'photocraft']],
	[/^gimp and photocraft\b/i, ['gimp', 'photocraft']],
	[/^photoshop only\b/i, ['photoshop']],
	[/^gimp only\b/i, ['gimp']],
	[/^photocraft only\b/i, ['photocraft']],
	[/^none needed\b/i, []]
];

/**
 * Reads the Editors column. A cell that opens with All three, Both, a pair
 * (Photoshop and PhotoCraft), one editor's name and "only", or None needed
 * gives the list, and any text after the first sentence is
 * the note. A cell that opens with an op name instead (`open_raw`: both. The
 * rest: Photoshop only.) lists every editor it names and keeps the whole cell as
 * the note. An empty cell means no editor. Anything else throws.
 */
export function parseEditors(cell) {
	const text = cell.replaceAll('`', '').trim();
	if (text === '') return { editors: [] };
	for (const [lead, editors] of EDITORS_LEAD) {
		const m = lead.exec(text);
		if (!m) continue;
		const rest = text
			.slice(m[0].length)
			.replace(/^\s*(?:only)?\./i, '')
			.trim();
		return rest ? { editors, editorsNote: rest } : { editors };
	}
	const named = [];
	if (/\ball three\b/i.test(text)) named.push(...ALL_EDITORS);
	else if (/\bboth\b/i.test(text)) named.push('photoshop', 'gimp');
	else {
		if (/\bphotoshop\b/i.test(text)) named.push('photoshop');
		if (/\bgimp\b/i.test(text)) named.push('gimp');
	}
	if (/\bphotocraft\b/i.test(text) && !named.includes('photocraft')) named.push('photocraft');
	if (named.length === 0) throw new Error(`Editors cell names no editor: "${text}"`);
	return { editors: named, editorsNote: text };
}

/**
 * Parses docs/tools.md into the tool list. Rows keep the order of the doc;
 * the caller sorts. Also checks the doc's own "N tools in all" line when it
 * is there.
 */
export function parseToolsDoc(markdown) {
	const tools = [];
	const seen = new Set();
	const families = [];
	let family = null;
	let sawHeader = false;
	for (const [i, raw] of markdown.replace(/\r\n/g, '\n').split('\n').entries()) {
		const line = raw.trim();
		const where = `docs/tools.md line ${i + 1}`;
		const heading = /^##\s+(.+)$/.exec(line);
		if (heading) {
			family = heading[1].trim();
			sawHeader = false;
			continue;
		}
		if (!line.startsWith('|')) continue;
		if (!family) throw new Error(`${where}: table row before any family heading`);
		const cells = line
			.replace(/^\|/, '')
			.replace(/\|$/, '')
			.split('|')
			.map((c) => c.trim());
		if (cells.length !== 4) throw new Error(`${where}: expected 4 columns, got ${cells.length}`);
		if (cells[0] === 'Tool') {
			if (cells.join('|') !== HEADER_CELLS.join('|')) {
				throw new Error(`${where}: unexpected table header "${cells.join(' | ')}"`);
			}
			sawHeader = true;
			continue;
		}
		if (/^-+$/.test(cells[0])) continue;
		if (!sawHeader) throw new Error(`${where}: table row without a header row`);
		const name = ROW_NAME.exec(cells[0]);
		if (!name) throw new Error(`${where}: tool name "${cells[0]}" is not a backticked identifier`);
		const id = name[1];
		if (seen.has(id)) throw new Error(`${where}: duplicate tool ${id}`);
		seen.add(id);
		if (!cells[1]) throw new Error(`${where}: ${id} has no description`);
		const edition = { community: 'community', pro: 'pro' }[cells[2].toLowerCase()];
		if (!edition)
			throw new Error(`${where}: ${id} has edition "${cells[2]}", not Community or Pro`);
		if (!families.includes(family)) families.push(family);
		tools.push({ id, family, edition, ...parseEditors(cells[3]) });
	}
	if (tools.length === 0) throw new Error('docs/tools.md: no tool rows found');
	const total = /\*\*(\d+) tools in all: (\d+) in Community and (\d+) in Pro\.?\*\*/.exec(markdown);
	if (total) {
		const pro = tools.filter((t) => t.edition === 'pro').length;
		const want = [Number(total[1]), Number(total[2]), Number(total[3])];
		const got = [tools.length, tools.length - pro, pro];
		if (want.join() !== got.join()) {
			throw new Error(
				`docs/tools.md says ${want.join('/')} (all/community/pro) but its rows give ${got.join('/')}`
			);
		}
	}
	return tools;
}

export function sortTools(tools) {
	return [...tools].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export function serialize(snapshot) {
	// Short string arrays go on one line, as Prettier writes them, so `npm run lint` passes on the file.
	const json = JSON.stringify(snapshot, null, '\t').replace(
		/\[\n(?:\t+"[^"\n]*",?\n)+\t*\]/g,
		(block) =>
			block.replace(/\n\t*/g, ' ').replace('[ ', '[').replace(' ]', ']').replace(/, ?\]/, ']')
	);
	return `${json}\n`;
}

function today() {
	const d = new Date();
	const pad = (n) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parseArgs(argv) {
	const args = { source: null, date: null, check: false };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === '--check') args.check = true;
		else if (a === '--source') args.source = argv[++i];
		else if (a === '--date') args.date = argv[++i];
		else throw new Error(`unknown argument: ${a}`);
	}
	if (args.date && !/^\d{4}-\d{2}-\d{2}$/.test(args.date)) {
		throw new Error(`--date must be YYYY-MM-DD, got ${args.date}`);
	}
	return args;
}

function main() {
	const args = parseArgs(process.argv.slice(2));
	const sourceRoot = resolve(
		args.source ?? process.env.EDITMAMEI_SRC ?? join(REPO_ROOT, '..', 'Editmamei')
	);
	const docFile = join(sourceRoot, 'docs', 'tools.md');
	if (!existsSync(docFile)) {
		throw new Error(
			`No docs/tools.md under ${sourceRoot}. Pass --source <editmamei checkout> or set EDITMAMEI_SRC.`
		);
	}
	const pkg = JSON.parse(readFileSync(join(sourceRoot, 'package.json'), 'utf8'));
	const tools = sortTools(parseToolsDoc(readFileSync(docFile, 'utf8')));

	const previous = existsSync(OUTPUT_PATH) ? JSON.parse(readFileSync(OUTPUT_PATH, 'utf8')) : null;
	const unchanged =
		previous &&
		previous.source?.version === pkg.version &&
		JSON.stringify(previous.tools) === JSON.stringify(tools);
	const snapshotDate = args.date ?? (unchanged ? previous.snapshotDate : today());

	const snapshot = {
		_generated: 'Do not edit. Regenerate with `node scripts/sync-tools.mjs --source <editmamei>`.',
		source: { package: pkg.name, version: pkg.version },
		snapshotDate,
		tools
	};
	const next = serialize(snapshot);
	const current = existsSync(OUTPUT_PATH) ? readFileSync(OUTPUT_PATH, 'utf8') : '';

	const counts = tools.reduce((acc, t) => {
		acc[t.edition] = (acc[t.edition] ?? 0) + 1;
		return acc;
	}, {});
	const summary = Object.entries(counts)
		.map(([k, v]) => `${k} ${v}`)
		.join(', ');

	if (args.check) {
		if (next !== current) {
			console.error(`tools.generated.json is out of date (${tools.length} tools: ${summary}).`);
			process.exit(1);
		}
		console.log(`tools.generated.json is current (${tools.length} tools: ${summary}).`);
		return;
	}
	if (next === current) {
		console.log(`No change (${tools.length} tools: ${summary}).`);
		return;
	}
	writeFileSync(OUTPUT_PATH, next);
	console.log(`Wrote ${relative(REPO_ROOT, OUTPUT_PATH)} (${tools.length} tools: ${summary}).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	try {
		main();
	} catch (err) {
		console.error(`sync-tools: ${err.message}`);
		process.exit(1);
	}
}
