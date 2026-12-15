// The /engine/tools directory data: the generated tool list joined with the
// written copy and categories. Importing this module validates the join and
// throws on any mismatch, which fails `npm run build`. The same checks run
// under `npm test` (tests/tools-directory.test.mjs).

import snapshotJson from './tools.generated.json';
import { CATEGORIES, type Category, type CategoryId } from './categories';
import { TOOL_COPY, type ToolMedia } from './tool-copy';

export type Editor = 'photoshop' | 'gimp' | 'photocraft';
export type Edition = 'community' | 'pro';

export interface Tool {
	/** Tool name, also the row's anchor (`/engine/tools#select`). */
	id: string;
	/** The family heading in docs/tools.md. */
	family: string;
	category: CategoryId;
	edition: Edition;
	/** Editors the tool runs in. Empty when it needs none. */
	editors: Editor[];
	/** What differs by editor, in the doc's words. */
	editorsNote?: string;
	task: string;
	summary: string;
	keywords: string[];
	media?: ToolMedia;
}

interface GeneratedTool {
	id: string;
	family: string;
	edition: string;
	editors: string[];
	editorsNote?: string;
}

const EDITORS: Editor[] = ['photoshop', 'gimp', 'photocraft'];
const EDITIONS: Edition[] = ['community', 'pro'];

function build(): Tool[] {
	const problems: string[] = [];
	const generated = snapshotJson.tools as GeneratedTool[];
	const generatedIds = new Set(generated.map((t) => t.id));
	const categoryByLabel = new Map(CATEGORIES.map((c) => [c.label, c.id]));

	for (const id of Object.keys(TOOL_COPY)) {
		if (!generatedIds.has(id)) {
			problems.push(`tool-copy.ts has an entry for ${id}, which is not a shipped tool`);
		}
	}

	const tools: Tool[] = [];
	for (const g of generated) {
		const copy = TOOL_COPY[g.id];
		if (!copy) {
			problems.push(`${g.id} has no entry in tool-copy.ts`);
			continue;
		}
		if (!EDITIONS.includes(g.edition as Edition)) {
			problems.push(`${g.id}: edition ${g.edition} is not community or pro`);
		}
		for (const e of g.editors) {
			if (!EDITORS.includes(e as Editor)) problems.push(`${g.id}: unknown editor ${e}`);
		}
		const category = categoryByLabel.get(g.family);
		if (!category) {
			problems.push(`${g.id}: family "${g.family}" is not listed in categories.ts`);
			continue;
		}
		tools.push({
			id: g.id,
			family: g.family,
			category,
			edition: g.edition as Edition,
			editors: g.editors as Editor[],
			editorsNote: g.editorsNote,
			task: copy.task,
			summary: copy.summary,
			keywords: copy.keywords ?? [],
			media: copy.media
		});
	}

	if (problems.length > 0) {
		throw new Error(`Tools directory data is inconsistent:\n- ${problems.join('\n- ')}`);
	}

	const categoryOrder = new Map(CATEGORIES.map((c, i) => [c.id, i]));
	const copyOrder = new Map(Object.keys(TOOL_COPY).map((id, i) => [id, i]));
	return tools.sort(
		(a, b) =>
			categoryOrder.get(a.category)! - categoryOrder.get(b.category)! ||
			copyOrder.get(a.id)! - copyOrder.get(b.id)!
	);
}

export const tools: Tool[] = build();

export const snapshot = {
	version: snapshotJson.source.version,
	date: snapshotJson.snapshotDate
};

function count(pred: (t: Tool) => boolean): number {
	return tools.filter(pred).length;
}

/** Counts for copy anywhere on the site, so no page types a number by hand. */
export const toolCounts = {
	total: tools.length,
	/** Tools that run in Photoshop, at least in part. */
	photoshop: count((t) => t.editors.includes('photoshop')),
	/** Tools that run in GIMP, at least in part. */
	gimp: count((t) => t.editors.includes('gimp')),
	/** Tools that run in PhotoCraft, at least in part. */
	photocraft: count((t) => t.editors.includes('photocraft')),
	community: count((t) => t.edition === 'community'),
	pro: count((t) => t.edition === 'pro')
};

/** Categories that have at least one tool, in page order. */
export const categories: Category[] = CATEGORIES.filter((c) =>
	tools.some((t) => t.category === c.id)
);

export { CATEGORIES, type Category, type CategoryId };
