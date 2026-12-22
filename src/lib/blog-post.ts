import type { Component } from 'svelte';

// The text of one post, each in a file of its own that only its page loads. Kept apart from blog.ts,
// which reads every post's title and date: a file that did both would send every post to every reader.
type Posts = Record<string, () => Promise<Component>>;

const published = import.meta.glob('/src/lib/content/posts/[!_]*.md', {
	import: 'default'
}) as Posts;

// Drafts: the dev server only. In a build this is false, and no draft is compiled.
const drafts: Posts = import.meta.env.DEV
	? (import.meta.glob('/src/lib/content/posts/drafts/[!_]*.md', { import: 'default' }) as Posts)
	: {};

/** A post's text, or null when there is no post by that name. */
export async function loadContent(slug: string): Promise<Component | null> {
	const load =
		published[`/src/lib/content/posts/${slug}.md`] ??
		drafts[`/src/lib/content/posts/drafts/${slug}.md`];
	return load ? load() : null;
}
