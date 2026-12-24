<script lang="ts">
	import { page } from '$app/state';
	import StatusPage from '#lib/components/StatusPage.svelte';

	const title = $derived(
		page.status === 404
			? 'Page not found'
			: page.status === 451
				? 'Not available here'
				: 'Something went wrong'
	);
</script>

<svelte:head>
	<title>{title} · Editmamei</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if page.status === 404}
	<StatusPage {title}>
		<p>That page doesn’t exist. These are good places to start:</p>
		<p class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
			<a href="/">Home</a>
			<a href="/desktop">Editmamei Desktop</a>
			<a href="/connect">Editmamei Connect</a>
			<a href="/faq">FAQ</a>
		</p>
	</StatusPage>
{:else}
	<StatusPage {title}>
		<p>{page.error?.message ?? 'Try again in a minute.'}</p>
		<p class="mt-6"><a href="/">Home</a></p>
	</StatusPage>
{/if}
