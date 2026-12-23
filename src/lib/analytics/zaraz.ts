/**
 * Cloudflare Zaraz: counts what people do on the site.
 *
 * Every visitor: the name of the action and the page. Nothing is stored on the device. Zaraz's
 * Advanced Monitoring files these too, so the IP address is blanked and everyone shares one
 * placeholder id: no click can be tied to a person or to another click. The browser and the rough
 * location it takes from the connection, and a page can't blank them. /privacy says so.
 *
 * A visitor who accepted cookies: also page views, the site they came from, and a visitor and visit
 * id, so the actions of one visit can be read together.
 *
 * It posts to Zaraz's HTTP Events API and never loads the Zaraz script. The script sets its cookies
 * for every subdomain, Connect included, and out of the page's reach, so a yes could not be taken
 * back. The API hands the same ids back in its answer, and the page keeps them in this site's own
 * storage.
 */

import { hasConsent } from '#lib/stores/cookieConsent.ts';

/** `eventsApiPath` in the zone's Zaraz config. */
const EVENTS_PATH = '/z/c7f3a9';
/** The cookie Zaraz reads the ids from. Here it only travels inside the request and the answer. */
const IDS_COOKIE = 'cfz_zaraz-analytics';
const VISIT_KEY = 'editmamei-zaraz-visit';
/** /privacy says the ids last up to a year. */
const YEAR = 365 * 24 * 60 * 60 * 1000;
/** The ids of everyone who has not said yes. Without them Zaraz makes up a visitor for every click. */
const nobody = () =>
	JSON.stringify({
		_cfa_clientId: { v: '1', e: Date.now() + YEAR },
		_cfa_sId: { v: '1', e: Date.now() + YEAR }
	});
/** Our own addresses, and the checkout people come back from: neither is where a visit came from. */
const NOT_A_SOURCE = /(^|\.)(editmamei\.com|polar\.sh)$/;

type System = {
	page: { url: string; referrer?: string };
	device?: { ip: string; language: string };
	cookies?: Record<string, string>;
};

/** The page view being answered, if any: it brings the ids, so what comes next waits for it. */
let answering: Promise<void> | null = null;
let sourceSent = false;

// Previews and local dev have no Zaraz, and would otherwise add to the counts.
const live = () => window.location.hostname === 'editmamei.com';

// No query string: the page's address can carry session tokens.
const address = () => window.location.origin + window.location.pathname;

function post(name: string, system: System): Promise<Response> {
	return fetch(EVENTS_PATH, {
		method: 'POST',
		keepalive: true,
		credentials: 'omit',
		referrerPolicy: 'no-referrer',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ events: [{ client: { __zarazTrack: name }, system }] })
	});
}

function readVisit(): { ids: string; since: number } | null {
	try {
		const kept = JSON.parse(localStorage.getItem(VISIT_KEY) ?? 'null');
		if (typeof kept?.ids !== 'string' || typeof kept.since !== 'number') return null;
		if (Date.now() - kept.since < YEAR) return kept;
		localStorage.removeItem(VISIT_KEY);
	} catch {
		// Blocked or unreadable: this counts as a new visitor.
	}
	return null;
}

async function keepVisit(answer: Response): Promise<void> {
	const ids = (await answer.json())?.results?.[0]?.cookies?.[IDS_COOKIE]?.[0];
	// The yes may have been taken back while the answer was on its way.
	if (typeof ids !== 'string' || !ids || !hasConsent()) return;
	const since = readVisit()?.since ?? Date.now();
	localStorage.setItem(VISIT_KEY, JSON.stringify({ ids: decodeURIComponent(ids), since }));
}

/** An event of a visitor who said yes: it carries the ids of the visit, and keeps the ones it gets. */
function postVisit(name: string, page: System['page']): Promise<void> {
	const ids = readVisit()?.ids;
	return post(name, { page, cookies: ids ? { [IDS_COOKIE]: ids } : {} })
		.then(keepVisit)
		.catch(() => {});
}

/** The outside site this visit came from, without its path. Once per page load, and not on a reload. */
function source(): string | undefined {
	if (sourceSent) return undefined;
	sourceSent = true;
	try {
		const [load] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
		if (load && load.type !== 'navigate') return undefined;
		const from = new URL(document.referrer);
		return NOT_A_SOURCE.test(from.hostname) ? undefined : from.origin + '/';
	} catch {
		// No referrer: a typed address, a bookmark or an app.
		return undefined;
	}
}

/** Count an action, once, whatever the visitor answered. */
export function countAction(name: string): void {
	if (!live()) return;
	const page = { url: address() };
	const send = () => {
		// Asked again here: the answer can change while a page view is on its way.
		if (hasConsent()) void postVisit(name, page);
		else
			void post(name, {
				page,
				device: { ip: '', language: '' },
				cookies: { [IDS_COOKIE]: nobody() }
			}).catch(() => {});
	};
	if (answering) void answering.then(send);
	else send();
}

/** File a page view, only for a visitor who accepted cookies. */
export function viewPage(): void {
	if (typeof window === 'undefined' || !live() || !hasConsent()) return;
	const from = source();
	const page = from ? { url: address(), referrer: from } : { url: address() };
	const view = () => (hasConsent() ? postVisit('Pageview', page) : undefined);
	const answered = Promise.race([
		answering ? answering.then(view) : view(),
		// A slow answer must not hold back the clicks behind it.
		new Promise<void>((done) => setTimeout(done, 2000))
	]).then(() => {
		if (answering === answered) answering = null;
	});
	answering = answered;
}

/** The visitor took the yes back, or said no: forget the ids. */
export function forgetVisit(): void {
	try {
		localStorage.removeItem(VISIT_KEY);
	} catch {
		// Storage blocked: there was nothing to forget.
	}
}
