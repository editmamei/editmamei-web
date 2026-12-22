import { allSummaries } from '#lib/blog.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: await allSummaries() });
