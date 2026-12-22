// Site navigation. The header's menu, the product
// pages' link cards and the footer render from these arrays, so adding a page to the menus is a data change
// here, not a layout change.
//
// The site is Editmamei Design Studio, with three products, each a section of
// its own:
// - Desktop (/desktop): the app. Most people start here. It brings the engine
//   with it, sets up your AI apps, and has its own chat.
// - Connect (/connect): hosted, nothing to install. Sign-up, setup, tool list
//   and account live on connect.editmamei.com.
// - Engine (/engine): the MCP server on its own (npm `editmamei`, the .mcpb,
//   the Claude plugin), for AI apps you already use and for developers.

import { CHAT_URL, CONNECT_TOOLS_URL, CONNECT_URL } from '#lib/links.ts';

export interface NavLink {
	label: string;
	href: string;
	/** Short line under the label on a product page's cards. */
	description?: string;
	/** Opens another site (connect.editmamei.com, the web chat) rather than a page on this one. */
	external?: boolean;
}

export type ProductId = 'desktop' | 'connect' | 'engine';

export interface ProductNav {
	id: ProductId;
	/** The short name, over its column in the footer. */
	menu: string;
	/** The product's page, shown first in its column. */
	overview: NavLink;
	links: NavLink[];
}

export const desktopNav: ProductNav = {
	id: 'desktop',
	menu: 'Desktop',
	overview: {
		label: 'Editmamei Desktop',
		href: '/desktop',
		description: 'The app. The full set of tools, on your computer.'
	},
	links: [
		{
			label: 'Install',
			href: '/desktop/download',
			description: 'On Windows, Mac or Linux.'
		},
		{ label: 'Pricing', href: '/desktop/pricing', description: 'What is free and what Pro adds.' },
		{
			label: 'Activate Pro',
			href: '/desktop/activate',
			description: 'Turn Pro on with your license key.'
		}
	]
};

export const connectNav: ProductNav = {
	id: 'connect',
	menu: 'Connect',
	overview: {
		label: 'Editmamei Connect',
		href: '/connect',
		description: 'In ChatGPT, Claude and other AI apps, on any device.'
	},
	links: [
		{
			label: 'Open Connect',
			href: CONNECT_URL,
			external: true,
			description: 'Your account, credits and settings.'
		},
		{
			label: 'Pricing',
			href: '/connect/pricing',
			description: 'Free credits to start, then packs as you go.'
		},
		{
			label: 'All Connect tools',
			href: CONNECT_TOOLS_URL,
			external: true,
			description: 'Every tool Connect has.'
		},
		// Last, so Open Connect stays the page's main action. Only in a build that has the web chat's address (preview builds, while it is not open).
		...(CHAT_URL
			? [
					{
						label: 'Editmamei Chat',
						href: CHAT_URL,
						external: true,
						description: 'Edit in your browser, with nothing to set up.'
					}
				]
			: [])
	]
};

export const engineNav: ProductNav = {
	id: 'engine',
	menu: 'Engine',
	overview: {
		label: 'Editmamei Engine',
		href: '/engine',
		description: 'The MCP server, for Claude Code, Cursor and others.'
	},
	links: [
		{
			label: 'Install',
			href: '/engine#install',
			description: 'Add it to Claude, Cursor or another AI app.'
		},
		{ label: 'Tools', href: '/engine/tools', description: 'Every tool, by family.' },
		{ label: 'Docs', href: '/engine/docs', description: 'Setup, reference and troubleshooting.' }
	]
};

export const productNavs: ProductNav[] = [desktopNav, connectNav, engineNav];

export interface MenuProduct {
	id: ProductId | 'chat';
	name: string;
	/** Where you use it, in a few words that fit one line on a phone. */
	line: string;
	href: string;
}

const inMenu = {
	desktop: { id: 'desktop', name: 'Desktop', line: 'The app for your computer', href: '/desktop' },
	connect: {
		id: 'connect',
		name: 'Connect',
		line: 'In ChatGPT, Claude and others',
		href: '/connect'
	},
	engine: { id: 'engine', name: 'Engine', line: 'Only the MCP server', href: '/engine' }
} satisfies Record<ProductId, MenuProduct>;

/** The web chat, only in a build that has its address. */
const chat: MenuProduct[] = CHAT_URL
	? [{ id: 'chat', name: 'Chat', line: 'On the web, nothing to install', href: CHAT_URL }]
	: [];

/** The header's products. A phone starts with what works there. */
export const menuProducts: MenuProduct[] = [inMenu.desktop, inMenu.connect, ...chat, inMenu.engine];
export const phoneMenuProducts: MenuProduct[] = [
	...chat,
	inMenu.connect,
	inMenu.desktop,
	inMenu.engine
];

/** The rest of the header, the same on every page and every size. Everything else is in the footer. */
export const mainNav: NavLink[] = [
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'FAQ', href: '/faq' },
	{ label: 'Account', href: '/account' }
];
