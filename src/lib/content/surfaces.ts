// Site navigation. The header's product menus, the mobile menu and the footer
// render from these arrays, so adding a page to the menus is a data change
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

import { CONNECT_TOOLS_URL, CONNECT_URL } from '#lib/links.ts';

export interface NavLink {
	label: string;
	href: string;
	/** Short line under the label in a product menu. */
	description?: string;
	/** Opens connect.editmamei.com rather than a page on this site. */
	external?: boolean;
	/** Label in the phone menu, where it sits under the products' own links. */
	sheetLabel?: string;
}

export type ProductId = 'desktop' | 'connect' | 'engine';

export interface ProductNav {
	id: ProductId;
	/** The menu button's label. */
	menu: string;
	/** The product's page, shown first in its menu with a description. */
	overview: NavLink;
	links: NavLink[];
}

export const desktopNav: ProductNav = {
	id: 'desktop',
	menu: 'Desktop',
	overview: {
		label: 'Editmamei Desktop',
		href: '/desktop',
		description: 'The app. Your AI, working in Photoshop or GIMP.'
	},
	links: [
		{ label: 'Download', href: '/desktop/download' },
		{ label: 'Pricing', href: '/desktop/pricing' },
		{ label: 'Activate Pro', href: '/desktop/activate' }
	]
};

export const connectNav: ProductNav = {
	id: 'connect',
	menu: 'Connect',
	overview: {
		label: 'Editmamei Connect',
		href: '/connect',
		description: 'Edit from any device, with nothing to install.'
	},
	links: [
		{ label: 'Pricing', href: '/connect/pricing' },
		{ label: 'Open Connect', href: CONNECT_URL, external: true },
		{ label: 'All Connect tools', href: CONNECT_TOOLS_URL, external: true }
	]
};

export const engineNav: ProductNav = {
	id: 'engine',
	menu: 'Engine',
	overview: {
		label: 'Editmamei Engine',
		href: '/engine',
		description: 'The MCP server on its own, for the AI apps you already use.'
	},
	links: [
		{ label: 'Install', href: '/engine#install' },
		{ label: 'Tools', href: '/engine/tools' },
		{ label: 'Docs', href: '/engine/docs' }
	]
};

export const productNavs: ProductNav[] = [desktopNav, connectNav, engineNav];

/** Top-level nav items after the product menus, in order. */
export const primaryNav: NavLink[] = [
	{ label: 'Pricing', href: '/pricing', sheetLabel: 'Compare pricing' },
	{ label: 'Gallery', href: '/gallery' },
	{ label: 'Blog', href: '/blog' }
];
