// Structured data (schema.org JSON-LD) for the products. Organization and
// WebSite ship on every page from app.html; each product's entity ships only
// on its own pages, so /connect never describes Desktop or the Engine and the
// reverse. The
// @ids let any page point at an entity without repeating it.

import { source } from '#lib/content/tools/tools.generated.json';
import { mediaUrl } from '#lib/media.ts';
import table from '#lib/pricing/prices.json';
import { CHAT_URL, CONNECT_URL, GITHUB_REPO_URL } from '#lib/links.ts';

export const ORIGIN = 'https://editmamei.com';
export const ORG_ID = `${ORIGIN}/#org`;
export const DESKTOP_ID = `${ORIGIN}/desktop#app`;
export const ENGINE_ID = `${ORIGIN}/engine#app`;
export const CONNECT_ID = `${ORIGIN}/connect#app`;
export const CHAT_ID = `${ORIGIN}/chat#app`;

type Json = Record<string, unknown>;

const offer = (name: string, price: number, url: string, extra: Json = {}): Json => ({
	'@type': 'Offer',
	name,
	price: String(price),
	priceCurrency: 'USD',
	url: `${ORIGIN}${url}`,
	availability: 'https://schema.org/InStock',
	...extra
});
const every = (price: number, duration: string): Json => ({
	priceSpecification: {
		'@type': 'UnitPriceSpecification',
		price: String(price),
		priceCurrency: 'USD',
		billingDuration: duration
	}
});

type PlanId = 'pro' | 'pro-plus' | 'pro-max';
const plan = (name: string, id: PlanId): Json[] => {
	const month = table.prices[`${id}-monthly`].usd;
	const year = table.prices[`${id}-annual`].usd;
	return [
		offer(`${name} monthly`, month, '/pricing', every(month, 'P1M')),
		offer(`${name} yearly`, year, '/pricing', every(year, 'P1Y'))
	];
};

/** Desktop and the Engine share one license, so both show the same plans. */
const PRO_LICENSE = [
	offer('Community', 0, '/pricing'),
	...plan('Pro', 'pro'),
	...plan('Pro Plus', 'pro-plus'),
	...plan('Pro Max', 'pro-max')
];

export const desktopApp: Json = {
	'@type': 'SoftwareApplication',
	'@id': DESKTOP_ID,
	name: 'Editmamei Desktop',
	alternateName: 'Editmamei',
	description:
		'A desktop app with its own chat, using the AI provider you choose, that edits photos in Adobe Photoshop, GIMP or PhotoCraft on your computer, in layers and masks you can keep editing. It designs with text and layers there too. With Pro it also makes finished layouts, video and sound, and on Windows and Mac you can edit the photos on that computer from your phone. It also sets up Claude Desktop, Claude Code, Cursor and the ChatGPT desktop app.',
	url: `${ORIGIN}/desktop`,
	image: `${ORIGIN}/icons/icon-512.png`,
	applicationCategory: 'DesignApplication',
	operatingSystem: 'Windows, macOS, Linux',
	softwareRequirements: 'For photos: Adobe Photoshop 2026 or later, GIMP 3.2, or PhotoCraft',
	isAccessibleForFree: true,
	downloadUrl: `${ORIGIN}/desktop/download`,
	publisher: { '@id': ORG_ID },
	offers: PRO_LICENSE
};

export const engineApp: Json = {
	'@type': 'SoftwareApplication',
	'@id': ENGINE_ID,
	name: 'Editmamei Engine',
	alternateName: 'Editmamei',
	description:
		'An MCP server that lets AI apps such as Claude Desktop, Claude Code and Cursor edit photos in Adobe Photoshop, GIMP or PhotoCraft on your computer, in layers and masks you can keep editing.',
	url: `${ORIGIN}/engine`,
	image: `${ORIGIN}/icons/icon-512.png`,
	applicationCategory: 'DesignApplication',
	operatingSystem: 'Windows 10/11, macOS 13+, Linux (with GIMP or PhotoCraft)',
	softwareRequirements:
		'Adobe Photoshop 2026 or later, GIMP 3.2 or PhotoCraft, and an AI app that supports MCP',
	softwareVersion: source.version,
	isAccessibleForFree: true,
	downloadUrl: 'https://www.npmjs.com/package/editmamei',
	codeRepository: GITHUB_REPO_URL,
	publisher: { '@id': ORG_ID },
	offers: PRO_LICENSE
};

