<script lang="ts">
	import { page } from '$app/state';
	import { track } from '#lib/analytics/clarity.ts';
	import SubscribeForm from '#lib/components/SubscribeForm.svelte';
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
	import { productNavs } from '#lib/content/surfaces.ts';
	import {
		CONNECT_PRIVACY_URL,
		CUSTOMER_PORTAL_URL,
		GITHUB_CHANGELOG_URL,
		GITHUB_ISSUES_URL,
		GITHUB_REPO_URL
	} from '#lib/links.ts';
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-brand/15 bg-paper">
	<div class="mx-auto max-w-[83rem] px-4 py-12 md:px-10 md:py-16">
		<div class="grid grid-cols-2 gap-8 md:grid-cols-5 lg:grid-cols-7">
			<!-- Brand + where to find us -->
			<div class="col-span-2 md:col-span-5 lg:col-span-2">
				<p class="text-copy font-bold text-brand">
					Editmamei <span class="font-medium text-brand/75">Design Studio</span>
				</p>
				<p class="mt-2 max-w-md text-fine leading-relaxed text-brand/85">
					One set of AI tools for photos, design, video and sound on your computer, with Editmamei
					Desktop. Photo editing on any device, with Editmamei Connect.
				</p>
				<ul class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-fine text-brand/85">
					<li>
						<a
							href="https://github.com/editmamei"
							data-tracked
							onclick={() => track('footer-outbound-github')}
							class="hover:text-brand hover:underline">GitHub</a
						>
					</li>
					<li>
						<a
							href="https://www.npmjs.com/package/editmamei"
							data-tracked
							onclick={() => track('footer-outbound-npm')}
							class="hover:text-brand hover:underline">npm</a
						>
					</li>
					<li>
						<a
							href="https://www.instagram.com/editmamei/"
							data-tracked
							onclick={() => track('footer-outbound-instagram')}
							rel="me noopener"
							class="inline-flex items-center gap-1.5 hover:text-brand hover:underline"
						>
							<svg
								viewBox="0 0 24 24"
								class="size-4"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<rect x="3" y="3" width="18" height="18" rx="5" />
								<circle cx="12" cy="12" r="4" />
								<circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
							</svg>
							Instagram
						</a>
					</li>
					<li>
						<a
							href="https://x.com/editmamei"
							data-tracked
							onclick={() => track('footer-outbound-x')}
							rel="me noopener"
							class="inline-flex items-center gap-1.5 hover:text-brand hover:underline"
						>
							<svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
								<path
									d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.2L5.6 21h-3l7.1-8.1L2.2 3h6.2l4.3 5.7L17.8 3Zm-1 16.2h1.7L7.3 4.7H5.5l11.3 14.5Z"
								/>
							</svg>
							X
						</a>
					</li>
					<li>
						<a
							href="https://www.youtube.com/@editmamei"
							data-tracked
							onclick={() => track('footer-outbound-youtube')}
							rel="me noopener"
							class="inline-flex items-center gap-1.5 hover:text-brand hover:underline"
						>
							<svg
								viewBox="0 0 24 24"
								class="size-4"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<rect x="2.5" y="5.5" width="19" height="13" rx="4" />
								<path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
							</svg>
							YouTube
						</a>
					</li>
				</ul>

				<!-- The blog has the same form in its page. -->
				{#if !page.url.pathname.startsWith('/blog')}
					<div class="mt-6 max-w-md">
						<SubscribeForm compact />
					</div>
				{/if}
			</div>

			<!-- One column per product, then shared reading and help. -->
			{#each productNavs as p (p.id)}
				<div>
					<p class="text-fine font-bold text-brand">{p.menu}</p>
					<ul class="mt-3 space-y-0.5 text-fine text-brand/85">
						<li>
							<a href={p.overview.href} class="inline-block py-1 hover:text-brand hover:underline"
								>Overview</a
							>
						</li>
						{#each p.links as link (link.href)}
							<li>
								<a href={link.href} class="inline-block py-1 hover:text-brand hover:underline"
									>{link.label}{#if link.external}&nbsp;<span aria-hidden="true">↗</span><span
											class="sr-only">(goes to another site)</span
										>{/if}</a
								>
							</li>
						{/each}
						{#if p.id === 'engine'}
							<li>
								<a
									href="/photoshop-mcp-server"
									class="inline-block py-1 hover:text-brand hover:underline">Photoshop MCP server</a
								>
							</li>
						{/if}
						{#if p.id === 'connect'}
							<li>
								<a
									href={CONNECT_PRIVACY_URL}
									class="inline-block py-1 hover:text-brand hover:underline"
									>Connect privacy&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
										>(opens connect.editmamei.com)</span
									></a
								>
							</li>
						{/if}
					</ul>
				</div>
			{/each}

			<!-- Resources: read and learn -->
			<div>
				<p class="text-fine font-bold text-brand">Resources</p>
				<ul class="mt-3 space-y-0.5 text-fine text-brand/85">
					<li>
						<a href="/pricing" class="inline-block py-1 hover:text-brand hover:underline">Pricing</a
						>
					</li>
					<li>
						<a href="/gallery" class="inline-block py-1 hover:text-brand hover:underline">Gallery</a
						>
					</li>
					<li>
						<a href="/blog" class="inline-block py-1 hover:text-brand hover:underline">Blog</a>
					</li>
					<li><a href="/faq" class="inline-block py-1 hover:text-brand hover:underline">FAQ</a></li>
					<li>
						<a
							href={GITHUB_CHANGELOG_URL}
							data-tracked
							onclick={() => track('footer-outbound-changelog')}
							class="inline-block py-1 hover:text-brand hover:underline"
							>Changelog&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens GitHub)</span
							></a
						>
					</li>
					<li>
						<a
							href={GITHUB_REPO_URL}
							data-tracked
							onclick={() => track('footer-outbound-source')}
							class="inline-block py-1 hover:text-brand hover:underline"
							>Source&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens GitHub)</span
							></a
						>
					</li>
				</ul>
			</div>

			<!-- Help: contact, bugs and the subscription (legal pages sit in the bottom bar) -->
			<div>
				<p class="text-fine font-bold text-brand">Help</p>
				<ul class="mt-3 space-y-0.5 text-fine text-brand/85">
					<li>
						<a href="/about" class="inline-block py-1 hover:text-brand hover:underline">About</a>
					</li>
					<li>
						<a href="/account" class="inline-block py-1 hover:text-brand hover:underline">Account</a
						>
					</li>
					<li>
						<a href="/contact" class="inline-block py-1 hover:text-brand hover:underline">Contact</a
						>
					</li>
					<li>
						<a
							href={GITHUB_ISSUES_URL}
							data-tracked
							onclick={() => track('footer-outbound-issues')}
							class="inline-block py-1 hover:text-brand hover:underline"
							>Report a bug&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens GitHub)</span
							></a
						>
					</li>
					<li>
						<a
							href={CUSTOMER_PORTAL_URL}
							data-tracked
							onclick={() => track('footer-outbound-portal')}
							rel="noopener"
							class="inline-block py-1 hover:text-brand hover:underline"
							>Manage Pro subscription&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens the Polar customer portal)</span
							></a
						>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col gap-3 border-t border-brand/15 pt-6 text-fine text-brand/75 sm:flex-row sm:items-center sm:justify-between"
		>
			<p class="flex items-center gap-2">
				<img src="/icons/favicon-32.png" alt="" width="20" height="20" class="size-5 rounded-md" />
				<span>© {year} Editmamei</span>
			</p>
			<p class="flex flex-wrap items-center gap-x-4 gap-y-1">
				<a href="/privacy" class="hover:text-brand hover:underline">Privacy</a>
				<button
					onclick={() => cookieConsent.reopen()}
					class="cursor-pointer hover:text-brand hover:underline"
				>
					Cookie preferences
				</button>
				<a href="/security" class="hover:text-brand hover:underline">Security</a>
				<a href="/license" class="hover:text-brand hover:underline">License</a>
			</p>
		</div>
	</div>
</footer>
