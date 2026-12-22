import { error } from '@sveltejs/kit';
import { allSummaries, posts } from '#lib/blog.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/** The posts to prerender. */
export const entries: EntryGenerator = () => posts.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = async ({ params }) => {
	const post = (await allSummaries()).find((p) => p.slug === params.slug);
	if (!post) error(404, `No such post: ${params.slug}`);
	return { post };
};
