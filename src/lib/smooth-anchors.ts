// A click on a link to a place on the same page scrolls there. The browser still does the scrolling, so the address, the
// keyboard focus and scroll-margin work as they always do. Smooth scrolling is on for that one move only: with it always
// on, going to another page and Back would glide too.

const LONGEST_SCROLL_MS = 2000;

/** The id a click leads to on this page, or null when the browser should do what it does by default. */
export function samePageTarget(href: string, here: string): string | null {
	const to = new URL(href, here);
	const at = new URL(here);
	if (to.origin !== at.origin || to.pathname !== at.pathname || to.search !== at.search)
		return null;
	const id = decodeURIComponent(to.hash.slice(1));
	// "Skip to content" is for keyboards and screen readers: it goes straight there.
	return id && id !== 'main' ? id : null;
}

export function startSmoothAnchors(): () => void {
	const root = document.documentElement;
	let timer: ReturnType<typeof setTimeout> | undefined;

	const stop = () => {
		clearTimeout(timer);
		root.style.scrollBehavior = '';
	};

	// While the event goes down, before any handler of the page or the router can scroll.
	const onClick = (e: MouseEvent) => {
		stop();
		if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		const link =
			e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
		if (!link || (link.target && link.target !== '_self')) return;
		const id = samePageTarget(link.href, location.href);
		if (!id || !document.getElementById(id)) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		root.style.scrollBehavior = 'smooth';
		timer = setTimeout(stop, LONGEST_SCROLL_MS);
	};

	addEventListener('click', onClick, true);
	document.addEventListener('scrollend', stop);
	return () => {
		stop();
		removeEventListener('click', onClick, true);
		document.removeEventListener('scrollend', stop);
	};
}
