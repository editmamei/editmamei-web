// External account links.
//
// PRODUCTION customer portal (Polar org `editmamei`), for people with Pro and no
// Editmamei account: their purchase email opens it, without a password. Everyone
// else buys and manages Pro in their account (CONNECT_PRO_URL).
export const CUSTOMER_PORTAL_URL = 'https://polar.sh/editmamei/portal';

// Release artifacts.
//
// `latest` resolves server-side, so a new version never needs a site edit — the
// only thing that ever changes here is WHICH repository publishes releases.
//
// Moved to the public source repository for the 1.0.0 release (2026-08-07).
// Editmamei's Community source now lives at `editmamei/editmamei`, and that
// repository's release workflow attaches artifacts to its own releases page. The
// wiki's `latest` freezes at the last pre-split version, so leaving these pointed
// there would have kept serving an old build — resolving fine, looking healthy,
// and quietly wrong.
//
// ORDERING: this change must go live no earlier than the 1.0.0 release itself,
// because the target has no releases before it and `latest` 404s. That happens
// on its own — the site is promoted by the release pipeline's finalize stage,
// which runs after npm and the GitHub Release exist. Do not promote the site
// ahead of the release to get this out sooner.
export const MCPB_DOWNLOAD_URL =
	'https://github.com/editmamei/editmamei/releases/latest/download/editmamei.mcpb';
export const RELEASES_URL = 'https://github.com/editmamei/editmamei/releases/latest';

// One-click installs. Each opens the app, which asks before adding a server that
// runs `npx -y editmamei`. The web forms are used because GitHub and some
// browsers won't follow the raw cursor:// and vscode: schemes from a link.
// Cursor's config is base64 JSON; VS Code's is URL-encoded JSON. The same links
// are in the public repo's README and docs/clients.md.
export const CURSOR_INSTALL_URL =
	'https://cursor.com/en/install-mcp?name=editmamei&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImVkaXRtYW1laSJdfQ==';
export const VSCODE_INSTALL_URL =
	'https://vscode.dev/redirect/mcp/install?name=editmamei&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22editmamei%22%5D%7D';

// Editmamei Desktop, the app. The one-line installers live on R2 behind
// downloads.editmamei.com and pin the current version and its SHA-256s, so
// these addresses never change between releases. They fetch with PowerShell
// or curl, which add no download mark, so SmartScreen and Gatekeeper don't warn.
export const DESKTOP_DOWNLOADS_ORIGIN = 'https://downloads.editmamei.com';
export const DESKTOP_INSTALL_PS1_URL = `${DESKTOP_DOWNLOADS_ORIGIN}/desktop/install.ps1`;
export const DESKTOP_INSTALL_SH_URL = `${DESKTOP_DOWNLOADS_ORIGIN}/desktop/install.sh`;
/** Short enough to type on a computer. Redirects to the install page. */
export const INSTALL_SHORT_URL = 'https://editmamei.com/download';
export const DESKTOP_NOTICES_URL = `${DESKTOP_DOWNLOADS_ORIGIN}/desktop/THIRD-PARTY-NOTICES.md`;
export const DESKTOP_INSTALL_WINDOWS = `irm ${DESKTOP_INSTALL_PS1_URL} | iex`;
export const DESKTOP_INSTALL_UNIX = `curl -fsSL ${DESKTOP_INSTALL_SH_URL} | sh`;

// Signup capture (the `editmamei-subscribe` Worker).
//
// A workers.dev hostname rather than a custom domain because editmamei.com's
// zone is on Google Cloud DNS via Squarespace, not Cloudflare, so Worker custom
// domains are unavailable — the same blocker the telemetry Worker has.
//
// This URL is only ever called by our own JavaScript and never shown to anyone:
// the link in the confirmation email points at /confirm on this site, which
// calls the endpoint below. If the zone moves and this becomes a real
// subdomain, links already sitting in inboxes keep working.
export const SUBSCRIBE_API_URL = 'https://editmamei-subscribe.editmamei.workers.dev';

// Public site key of the sign-up form's Turnstile widget (hostname editmamei.com).
// Its secret is the subscribe Worker's TURNSTILE_SECRET.
export const TURNSTILE_SITE_KEY = '0x4AAAAAAGexcJ1fvBW-6tnA';

