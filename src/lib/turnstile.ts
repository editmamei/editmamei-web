// Cloudflare Turnstile for the sign-up form: proof that a person, not a script,
// is signing up. The subscribe Worker checks the token with Cloudflare before it
// sends any mail.
//
// The script loads on first use (focus on the email field, or submit), not with
// the page: the form is in the footer of every page, and most visitors never
// touch it.

export interface TurnstileOptions {
	sitekey: string;
	action?: string;
	theme?: 'light' | 'dark' | 'auto';
	appearance?: 'always' | 'execute' | 'interaction-only';
	callback?: (token: string) => void;
	'expired-callback'?: () => void;
	'error-callback'?: () => void;
}

export interface TurnstileApi {
	render(container: HTMLElement, options: TurnstileOptions): string | undefined;
	reset(widgetId?: string): void;
	remove(widgetId?: string): void;
}

declare global {
	interface Window {
		turnstile?: TurnstileApi;
	}
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loading: Promise<TurnstileApi> | null = null;

/** One script for every form on the page. A failed load can be retried. */
export function loadTurnstile(): Promise<TurnstileApi> {
	if (window.turnstile) return Promise.resolve(window.turnstile);
	if (loading) return loading;
	loading = new Promise<TurnstileApi>((resolve, reject) => {
		const script = document.createElement('script');
		script.src = SCRIPT_URL;
		script.onload = () =>
			window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing'));
		script.onerror = () => {
			script.remove();
			reject(new Error('turnstile failed to load'));
		};
		document.head.appendChild(script);
	}).catch((error: unknown) => {
		loading = null;
		throw error;
	});
	return loading;
}
