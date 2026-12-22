import { error } from '@sveltejs/kit';
import { CHAT_URL } from '#lib/links.ts';
import type { PageLoad } from './$types';

// Only a build that has the web chat's address has this page; in any other it is not found.
export const prerender = CHAT_URL !== undefined;

export const load: PageLoad = () => {
	if (!CHAT_URL) error(404, 'Not found');
};
