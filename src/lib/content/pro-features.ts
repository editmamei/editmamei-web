// What Pro adds, as one list. /pricing, /faq and /activate all render from this.

export interface ProFeature {
	title: string;
	detail: string;
}

export const PRO_FEATURES: ProFeature[] = [
	{
		title: 'Mindsets',
		detail:
			'Ask for something open, like "make it better," and the AI edits the way a kind of photographer would: how they would crop the photo, light it and color it. Twelve are built in for photos and four for designs, and you can make your own. It tells you which mindset it chose and what it plans to change before it starts.'
	},
	{
		title: 'A set of photos that reads as one',
		detail:
			'Edit 2 to 20 photos from a trip or an event together: the AI edits a hero photo with a mindset, then fits the rest of the set to it.'
	},
	{
		title: 'A whole folder in one pass',
		detail:
			'One recipe runs across a folder in Photoshop, GIMP or PhotoCraft, and you can ask what it would touch before anything opens.'
	},
	{
		title: 'Graphics, videos and sound',
		detail:
			'Posters, social graphics, short videos and soundtracks, made from any AI app connected to Editmamei. A graphic opens as a layered document, with live text in Photoshop and PhotoCraft where it can, and fonts and instruments download the first time they are needed.'
	},
	{
		title: 'Mark up the photo',
		detail:
			'In AI apps that show interactive panels, your assistant can open the photo for you to box an area or tap a spot, so "brighten this bit" means exactly the bit you mean.'
	},
	{
		title: 'Warp',
		detail:
			'Bend a layer with a warp style or a mesh, or select an area, like a tilted sign, and warp the layer to fill it, following its edges or in perspective.'
	},
	{
		title: 'Scripting',
		detail: 'Run a script in Photoshop or PhotoCraft when no specific tool fits.'
	}
];

export const PRO_FEATURES_SENTENCE =
	'Pro adds mindsets, photo sets edited as one, folder batch, graphics, videos and sound, marking up the photo, warp, and scripting. With Editmamei Desktop on Windows or a Mac, Pro also has Remote control, to edit the photos on that computer from your phone.';
