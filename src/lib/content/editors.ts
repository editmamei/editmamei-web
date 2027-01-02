/**
 * The photo editors Editmamei works with, in the order the site names them. The pages and the tools directory take the
 * list from here. tests/editors.test.mjs compares it with the editors the engine's tools run in, and names every
 * sentence on the site that lists the editors and leaves one out.
 */
export const EDITORS = [
	{ id: 'photoshop', name: 'Photoshop' },
	{ id: 'gimp', name: 'GIMP' },
	{ id: 'photocraft', name: 'PhotoCraft' }
] as const;

export type Editor = (typeof EDITORS)[number]['id'];

export const EDITOR_IDS: readonly string[] = EDITORS.map((e) => e.id);
