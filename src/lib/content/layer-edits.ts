// Three real Photoshop edits from the Desktop launch reels (December 2026),
// each started by one sentence. `layers` are bottom to top, named as Photoshop
// shows them; static/landing/layers/<key>-<n>.webp is the photo with the
// bottom n layers on (0 = as shot), exported from the PSD.

export type LayerEdit = {
	key: 'sea' | 'walk' | 'trees';
	word: string;
	prompt: string;
	reply: string;
	/** Web copy size of every state. */
	size: [number, number];
	layers: { name: string; kind: string }[];
	alt: string;
	credit: string;
};

export const layerEdits: LayerEdit[] = [
	{
		key: 'sea',
		word: 'Warmer',
		prompt: 'This felt warmer in person. Fix it?',
		reply: 'Adding six adjustment layers in Photoshop.',
		size: [720, 900],
		layers: [
			{ name: 'Lift the haze', kind: 'Clarity & Dehaze' },
			{ name: 'Brighter day', kind: 'Exposure' },
			{ name: 'Punch', kind: 'Curves' },
			{ name: 'Warm light', kind: 'Color Balance' },
			{ name: 'Color back', kind: 'Vibrance' },
			{ name: 'Golden hour', kind: 'Photo Filter' }
		],
		alt: 'A seafront of colored houses under a gray sky',
		credit: 'JOGphotos'
	},
	{
		key: 'walk',
		word: 'Street',
		prompt: 'Make it a gritty black and white street shot.',
		reply: 'Five layers, starting with Black & White.',
		size: [720, 1080],
		layers: [
			{ name: 'Black and white', kind: 'Black & White' },
			{ name: 'Hard contrast', kind: 'Curves' },
			{ name: 'Deep blacks', kind: 'Exposure' },
			{ name: 'Grit', kind: 'Clarity & Dehaze' },
			{ name: 'Film grain', kind: 'Grain' }
		],
		alt: 'People walking into low sun on a city street',
		credit: 'Felix MacLeod'
	},
	{
		key: 'trees',
		word: 'Autumn',
		prompt: 'Can you make it autumn?',
		reply: 'Turning the greens gold with Selective Color.',
		size: [720, 1080],
		layers: [
			{ name: 'Leaves to gold', kind: 'Selective Color' },
			{ name: 'Richer leaves', kind: 'Vibrance' },
			{ name: 'Autumn light', kind: 'Photo Filter' },
			{ name: 'Punch', kind: 'Curves' },
			{ name: 'Crisp air', kind: 'Clarity & Dehaze' }
		],
		alt: 'An avenue of plane trees',
		credit: 'Jakub Tomasik'
	}
];

/**
 * The "Summer, slowly" poster, built by the layout tool as a 5-layer Photoshop
 * document (1080x1350). Boxes are in document pixels. `kind` is what the build
 * reported: the title has two colors, so it was kept as pixels.
 */
export const posterLayers = [
	{ name: 'Background', kind: 'Paper', box: [0, 0, 1080, 1350] },
	{ name: 'Photo', kind: 'Smart object', box: [60, 60, 960, 960], src: 'poster-photo' },
	{ name: 'Title', kind: 'Pixels, two colors', box: [50, 1030, 590, 315], src: 'poster-title' },
	{ name: 'Subtitle', kind: 'Live type', box: [640, 1050, 390, 100], src: 'poster-subtitle' },
	{ name: 'Tag', kind: 'Live type', box: [880, 1250, 150, 50], src: 'poster-tag' }
] as const;
export const POSTER_SIZE = [1080, 1350] as const;
export const POSTER_PAPER = '#f4efe6';
