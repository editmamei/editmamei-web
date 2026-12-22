// The site's shared look, as class lists: a page takes its buttons, headings, lines and widths from
// here, so every page matches the home page. Text sizes are the six in layout.css (--text-*).

const button =
	'inline-flex min-h-12 items-center justify-center rounded-xl px-5 text-copy font-bold transition-colors md:px-6';

/** The main action. */
export const solid = `${button} bg-brand text-white hover:bg-brand-light`;
/** A second action beside it. */
export const outline = `${button} border-[1.5px] border-brand text-brand hover:bg-sage`;
/** The main action on a dark band. */
export const solidOnDark = `${button} bg-accent text-brand-deep hover:bg-white`;
/** A second action on a dark band. */
export const outlineOnDark = `${button} border-[1.5px] border-accent/60 text-white hover:bg-white/10`;

/** A section's headline. */
export const heading = 'text-section font-[750] text-balance';
/** The line under it. */
export const lead = 'mt-4 max-w-[42rem] text-lead text-brand/85 md:mt-5';
/** A link in a sentence. */
export const textLink = 'font-semibold text-brand underline underline-offset-4';

/** The page's width and side margins. */
export const column = 'mx-auto w-full max-w-[83rem] px-4 md:px-10';
/** The same for a page that is mostly read. */
export const reading = 'mx-auto w-full max-w-[52rem] px-4 md:px-10';
/** The space above and below a section. */
export const band = 'py-16 md:py-28';

/** One of several to choose from: the list, and the chosen and other states to add. */
export const tab =
	'min-h-11 flex-none cursor-pointer rounded-full border-2 px-4 text-copy font-semibold whitespace-nowrap transition-colors sm:px-5';
export const tabOn = 'border-brand bg-brand text-white';
export const tabOff = 'border-brand/20 bg-white text-brand hover:border-brand/50';

/** The number of a step. */
export const stepNumber =
	'grid size-8 flex-none place-items-center rounded-full bg-brand text-fine font-bold text-accent';
