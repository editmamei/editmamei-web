/**
 * Editmamei Connect is not offered everywhere, and it answers 451 to a visitor from a place where it is not. The
 * gallery is read from Connect on the visitor's behalf, so that answer is about the visitor, not an outage.
 */
export class NotOfferedHere extends Error {
	constructor() {
		super('Connect is not offered where this visitor is');
		this.name = 'NotOfferedHere';
	}
}

/**
 * Throws unless Connect's answer can be used: 200, or 404 for a share that is not there.
 * @param {number} status
 */
export function checkAnswer(status) {
	if (status === 451) throw new NotOfferedHere();
	if (status !== 200 && status !== 404) throw new Error(`Connect answered ${status}`);
}

/**
 * What a gallery page answers when its data could not be read.
 * @param {unknown} error
 * @returns {{ status: 451 | 503, message: string }}
 */
export function pageAnswer(error) {
	return error instanceof NotOfferedHere
		? { status: 451, message: 'The Editmamei gallery isn’t available in your region.' }
		: {
				status: 503,
				message: 'The gallery cannot be reached just now. Try again in a minute.'
			};
}
