// What Pro adds, as one list. /pricing, /faq and /activate all render from this.

export interface ProFeature {
	title: string;
	detail: string;
}

export const PRO_FEATURES: ProFeature[] = [
	{
		title: 'Mindsets',
		detail:
			'Ask for something open, like "make it better," and the AI edits the way a kind of photographer would: how they would crop the photo, light it and color it. Twelve are built in, and you can make your own. It tells you which mindset it chose and what it plans to change before it starts.'
	},
	{
		title: 'A set of photos that reads as one',
		detail:
			'Edit 2 to 20 photos from a trip or an event together: the AI edits a hero photo with a mindset, then fits the rest of the set to it.'
	},
	{
		title: 'A whole folder in one pass',
		detail:
			'One recipe runs across a folder as a single Photoshop batch, and you can ask what it would touch before anything opens.'
	},
	{
		title: 'Precise placement and warp',
		detail:
			'Name a spot ("halfway between the two boats", "along the roofline") and Editmamei measures it before anything is placed. Warps bend a layer to follow a curve, reach a target, or bulge around a point.'
	},
	{
		title: 'Edits and text aimed at an object',
		detail:
			'Name an object, such as "the dog" or "the car", and Editmamei finds it, then removes it with Content-Aware Fill, or keeps it and blurs or darkens everything around it. It can also fit editable text to the object, flat or arced.'
	},
	{
		title: 'Named objects, faces and subjects',
		detail:
			'Select "the surfboard" from 80 object categories, a named feature of a face (eyes, lips, skin, teeth), or one subject among several. All of it runs on your computer.'
	},
	{
		title: 'Actions and scripting',
		detail: 'Play your recorded Photoshop Actions, or run a script when no specific tool fits.'
	}
];

export const PRO_FEATURES_SENTENCE =
	'Pro adds mindsets, photo sets edited as one, folder batch, precise placement and warp, edits and text aimed at a named object, selections of a named object, a face feature or one subject among several, and Photoshop Actions and scripting.';
