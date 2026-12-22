// Site navigation. The header's product menus, the mobile menu, the product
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
	/** Short line under the label in a product menu. */
	description?: string;
	/** Opens another site (connect.editmamei.com, the web chat) rather than a page on this one. */
	external?: boolean;
}

export type ProductId = 'desktop' | 'connect' | 'engine';

export interface ProductNav {
	id: ProductId;
	/** The menu button's label. */
	menu: string;
	/** The product's page, shown first in its menu with a description. */
	overview: NavLink;
	/** A few words for the phone menu's row. */
	tagline: string;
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
	tagline: 'The full set of tools, on your computer',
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
	tagline: 'In ChatGPT, Claude and other AI apps',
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
	tagline: 'The MCP server, for Claude Code and Cursor',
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

/** Top-level nav items after the product menus, in order. */
export const primaryNav: NavLink[] = [
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'Blog', href: '/blog' }
];

/** The home page's bar on a computer. Phones keep the full menu. */
export const homeNav: NavLink[] = [
	{ label: 'Desktop', href: '/desktop' },
	{ label: 'Connect', href: '/connect' },
	{ label: 'Engine', href: '/engine' },
	{ label: 'Pricing', href: '/pricing' }
];
