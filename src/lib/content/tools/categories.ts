// The families in docs/tools.md of the public repo, in the doc's order. A
// tool's `family` in tools.generated.json is the family's label, so a label
// here must match the doc's `## <Family>` heading exactly. The build fails if
// a generated tool names a family that is not listed.

export type CategoryId =
	| 'help'
	| 'photos'
	| 'editing'
	| 'design'
	| 'video-sound'
	| 'mindsets'
	| 'automation';

export interface Category {
	id: CategoryId;
	label: string;
	blurb: string;
}

export const CATEGORIES: Category[] = [
	{
		id: 'help',
		label: 'Help',
		blurb: 'See which editors are connected, learn how to call a tool, and report a problem.'
	},
	{
		id: 'photos',
		label: 'Photos',
		blurb: 'Open, view, size and save a photo, and check it with previews and measurements.'
	},
	{
		id: 'editing',
		label: 'Editing',
		blurb:
			'Change what is in the photo: selections, adjustments, effects, layers, retouching and raw.'
	},
	{
		id: 'design',
		label: 'Design',
		blurb: 'Text, shapes, paths, guides, fills and brush strokes.'
	},
	{
		id: 'video-sound',
		label: 'Video and sound',
		blurb: 'Make a video or a soundtrack.'
	},
	{
		id: 'mindsets',
		label: 'Mindsets and looks',
		blurb: 'Plan and review an edit the way a chosen kind of editor would.'
	},
	{
		id: 'automation',
		label: 'Automation',
		blurb:
			'Run several tool calls at once, play recorded Actions, process a folder, or run a script when no tool fits.'
	}
];
