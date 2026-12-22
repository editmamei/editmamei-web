// The Design Studio showcase: one real campaign made with Editmamei's Pro tools
// (the run is "desktop-launch-c", December 2026). Every number here comes from
// that run: the layer names of the Photoshop edit, the size and layer count of
// each built ad, and the notes the score script plays. Lungomare is a made-up
// brand; the photo is by Margo Evardson on Unsplash.

/** The edit's adjustment layers, bottom to top, as Photoshop names them. */
export const rideLayers = [
	{ name: 'Clear the haze', kind: 'Clarity & Dehaze' },
	{ name: 'Punch', kind: 'Curves' },
	{ name: 'Golden hour', kind: 'Photo Filter' },
	{ name: 'Bluer sea', kind: 'Vibrance' },
	{ name: 'Warm highlights', kind: 'Color Balance' }
];

export type StudioAd = {
	id: string;
	name: string;
	/** The built document's size in pixels. */
	size: [number, number];
	layers: number;
	/** The web copy's size, for width and height attributes. */
	img: [number, number];
};

export const ads: StudioAd[] = [
	{ id: 'billboard', name: 'Billboard', size: [2880, 960], layers: 6, img: [1440, 480] },
	{ id: 'shelter', name: 'Bus shelter', size: [2000, 3000], layers: 7, img: [640, 960] },
	{ id: 'story', name: 'Story', size: [1080, 1920], layers: 7, img: [540, 960] },
	{ id: 'feed', name: 'Feed post', size: [1080, 1080], layers: 6, img: [720, 720] }
];

/** The cinema spot: 1998x1080, 24 frames a second, 8 seconds. */
export const SPOT_SECONDS = 8;

/** A note or a held chord in the spot's score: start and length in seconds. */
export type Note = { at: number; len: number };

/**
 * The spot's score as lanes, read from its script: a pad and a sub under the
 * photo, a piano note on each line of text, a riser into the wipe and a hit
 * on it, an open chord under the closing card, a bell and an arpeggio.
 */
export const spotLanes: { name: string; notes: Note[] }[] = [
	{ name: 'Pad', notes: [{ at: 0.05, len: 4.4 }] },
	{ name: 'Sub bass', notes: [{ at: 0.1, len: 4.3 }] },
	{
		name: 'Piano',
		notes: [
			{ at: 1.0, len: 1.6 },
			{ at: 1.75, len: 1.6 },
			{ at: 2.5, len: 1.6 },
			{ at: 4.6, len: 2.4 }
		]
	},
	{
		name: 'Riser and hit',
		notes: [
			{ at: 3.4, len: 1.15 },
			{ at: 4.6, len: 0.3 }
		]
	},
	{ name: 'Card chord', notes: [{ at: 4.6, len: 3.0 }] },
	{
		name: 'Bell, arpeggio',
		notes: [
			{ at: 4.95, len: 0.2 },
			...Array.from({ length: 8 }, (_, i) => ({ at: 5.3 + i * 0.25, len: 0.18 }))
		]
	}
];

/** The note the AI wrote at the top of the spot's score script, word for word. */
export const spotScoreNote =
	'Warm swell under the photo, a piano note on each line, a riser into the yellow wipe at 4.55, then an open major chord and a bright arpeggio for the card.';
