import { error } from '@sveltejs/kit';
import { pageAnswer } from '#lib/gallery/blocked.js';
import { loadShare, loadWall } from '#lib/server/connect.ts';
import type { PageServerLoad } from './$types';

// A share's one public page. Rendered on request (the Worker) from Connect's data for it, so a share works the
// moment its maker confirms it (unlisted until approved), and an edited, hidden or deleted one changes at once.
export const prerender = false;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	let share, wall;
	try {
		share = await loadShare(params.id);
		wall = share ? await loadWall() : [];
	} catch (e) {
		const { status, message } = pageAnswer(e);
		error(status, message);
	}
	if (!share) error(404, 'There is no shared edit at this address.');
	// private: kept a minute by the viewer's browser only. A public page would be held by the zone's 4-hour browser cache rule,
	// and a share that is taken down must go within the minute (Connect's data is cached for the minute in connect.ts instead).
	setHeaders({ 'cache-control': 'private, max-age=60' });
	if (!share.listed) setHeaders({ 'x-robots-tag': 'noindex' });
	// Three from the wall to go on to (never this one).
	const more = wall
		.filter((e) => e.id !== share.id)
		.slice(0, 3)
		.map((e) => ({ id: e.id, title: e.title, after: e.after }));
	return { share, more };
};
