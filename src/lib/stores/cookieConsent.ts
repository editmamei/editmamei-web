import { writable } from 'svelte/store';

const STORAGE_KEY = 'editmamei-cookie-consent';
/**
 * What a yes is stored as. It names what was agreed to: when the banner's yes comes to cover something
 * new, change it here and in src/app.html, and everyone who said yes before is asked again. "granted" was
 * a yes to Microsoft Clarity alone; this one covers the visits counted in Cloudflare Zaraz too.
 */
const GRANTED = 'granted-2';
type ConsentValue = 'granted' | 'denied' | null;

function stored(): ConsentValue {
	const answer = localStorage.getItem(STORAGE_KEY);
	return answer === GRANTED ? 'granted' : answer === 'denied' ? 'denied' : null;
}

/** Whether the visitor said yes, read from storage each time, so an answer given in another tab counts. */
export function hasConsent(): boolean {
	try {
		return stored() === 'granted';
	} catch {
		// Storage blocked: there is no answer to read.
		return false;
	}
}

function createConsentStore() {
	const { subscribe, set } = writable<ConsentValue>(null);

	return {
		subscribe,
		init() {
			if (typeof localStorage === 'undefined') return;
			set(stored());
		},
		grant() {
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem(STORAGE_KEY, GRANTED);
			}
			set('granted');
		},
		deny() {
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem(STORAGE_KEY, 'denied');
			}
			set('denied');
		},
		reopen() {
			set(null);
		}
	};
}

export const cookieConsent = createConsentStore();