// Editmamei Connect, the hosted product, is a separate site with its own sign-in,
// Terms and Privacy Policy. This site describes it and links out; it never
// restates Connect's policies (they are separate products with separate data).
export const CONNECT_URL = 'https://connect.editmamei.com';
/** A Connect account's credits, purchases and settings. Asks a visitor to sign in first. */
export const CONNECT_ACCOUNT_URL = `${CONNECT_URL}/account`;
/**
 * Pro in the account: buying it, the key, receipts and cancelling. It goes by way of the sign-in, which passes someone
 * signed in straight on and brings everyone else, new or not, to the Pro page afterwards.
 */
export const CONNECT_PRO_URL = `${CONNECT_URL}/account/sign-in?next=/account/pro`;
/**
 * The buy buttons for Pro and for the larger plans. `create=1` puts making an account first on that page, because most
 * buyers have none; it changes the order alone, so someone with an account signs in there as well.
 */
export const CONNECT_BUY_PRO_URL = `${CONNECT_URL}/account/sign-in?create=1&next=/account/pro`;
export const CONNECT_BUY_PLANS_URL = `${CONNECT_URL}/account/sign-in?create=1&next=/account/credits`;
export const CONNECT_MCP_URL = `${CONNECT_URL}/mcp`;
export const CHATGPT_APP_URL =
	'https://chatgpt.com/plugins/plugin_asdk_app_6aedbd2d8cc881919acaef935494c0b9';
/** Connect's page in Claude's connector directory, where anyone adds it in a tap. */
export const CLAUDE_CONNECTOR_URL = 'https://claude.ai/directory/editmamei-connect';
/** Where "Get started" on a phone leads, and every "Try Connect" button. Change it here, nowhere else. */
export const TRY_CONNECT_HREF = '/connect/start';
/**
 * Editmamei Chat, the web chat. The build sets VITE_CHAT_URL (the workflows): without it every
 * mention of the chat is left out of the page. A value that is not an https address counts as
 * unset.
 */
const chatUrl: string | undefined = import.meta.env.VITE_CHAT_URL;
export const CHAT_URL = chatUrl?.startsWith('https://') ? chatUrl : undefined;
/** Where every Start free for the chat leads: someone new makes an account first, someone signed in lands in the chat. */
export const CHAT_START_URL = CHAT_URL ? new URL('?start', CHAT_URL).href : undefined;
/** The chat's page on this site, where every mention of it leads; the page and Get started open the chat itself. */
export const CHAT_PAGE = CHAT_URL ? '/chat' : undefined;
/** One policy for every product, a chapter each. Connect's and Editmamei AI's old addresses lead here too. */
export const CONNECT_PRIVACY_URL = '/privacy#connect';
export const CONNECT_TERMS_URL = `${CONNECT_URL}/terms`;

// Public source repository (Editmamei CE, source-available under FSL-1.1-MIT).
// Deep links into docs/ or a specific file use /blob/main/, so readers see the
// docs for the released version rather than unreleased changes on `dev`.
export const GITHUB_REPO_URL = 'https://github.com/editmamei/editmamei';
export const GITHUB_README_URL = `${GITHUB_REPO_URL}#readme`;
export const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`;
export const GITHUB_LICENSE_URL = `${GITHUB_REPO_URL}/blob/main/LICENSE.md`;
export const GITHUB_CHANGELOG_URL = `${GITHUB_REPO_URL}/blob/main/CHANGELOG.md`;
export const GITHUB_SECURITY_POLICY_URL = `${GITHUB_REPO_URL}/blob/main/SECURITY.md`;
export const GITHUB_SECURITY_ADVISORY_URL = `${GITHUB_REPO_URL}/security/advisories/new`;
export const GITHUB_FAQ_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/faq.md`;
export const GITHUB_GIMP_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/gimp.md`;
export const GITHUB_PHOTOCRAFT_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/photocraft.md`;
// PhotoCraft's own releases. Link only here: fake PhotoCraft downloads were advertised in 2026.
export const PHOTOCRAFT_RELEASES_URL = 'https://github.com/storytold/photocraft/releases';
export const GITHUB_GETTING_STARTED_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/getting-started.md`;
export const GITHUB_INSTALLATION_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/installation.md`;
export const GITHUB_TROUBLESHOOTING_DOCS_URL = `${GITHUB_REPO_URL}/blob/main/docs/troubleshooting.md`;
export const GITHUB_DESKTOP_NIX_URL = `${GITHUB_REPO_URL}/blob/main/desktop/nix/README.md`;
export const GITHUB_PRO_TROUBLESHOOTING_URL = `${GITHUB_TROUBLESHOOTING_DOCS_URL}#pro-tools-are-missing-or-pro-shows-as-community`;
