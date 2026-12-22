import { error } from '@sveltejs/kit';
import { loadContent } from '#lib/blog-post.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, data }) => {
	const content = await loadContent(params.slug);
	if (!content) error(404, `No such post: ${params.slug}`);
	return { ...data, content };
};
