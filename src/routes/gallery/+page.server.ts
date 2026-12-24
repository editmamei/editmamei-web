import { error } from '@sveltejs/kit';
import { pageAnswer } from '#lib/gallery/blocked.js';
import { loadWall } from '#lib/server/connect.ts';
import { pickFeatured } from '#lib/gallery/feed.js';
import type { PageServerLoad } from './$types';

// Rendered on request (the Worker), so an approval shows within a minute, with no redeploy.
export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
	let entries;
	try {
		entries = await loadWall();
	} catch (e) {
		const { status, message } = pageAnswer(e);
		error(status, message);
	}
	// private: kept a minute by the viewer's browser only. A public page would be held by the zone's 4-hour browser cache rule,
	// and a share that is taken down must go within the minute (Connect's data is cached for the minute in connect.ts instead).
	setHeaders({ 'cache-control': 'private, max-age=60' });
	const pick = (e: (typeof entries)[number]) => ({
		id: e.id,
		title: e.title,
		// The maker's name on the wall, only when they gave one.
		by: e.named ? e.by : null,
		after: e.after,
		width: e.width,
		height: e.height
	});
	// A new order each time the page is made, so nothing moves once it is on screen.
	const wall = entries.map(pick);
	for (let i = wall.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[wall[i], wall[j]] = [wall[j], wall[i]];
	}
	return {
		featured: pickFeatured(entries).map(pick),
		wall
	};
};
