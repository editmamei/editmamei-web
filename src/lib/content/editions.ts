// The Free vs Pro comparison rows on /pricing (EditionsTable).
export interface EditionRow {
	/** Short label, kept to a few words so the row stays readable on a phone. */
	feature: string;
	/** Optional second line in smaller type. */
	detail?: string;
	community: boolean;
	pro: boolean;
}

export interface EditionGroup {
	title: string;
	rows: EditionRow[];
}

const both = (feature: string, detail?: string): EditionRow => ({
	feature,
	detail,
	community: true,
	pro: true
});

const proOnly = (feature: string, detail?: string): EditionRow => ({
	feature,
	detail,
	community: false,
	pro: true
});

export const editionGroups: EditionGroup[] = [
	{
		title: 'Pro adds',
		rows: [
			proOnly(
				'Mindsets',
				'Edits planned the way a kind of photographer or designer works, or your own way'
			),
			proOnly('A set of photos as one', 'Edit a hero photo, then fit up to 19 more to it'),
			proOnly(
				'Folder batch',
				'Crop, resize, rotate and export a whole folder in one pass, from another AI app'
			),
			proOnly('Warp', 'Warp styles, a mesh, or a layer warped into a selection'),
			proOnly(
				'Finished graphics, videos and sound',
				'Posters and posts laid out for you, short videos and soundtracks, from any AI app'
			),
			proOnly(
				'Mark up the photo',
				'Box an area or tap a spot to show your assistant what you mean'
			),
			proOnly('Scripting', 'Run a script when no tool fits, from another AI app'),
			proOnly(
				'Remote control',
				'Edit the photos on your computer from your phone. Needs Editmamei Desktop on Windows or a Mac, with Photoshop or PhotoCraft'
			)
		]
	},
	{
		title: 'Photoshop and PhotoCraft',
		rows: [
			both(
				'Documents',
				'Open PSD, JPEG, PNG, TIFF, DNG, HEIC and raw; save PSD; export JPEG, PNG and PDF from Photoshop, or JPEG, PNG, WebP and TIFF from PhotoCraft'
			),
			both('Layers and groups', 'Create, duplicate, group, merge, reorder, set properties'),
			both('Adjustment layers', 'Curves, Levels, Hue/Saturation, Brightness/Contrast'),
			both('Filters', 'Blur, sharpen, noise reduction, High Pass and more'),
			both('Selections', 'Magic Wand, rectangle, color and luminance range, feather, refine edge'),
			both('Select Subject and Select Sky', 'The editor’s own AI selections'),
			both('Sky replacement', 'From a preset or your own file. Photoshop only'),
			both('Masks', 'Layer, vector and clipping masks'),
			both('Channel tools', 'Saved selections, Apply Image, Calculations'),
			both('Content-aware retouch', 'Content-Aware Fill, Patch, Content-Aware Move'),
			both(
				'Remove a thing by name',
				'"The person on the right", found on your computer and filled'
			),
			both(
				'Generative Remove',
				'Photoshop’s own, on your Adobe account’s generative credits; asks you first'
			),
			both(
				'Relight',
				'Photoshop’s own, on your Adobe account’s generative credits, asks you first. In PhotoCraft, one light as an editable filter'
			),
			both(
				'Text and layer styles',
				'Font, color, alignment, text fitted to an object (Photoshop); drop shadow, stroke, glow'
			),
			both(
				'Transforms and straightening',
				'Move, scale, rotate, skew, pin onto a selection; rotate and flip the canvas; guides'
			),
			both('Shapes and pen paths', 'Shape layers, editable paths, path to selection'),
			both('Scene awareness', 'Finds faces and objects on your computer and selects named things'),
			both(
				'Your recorded Actions',
				'List the Actions you recorded and play one, from another AI app'
			),
			both(
				'Camera Raw, re-editable',
				'The Camera Raw Filter as a Smart Filter you can change later'
			),
			both(
				'Raw develop before opening',
				'Upright, perspective and lens correction, your saved presets, 16-bit. Photoshop only'
			),
			both(
				'A checklist for every edit',
				'What you asked for, point by point, checked in a review and at every save'
			),
			both('Visual checks', 'Previews, region comparison, per-channel histograms'),
			both('History', 'Undo, redo, inspect history states'),
			both(
				'Multi-step runs in one call, with rollback',
				'If a step fails, the earlier steps can be undone. From another AI app'
			)
		]
	},
	{
		title: 'GIMP',
		rows: [
			both('Adjustments and effects'),
			both(
				'Selections',
				'Shapes, color range and magic wand, or a subject, the sky or a thing by name'
			),
			both('Text'),
			both('Layer styles', 'Shadow, glow and outline, as editable filters'),
			both('Layers and composites'),
			both('Masks'),
			both('Crop, resize and rotate'),
			both('Checkpoints', 'Save and restore points in place of undo'),
			both('A checklist for every edit', 'The same as in Photoshop'),
			both('Previews and histograms'),
			both('.xcf save and export'),
			both('Raw files', 'Developed through darktable or RawTherapee, whichever you have'),
			both('Match a pasted layer', 'Pull its color and tone toward the photo around it'),
			proOnly('Mindsets', 'The same mindsets and photo sets as in Photoshop'),
			proOnly('Folder batch', 'The same folder batch as in Photoshop'),
			proOnly(
				'Graphics, videos and sound',
				'Posters as layered documents, short videos and soundtracks'
			)
		]
	}
];
