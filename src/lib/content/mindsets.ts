// The built-in mindsets and their example edits, as Editmamei Desktop shows them.
//
// Each pair is the same one the app bundles (desktop/src-tauri/resources/teasers):
// the before is the original photo, resized; the after is a real edit by that
// mindset, approved by the owner and never retouched by hand. They are Unsplash
// photos edited in Photoshop, unless the entry names its own source or editor.
// An edit that was asked for more than the mindset does by itself says so in
// `asked`. Some mindsets crop (the Cinematographer to
// a wide frame, the Feed Creator to a portrait), so before and after can differ
// in shape: they are shown side by side, never stretched to match.
//
// One photo per mindset, always: a marketing surface never shows several
// mindsets on the same photo. The `line` is the mindset's own "what it looks at
// first", verbatim from the app. Images: static/landing/mindsets/<id>-{before,after}.webp,
// or <file>-... after a photo changed: browsers keep a picture for days, so a new one gets a new name.

export interface MindsetExample {
	id: string;
	name: string;
	/** The start of the image names, when it is not the id. */
	file?: string;
	/** What the photo shows, for its text description. */
	subject: string;
	/** What this mindset looks at first, verbatim from the app. */
	line: string;
	before: { w: number; h: number };
	after: { w: number; h: number };
	/** The editor it was made in. Default: Photoshop. */
	editor?: string;
	/** What the edit was asked for beyond the mindset itself, as a full sentence. */
	asked?: string;
	/** Credit for the original photo: an Unsplash photographer, or another source by its name. */
	credit: { by: string; url: string } | { source: string; url: string };
}

export const mindsetExamples: MindsetExample[] = [
	{
		id: 'family_photographer',
		name: 'The Family Photographer',
		subject: 'A family in a park',
		line: 'The subject, whatever it is (the people, the view, the shop front, the dog), and whether it is bright and clear enough to show off.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 640 },
		credit: { by: 'Francisco Rioseco', url: 'https://unsplash.com/photos/31HS1aQ1tMw' }
	},
	{
		id: 'darkroom_printer',
		name: 'The Darkroom Printer',
		subject: 'A mountain lake',
		line: 'Where the light falls, and the darkest and brightest things that must hold detail.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 640 },
		credit: { by: 'Adam Vradenburg', url: 'https://unsplash.com/photos/GA09PKfRIQY' }
	},
	{
		id: 'cinematographer',
		name: 'The Cinematographer',
		subject: 'A city street at dusk',
		line: 'Where the light comes from, and what the scene is waiting for.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 401 },
		credit: { by: 'Tom W', url: 'https://unsplash.com/photos/zwdkxQZu0Ko' }
	},
	{
		id: 'street_photographer',
		name: 'The Street Photographer',
		subject: 'People and their long shadows, from above',
		line: 'The shapes: lines, repetition, blocks of light and shadow; then the figure inside them.',
		before: { w: 960, h: 666 },
		after: { w: 960, h: 960 },
		credit: { by: 'Tom Barrett', url: 'https://unsplash.com/photos/hvvRg72aXCw' }
	},
	{
		id: 'explorer',
		name: 'The Explorer',
		subject: 'A diver with a camera beside a reef',
		line: 'What the conditions took: the red that water absorbs, the haze of altitude, the noise of the dark, the thin focus of a close-up.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 640 },
		credit: { by: 'NEOM', url: 'https://unsplash.com/photos/4AADxUsnufQ' }
	},
	{
		id: 'art_director',
		name: 'The Art Director',
		subject: 'A mug of tea on a wooden table',
		line: 'Where this runs and what it has to say.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 540 },
		credit: { by: 'Kelly Sikkema', url: 'https://unsplash.com/photos/gZe02U8pcf8' }
	},
	{
		id: 'action_photographer',
		name: 'The Action Photographer',
		subject: 'A rugby match in the mud',
		line: 'The peak: where the action is and the instant it is at its height (the ball, the face, the jump, the note).',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 640 },
		credit: { by: 'Quino Al', url: 'https://unsplash.com/photos/5L8b05djEfo' }
	},
	{
		id: 'documentarian',
		name: 'The Documentarian',
		subject: 'A craftsperson at a workbench',
		line: 'What happened here, and what in the frame proves it.',
		before: { w: 733, h: 1100 },
		after: { w: 733, h: 1100 },
		credit: { by: 'qyy qyyy', url: 'https://unsplash.com/photos/oW4mPEcgdEc' }
	},
	{
		id: 'feed_creator',
		name: 'The Feed Creator',
		subject: 'Someone in a fur coat in front of a mural',
		line: 'The hook: the one thing that makes a thumb stop.',
		before: { w: 960, h: 640 },
		after: { w: 880, h: 1100 },
		credit: { by: 'Marcus Bellamy', url: 'https://unsplash.com/photos/fh_6E2g5zTc' }
	},
	{
		id: 'romantic',
		name: 'The Romantic',
		file: 'romantic-couple',
		subject: 'A bride and groom under string lights',
		line: 'The connection: who looks at whom, the hands, the touch; then the light that wraps them.',
		before: { w: 960, h: 643 },
		after: { w: 960, h: 960 },
		editor: 'PhotoCraft',
		asked: 'We asked for a fairy-tale look, so it goes further than usual.',
		credit: { source: 'Signature Edits', url: 'https://www.signatureedits.com/free-raw-photos/' }
	},
	{
		id: 'hyperrealist',
		name: 'The Hyperrealist',
		subject: 'A canyon under a clear sky',
		line: 'Where the photo holds back: shadows with hidden detail, highlights with color left in them, textures waiting to come out, water or sky that could turn to glass.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 540 },
		credit: { by: 'Luke Peterson', url: 'https://unsplash.com/photos/DjZ2M-FQYd4' }
	},
	{
		id: 'retoucher',
		name: 'The Portraitist',
		subject: 'A close-up of a face',
		line: 'The face: the eyes, then the skin, then the light on it, and what is temporary against what is them.',
		before: { w: 960, h: 640 },
		after: { w: 960, h: 640 },
		credit: { by: 'Barbara Krysztofiak', url: 'https://unsplash.com/photos/SfkPaoE_i34' }
	}
];
