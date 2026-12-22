/**
 * The gallery's pictures at the size they are shown. Connect serves each one at full size (often over 400 KB);
 * Cloudflare makes and keeps the smaller copies for this zone (its Transformations setting, on since 2026-12-22:
 * free for 5,000 different copies a month, and past that it answers with an error, never a bill). The address is
 * absolute because a preview copy of the site has no such service of its own.
 */
const SERVICE = 'https://editmamei.com/cdn-cgi/image';

export const small = (picture: string, width: number): string =>
	`${SERVICE}/width=${width},quality=78,format=auto,fit=scale-down/${picture}`;

export const srcset = (picture: string, widths: number[]): string =>
	widths.map((w) => `${small(picture, w)} ${w}w`).join(', ');

/** Shows the original when the smaller copy can't be had, also when that failed before the page came to life. */
export function original(node: HTMLImageElement, picture: string) {
	const swap = () => {
		node.removeEventListener('error', swap);
		node.removeAttribute('srcset');
		node.src = picture;
	};
	if (node.complete && node.naturalWidth === 0 && node.currentSrc) swap();
	else node.addEventListener('error', swap);
	return { destroy: () => node.removeEventListener('error', swap) };
}
