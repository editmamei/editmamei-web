import type { Handle } from '@sveltejs/kit/hooks';

/**
 * The security headers `_headers` gives every file the site serves, given here to what the Worker renders on
 * request, which `_headers` does not reach. Every page is prerendered, so that is only the 404 page.
 */
const SECURITY_HEADERS: Record<string, string> = {
	'strict-transport-security': 'max-age=31536000',
	'x-content-type-options': 'nosniff',
	'referrer-policy': 'strict-origin-when-cross-origin',
	'x-frame-options': 'DENY',
	'content-security-policy':
		"base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://editmamei-subscribe.editmamei.workers.dev",
	'permissions-policy': 'camera=(), microphone=(), geolocation=()'
};

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
		if (!response.headers.has(name)) response.headers.set(name, value);
	}
	// A browser that kept "not found" would go on showing it after the page exists.
	if (response.status >= 400) response.headers.set('cache-control', 'no-store');
	return response;
};
