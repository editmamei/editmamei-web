import manifest from './content/media.generated.json';

// Videos are served from R2 at media.editmamei.com, not from static/: the
// site's host ignores byte-range requests, and Safari on iPhone needs them to
// play an MP4. scripts/upload-media.mjs uploads each file under media/ and
// writes the map; a path missing from it is a type error.
export type MediaPath = keyof typeof manifest;

export function mediaUrl(path: MediaPath): string {
	return manifest[path];
}

/**
 * For a film with the browser's own controls and `preload="none"`: a click on its picture starts it. Some browsers
 * ignore that click until something has loaded. It waits for the browser's own answer first, and leaves the bar of
 * controls alone.
 */
export function startOnPicture(e: MouseEvent & { currentTarget: HTMLVideoElement }): void {
	const film = e.currentTarget;
	if (e.offsetY > film.clientHeight - 72) return;
	setTimeout(() => {
		if (film.paused && film.readyState === 0) film.play().catch(() => {});
	}, 60);
}
