<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SubscribeForm from '#lib/components/SubscribeForm.svelte';
	import { formatDate } from '#lib/blog-format.ts';

	let { data } = $props();
</script>

<Seo
	path="/blog"
	title="Editmamei blog: release notes and write-ups"
	description="Release notes and write-ups from Editmamei: the Desktop app and Engine for Photoshop, GIMP and PhotoCraft, and Connect, the photo-editing connector for AI apps."
/>

<PageHero
	narrow
	title="Release notes and write-ups."
	lede="What changed in each release, and longer pieces on how Editmamei works and what an edit costs."
/>

<div class="mx-auto max-w-[52rem] px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	{#if data.posts.length === 0}
		<p class="text-brand/85">No posts yet.</p>
	{:else}
		<ul class="space-y-10">
			{#each data.posts as post (post.slug)}
				<li>
					<article>
						<p class="text-fine text-brand/75">
							<time datetime={post.date}>{formatDate(post.date)}</time>
							{#if post.draft}
								<span
									class="ml-2 rounded bg-neutral-100 px-1.5 py-0.5 text-fine font-medium text-brand/85"
									>Draft</span
								>
							{/if}
						</p>
						<h2 class="mt-1 text-card font-semibold text-balance text-brand">
							<a href={`/blog/${post.slug}`} class="hover:underline">{post.title}</a>
						</h2>
						<p class="mt-2 text-brand/85">{post.description}</p>
					</article>
				</li>
			{/each}
		</ul>
	{/if}

	<div class="mt-14">
		<SubscribeForm />
	</div>
</div>
