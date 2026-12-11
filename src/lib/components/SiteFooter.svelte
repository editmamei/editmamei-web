<script lang="ts">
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

<footer class="border-t border-neutral-200 bg-paper">
	<div class="mx-auto max-w-6xl px-4 py-12 md:py-16">
		<div class="grid grid-cols-2 gap-8 md:grid-cols-5 lg:grid-cols-7">
			<!-- Brand + where to find us -->
			<div class="col-span-2 md:col-span-5 lg:col-span-2">
				<p class="text-base font-semibold tracking-tight text-neutral-900">
					Editmamei <span class="font-medium text-neutral-500">Design Studio</span>
				</p>
				<p class="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
					Your AI, working in the real tools: Photoshop and GIMP on your computer with Editmamei
					Desktop, or from any device with Connect.
				</p>
				<ul class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-600">
					<li>
						<a
							href="https://github.com/editmamei"
							data-tracked
							onclick={() => track('footer-outbound-github')}
							class="hover:text-neutral-950">GitHub</a
						>
					</li>
					<li>
						<a
							href="https://www.npmjs.com/package/editmamei"
							data-tracked
							onclick={() => track('footer-outbound-npm')}
							class="hover:text-neutral-950">npm</a
						>
					</li>
					<li>
						<a
							href="https://www.instagram.com/editmamei/"
							data-tracked
							onclick={() => track('footer-outbound-instagram')}
							rel="me noopener"
							class="inline-flex items-center gap-1.5 hover:text-neutral-950"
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
							class="inline-flex items-center gap-1.5 hover:text-neutral-950"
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
							class="inline-flex items-center gap-1.5 hover:text-neutral-950"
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

				<div class="mt-6 max-w-md">
					<SubscribeForm compact />
				</div>
			</div>

			<!-- One column per product, then shared reading and the company. -->
			{#each productNavs as p (p.id)}
				<div>
					<p class="text-xs font-semibold tracking-wider text-neutral-500 uppercase">{p.menu}</p>
					<ul class="mt-3 space-y-2 text-sm text-neutral-700">
						<li><a href={p.overview.href} class="hover:text-neutral-950">Overview</a></li>
						{#each p.links as link (link.href)}
							<li>
								<a href={link.href} class="hover:text-neutral-950"
									>{link.label}{#if link.external}&nbsp;<span aria-hidden="true">↗</span><span
											class="sr-only">(opens connect.editmamei.com)</span
										>{/if}</a
								>
							</li>
						{/each}
						{#if p.id === 'connect'}
							<li>
								<a href={CONNECT_PRIVACY_URL} class="hover:text-neutral-950"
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
				<p class="text-xs font-semibold tracking-wider text-neutral-500 uppercase">Resources</p>
				<ul class="mt-3 space-y-2 text-sm text-neutral-700">
					<li><a href="/pricing" class="hover:text-neutral-950">Pricing</a></li>
					<li><a href="/gallery" class="hover:text-neutral-950">Gallery</a></li>
					<li><a href="/blog" class="hover:text-neutral-950">Blog</a></li>
					<li><a href="/faq" class="hover:text-neutral-950">FAQ</a></li>
					<li>
						<a
							href={GITHUB_CHANGELOG_URL}
							data-tracked
							onclick={() => track('footer-outbound-changelog')}
							class="hover:text-neutral-950"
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
							class="hover:text-neutral-950"
							>Source&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens GitHub)</span
							></a
						>
					</li>
					<li>
						<a
							href="https://launchator.com"
							target="_blank"
							data-tracked
							onclick={() => track('footer-outbound-launchator')}
							class="hover:text-neutral-950">Launchator</a
						>
					</li>
				</ul>
			</div>

			<!-- Company: help, accounts and the legal pages -->
			<div>
				<p class="text-xs font-semibold tracking-wider text-neutral-500 uppercase">Company</p>
				<ul class="mt-3 space-y-2 text-sm text-neutral-700">
					<li><a href="/about" class="hover:text-neutral-950">About</a></li>
					<li><a href="/contact" class="hover:text-neutral-950">Contact</a></li>
					<li>
						<a
							href={GITHUB_ISSUES_URL}
							data-tracked
							onclick={() => track('footer-outbound-issues')}
							class="hover:text-neutral-950"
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
							class="hover:text-neutral-950"
							>Manage Pro subscription&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"
								>(opens the Polar customer portal)</span
							></a
						>
					</li>
					<li><a href="/privacy" class="hover:text-neutral-950">Privacy</a></li>
					<li><a href="/security" class="hover:text-neutral-950">Security</a></li>
					<li><a href="/license" class="hover:text-neutral-950">License</a></li>
				</ul>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between"
		>
			<p class="flex items-center gap-2">
				<img src="/icons/favicon-32.png" alt="" width="20" height="20" class="size-5 rounded-md" />
				<span>© {year} Editmamei</span>
			</p>
			<p class="flex items-center gap-4">
				<a href="/privacy" class="hover:text-neutral-800">Privacy</a>
				<button
					onclick={() => cookieConsent.reopen()}
					class="cursor-pointer hover:text-neutral-800"
				>
					Cookie preferences
				</button>
				<a href="/security" class="hover:text-neutral-800">Security</a>
				<a href="/license" class="hover:text-neutral-800">License</a>
			</p>
		</div>
	</div>
</footer>
