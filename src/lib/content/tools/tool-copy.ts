// Written copy for the /engine/tools directory: one entry per tool in
// tools.generated.json, keyed by tool name. The build fails if a generated
// tool has no entry here, or if an entry has no generated tool
// (src/lib/content/tools/index.ts). Within a family, rows appear in the
// order they are listed here. Say nothing that the public repo's
// docs/tools.md does not say.
//
// task      What the reader wants to do, in plain English. Shown first.
// summary   One sentence, about 120 characters at most.
// keywords  Extra search terms that are not already in the task or summary.
// media     Optional short demo clip (see ToolMedia).

export interface ToolMediaClip {
	/** Root-relative URL of a short, muted, looping MP4 or WebM. */
	src: string;
	/** Root-relative URL of the still shown before playback and under reduced motion. */
	poster: string;
	/** What the clip shows, for screen readers. */
	alt: string;
}

export interface ToolMedia extends ToolMediaClip {
	/** Extra clips for individual modes of the same tool. */
	modes?: (ToolMediaClip & { mode: string })[];
}

export interface ToolCopy {
	task: string;
	summary: string;
	keywords?: string[];
	media?: ToolMedia;
}

export const TOOL_COPY: Record<string, ToolCopy> = {
	// Help
	status: {
		task: 'See what is connected and which tools exist',
		summary:
			'Lists the connected editors and their versions, the open documents and every tool. Call it first.',
		keywords: ['connected', 'catalog', 'version', 'first call']
	},
	tool_guide: {
		task: 'Learn how to call a tool',
		summary: 'Shows a tool’s fields, an example call and a sample result.',
		keywords: ['help', 'fields', 'ops', 'example']
	},
	report_problem: {
		task: 'Write a bug report bundle',
		summary:
			'Writes an anonymized diagnostic bundle to your Downloads folder to attach to a bug report.',
		keywords: ['diagnostics', 'bug', 'support']
	},

	// Photos
	open_photo: {
		task: 'Open a photo',
		summary:
			'Opens an image file and returns its document id. Photoshop opens a camera raw file as a 16-bit raw smart object.',
		keywords: ['load', 'import', 'raw', 'camera raw']
	},
	close_photo: {
		task: 'Close a document',
		summary:
			'Closes a document. Photoshop can first save over the file it came from, only if this session wrote that file.',
		keywords: ['save']
	},
	new_canvas: {
		task: 'Create a new document',
		summary: 'Makes a new, empty document.',
		keywords: ['new', 'blank']
	},
	inspect: {
		task: 'Read documents, layers, history and the selection',
		summary: 'Reads documents, layers, one layer, history, the selection and installed fonts.',
		keywords: ['fonts', 'metadata', 'smart object']
	},
	preview: {
		task: 'Preview the photo',
		summary:
			'Returns a JPEG of the whole document or one region, so the AI can check its work by eye.',
		keywords: ['jpeg', 'region', 'view']
	},
	export_photo: {
		task: 'Save or export a file',
		summary:
			'Writes a JPEG, PNG or PSD from every editor. PDF, WebP, TIFF and XCF depend on the editor.',
		keywords: ['jpg', 'png', 'psd', 'xcf', 'tiff', 'webp', 'pdf', 'save as', 'output']
	},
	history: {
		task: 'Undo, redo and restore points',
		summary:
			'Undo and redo in Photoshop and PhotoCraft. In every editor, restore points you can save, return to and delete.',
		keywords: ['undo', 'redo', 'checkpoint', 'revert', 'snapshot']
	},
	crop: {
		task: 'Crop the image',
		summary: 'Crops to a rectangle, or to an aspect ratio.',
		keywords: ['trim', 'aspect ratio']
	},
	resize: {
		task: 'Resize the image',
		summary: 'Resamples the whole document to a new pixel size.',
		keywords: ['scale', 'dimensions', 'resample']
	},
	canvas_size: {
		task: 'Change the canvas size',
		summary: 'Adds space around the image or trims it, without scaling.',
		keywords: ['extend', 'padding', 'trim']
	},
	transform_image: {
		task: 'Rotate or flip the image',
		summary: 'Rotates the whole document by any angle, to straighten a horizon, or flips it.',
		keywords: ['straighten', 'mirror', 'turn']
	},
	convert_mode: {
		task: 'Convert the color mode or bit depth',
		summary: 'Changes color mode, bit depth, or both.'
	},
	get_histogram: {
		task: 'Read the tone histogram',
		summary:
			'Per-channel tone numbers: mean, spread, median, percentiles, clipping and the 256-value histogram.',
		keywords: ['clipping', 'percentiles', 'tone']
	},
	compare: {
		task: 'Measure parts of the image against each other',
		summary:
			'Compares regions of the image. Before and after in GIMP and PhotoCraft; a layer to a region in Photoshop and PhotoCraft.',
		keywords: ['before and after', 'regions', 'difference']
	},
	list_folder: {
		task: 'Find a photo or file in a folder',
		summary:
			'Looks through a folder and the folders inside it by name, date, type or keyword, and says what each photo is.',
		keywords: ['browse', 'directory', 'files', 'search', 'contact sheet']
	},
	mark_up: {
		task: 'Mark up the photo',
		summary:
			'Opens the photo so you can box an area or tap a spot, in AI apps that show interactive panels.'
	},

	// Editing
	select: {
		task: 'Select part of the photo',
		summary:
			'Confines later edits to a shape, a color range or a layer’s pixels. Photoshop and PhotoCraft add subject, sky and more.',
		keywords: [
			'Select Subject',
			'Select Sky',
			'Color Range',
			'Magic Wand',
			'luminance range',
			'skin tones',
			'focus area',
			'out of gamut',
			'object by name',
			'person',
			'dog',
			'background',
			'remove background',
			'cut out'
		]
	},
	modify_selection: {
		task: 'Feather, expand or contract a selection',
		summary:
			'Feather, expand, contract, border and smooth a selection. Photoshop and PhotoCraft add grow, similar and refine edge.',
		keywords: ['grow', 'similar', 'refine edge', 'harden', 'transform selection']
	},
	saved_selection: {
		task: 'Save and reuse a selection',
		summary: 'Saves the selection under a name and loads, duplicates, lists or deletes it later.',
		keywords: ['named selection']
	},
	selection_preview: {
		task: 'Preview a selection',
		summary: 'Shows the selection as an image, to check it before editing through it.'
	},
	add_adjustment: {
		task: 'Add a tone or color adjustment',
		summary:
			'One editable adjustment such as curves or levels. An adjustment layer in Photoshop and PhotoCraft, a live filter in GIMP.',
		keywords: [
			'Curves',
			'Levels',
			'Exposure',
			'Brightness Contrast',
			'Color Balance',
			'Vibrance',
			'color temperature',
			'Black and White',
			'Photo Filter',
			'Invert',
			'Channel Mixer',
			'adjustment layer',
			'posterize',
			'threshold',
			'Gradient Map',
			'Selective Color',
			'Color Lookup'
		]
	},
	add_effect: {
		task: 'Add a blur, sharpen or other effect',
		summary:
			'Blur, sharpen, noise, vignette, shadows and highlights. Photoshop and PhotoCraft add many more, kept as Smart Filters.',
		keywords: [
			'blur',
			'sharpen',
			'Shadows Highlights',
			'High Pass',
			'pixelate',
			'stylize',
			'render',
			'distort',
			'Smart Filter'
		]
	},
	manage_filters: {
		task: 'List, hide or remove a layer’s effects',
		summary:
			'Lists, shows, hides and removes a layer’s editable effects. Setting the blend works in Photoshop and PhotoCraft.',
		keywords: ['Smart Filters', 'blend']
	},
	bake: {
		task: 'Turn live effects into pixels',
		summary: 'Turns a layer’s live effects into plain pixels.'
	},
	layer: {
		task: 'Create and manage layers',
		summary:
			'Creates, deletes, renames, reorders, merges and groups layers; sets opacity, blend mode, visibility and locking.',
		keywords: [
			'duplicate',
			'flatten',
			'opacity',
			'blend mode',
			'stamp visible',
			'ungroup',
			'rasterize'
		]
	},
	layer_mask: {
		task: 'Add or edit a layer mask',
		summary: 'Creates, inverts, applies and deletes a layer mask, or builds a gradient mask.',
		keywords: ['gradient mask', 'background', 'cut out']
	},
	layer_style: {
		task: 'Add a shadow, glow or stroke',
		summary:
			'Adds, changes and removes shadows, glows, strokes and color overlays. In GIMP, shadow, glow and outline are editable filters.',
		keywords: [
			'drop shadow',
			'inner shadow',
			'outer glow',
			'inner glow',
			'outline',
			'color overlay'
		]
	},
	smart_object: {
		task: 'Wrap a layer in a smart object',
		summary: 'Wraps a layer in a smart object so filters stay editable.',
		keywords: ['convert to smart object']
	},
	transform_layer: {
		task: 'Move, scale or rotate a layer',
		summary:
			'Moves, scales, fits, rotates, flips or skews one layer. Photoshop and PhotoCraft can distort it onto a selection.',
		keywords: ['free transform', 'skew', 'distort', 'fit', 'flip']
	},
	place_image: {
		task: 'Add an image as a layer',
		summary: 'Adds an image file as a new layer.',
		keywords: ['insert', 'import']
	},
	apply_image: {
		task: 'Blend channels with Apply Image or Calculations',
		summary:
			'Photoshop’s Apply Image and Calculations: luminosity blends and masks built from channel math.',
		keywords: ['Apply Image', 'Calculations', 'channels', 'luminosity mask']
	},
	retouch: {
		task: 'Remove or repair part of the photo',
		summary:
			'Repairs from the photo’s own pixels: fill, patch, move, heal and clone, plus generative remove. Removes a thing by name.',
		keywords: [
			'Content-Aware Fill',
			'Patch',
			'Content-Aware Move',
			'generative remove',
			'remove object',
			'healing brush',
			'clone stamp',
			'spot healing'
		]
	},
	find_objects: {
		task: 'Find faces and objects',
		summary:
			'Finds faces and everyday objects and returns each one’s box, computed on your computer.',
		keywords: ['detect', 'face detection', 'bounding box']
	},
	read_scene: {
		task: 'Measure the scene',
		summary:
			'Measures object and face boxes, the horizon, and shadow, midtone and highlight zones, computed on your computer.',
		keywords: ['horizon', 'shadows', 'midtones', 'highlights']
	},
	develop: {
		task: 'Develop a raw photo with Camera Raw',
		summary:
			'Camera Raw as one editable call, a raw file’s own settings, and opening a raw file developed into a new document.',
		keywords: ['Camera Raw', 'raw', 'settings']
	},
	relight: {
		task: 'Add lights to the photo',
		summary:
			'Adds light. Photoshop’s Relight asks first and spends Adobe credits; PhotoCraft adds one light as an editable filter.',
		keywords: ['Relight', 'lighting']
	},
	replace_sky: {
		task: 'Replace the sky',
		summary: 'Replaces the sky with a built-in sky or your own image, in an editable group.',
		keywords: ['sky replacement']
	},
	match_layer: {
		task: 'Match a pasted layer to its surroundings',
		summary:
			'Pulls a pasted layer’s color and tone toward the pixels around it, with editable curves.',
		keywords: ['color match', 'blend in']
	},
	warp_layer: {
		task: 'Warp a layer',
		summary: 'Warps a layer with a preset style, a custom mesh, or the outline of a selection.',
		keywords: ['warp', 'mesh']
	},

	// Design
	text: {
		task: 'Add or edit text',
		summary:
			'Creates or changes a live text layer: words, font, size, color and alignment. Photoshop can set text over a named object.',
		keywords: ['type', 'font', 'caption', 'watermark']
	},
	fill: {
		task: 'Fill with a color or gradient',
		summary: 'Paints a color, or adds an editable color or gradient fill layer.',
		keywords: ['solid color', 'gradient', 'fill layer']
	},
	shape: {
		task: 'Draw a shape',
		summary: 'Draws a vector rectangle, ellipse or line.',
		keywords: ['rectangle', 'ellipse', 'line', 'vector']
	},
	paint: {
		task: 'Paint a brush stroke',
		summary:
			'Paints one stroke along points: brush, pencil, eraser, dodge, burn, sponge, blur, sharpen or smudge.',
		keywords: ['brush', 'dodge and burn', 'eraser', 'smudge']
	},
	path: {
		task: 'Work with paths',
		summary:
			'Makes paths from points or a selection, turns them back into selections, strokes and fills them.',
		keywords: ['stroke', 'fill', 'vector path']
	},
	guides: {
		task: 'Add or clear guides',
		summary: 'Adds or clears guides for a person who opens the file later.'
	},
	make_graphic: {
		task: 'Make a graphic',
		summary:
			'Makes a poster, title card, social post or ad from your description, in layers in Photoshop, GIMP or PhotoCraft.'
	},

	// Video and sound
	make_video: {
		task: 'Make a video',
		summary:
			'Makes an ad, reel or title sequence, rendered frame by frame on your computer to MP4 or GIF. Works without an editor.'
	},
	make_sound: {
		task: 'Make a soundtrack',
		summary:
			'Makes music, jingles and effects, to use alone or under a video. Works without an editor.',
		keywords: ['audio', 'music', 'score', 'jingle', 'title card', 'social post', 'ad', 'layout']
	},

	// Mindsets and looks
	plan_edit: {
		task: 'Plan and review an edit with a mindset',
		summary:
			'Finds the mindset that fits the photo or your words, plans the edit with it, and reviews the result.',
		keywords: ['mindset', 'plan', 'review']
	},
	my_mindset: {
		task: 'Build your own mindsets',
		summary: 'Builds, saves, lists, shows and deletes your own mindsets, kept as .mindset files.',
		keywords: ['custom', 'mindset']
	},
	edit_set: {
		task: 'Edit a set of photos together',
		summary: 'Edits 2 to 20 photos as one set: a hero photo first, then the rest fitted to match.',
		keywords: ['photo set', 'hero photo', 'match']
	},

	// Automation
	run_steps: {
		task: 'Run several steps at once',
		summary: 'Runs up to 25 tool calls in order, in one round trip.',
		keywords: ['sequence', 'multiple']
	},
	actions: {
		task: 'Play a recorded Action',
		summary:
			'Lists your recorded Actions and plays one by name. Can be turned off in the settings.',
		keywords: ['Photoshop Actions', 'play action']
	},
	batch: {
		task: 'Run one recipe over a folder',
		summary:
			'Runs one recipe (crop, resize, rotate, export) over a whole folder. Preview reports what would happen first.',
		keywords: ['folder', 'bulk', 'many photos']
	},
	execute_script: {
		task: 'Run a script',
		summary:
			'The escape hatch: runs a script in Photoshop, or PhotoCraft’s own commands, when no tool fits.',
		keywords: ['ExtendScript', 'script']
	}
};