export const connectApp: Json = {
	'@type': 'WebApplication',
	'@id': CONNECT_ID,
	name: 'Editmamei Connect',
	description:
		'A hosted MCP connector for AI apps such as Claude and ChatGPT: send a photo from your phone or computer, say what you want, and it is edited with real editing tools on Editmamei’s server, not redrawn.',
	url: `${ORIGIN}/connect`,
	image: `${ORIGIN}/icons/icon-512.png`,
	applicationCategory: 'DesignApplication',
	operatingSystem: 'Any, inside an AI app on the web, desktop or phone',
	isAccessibleForFree: true,
	installUrl: CONNECT_URL,
	publisher: { '@id': ORG_ID },
	offers: [
		offer('Free credits', 0, '/pricing'),
		offer('2,000 credits', 10, '/pricing'),
		offer('5,000 credits', 20, '/pricing'),
		...plan('Pro Plus', 'pro-plus'),
		...plan('Pro Max', 'pro-max')
	]
};

export const chatApp: Json = {
	'@type': 'WebApplication',
	'@id': CHAT_ID,
	name: 'Editmamei Chat',
	description:
		'A web page where you add a photo, say what you want and download the result. It edits the photo you send with real editing tools, and makes cards, posters and social posts.',
	url: `${ORIGIN}/chat`,
	image: `${ORIGIN}/icons/icon-512.png`,
	applicationCategory: 'DesignApplication',
	operatingSystem: 'Any, in a web browser',
	isAccessibleForFree: true,
	installUrl: CHAT_URL,
	publisher: { '@id': ORG_ID },
	offers: connectApp.offers
};

export const desktopHeroVideo: Json = {
	'@type': 'VideoObject',
	name: 'Editmamei Engine: an AI app replaces a sky in Photoshop',
	description:
		'A real session in Claude Desktop and Photoshop, sped up: the AI app replaces the sky over a waterfall, about 8 minutes of work.',
	thumbnailUrl: `${ORIGIN}/desktop/hero-poster.webp`,
	contentUrl: mediaUrl('desktop/desktop-hero-1280.mp4'),
	uploadDate: '2026-10-22',
	duration: 'PT12S',
	about: { '@id': ENGINE_ID }
};

export const connectFilmVideo: Json = {
	'@type': 'VideoObject',
	name: 'Editmamei Connect launch film',
	description:
		'A real Connect session: adding the connector, sending a photo from a phone, the edit steps, and the download link.',
	thumbnailUrl: `${ORIGIN}/connect/connect-launch-poster-2.webp`,
	contentUrl: mediaUrl('connect/connect-launch-1080.mp4'),
	uploadDate: '2026-10-11',
	duration: 'PT1M10S',
	about: { '@id': CONNECT_ID }
};

/** FAQPage from plain question/answer pairs (answers as plain text). */
export function faqPage(items: { q: string; a: string }[]): Json {
	return {
		'@type': 'FAQPage',
		mainEntity: items.map((f) => ({
			'@type': 'Question',
			name: f.q,
			acceptedAnswer: { '@type': 'Answer', text: f.a }
		}))
	};
}

/**
 * One <script type="application/ld+json"> tag for {@html}. '<' is escaped so
 * no text can close the tag early, and the closing tag is split so the
 * Svelte and ESLint parsers don't end the surrounding script block on it.
 */
export function ldScript(...nodes: Json[]): string {
	const body = nodes.length === 1 ? nodes[0] : { '@graph': nodes };
	const json = JSON.stringify({ '@context': 'https://schema.org', ...body }).replace(
		/</g,
		'\\u003c'
	);
	return `<script type="application/ld+json">${json}${'<'}/script>`;
}
