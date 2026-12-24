// What a gallery page answers when Connect does not give it the data (src/lib/gallery/blocked.js): a place where
// Connect is not offered is told so, and only a real outage asks the visitor to try again.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkAnswer, NotOfferedHere, pageAnswer } from '../src/lib/gallery/blocked.js';

const answerTo = (status) => {
	try {
		checkAnswer(status);
	} catch (error) {
		return pageAnswer(error);
	}
	return null;
};

test('an answer with the data, or that there is no such share, is used', () => {
	assert.equal(answerTo(200), null);
	assert.equal(answerTo(404), null);
});

test('a place where Connect is not offered is told so, and not to try again', () => {
	const { status, message } = answerTo(451);
	assert.equal(status, 451);
	assert.match(message, /isn’t available in your region/);
	assert.doesNotMatch(message, /try again/i);
});

test('an outage is still an outage', () => {
	for (const status of [403, 429, 500, 502, 503]) assert.equal(answerTo(status).status, 503);
	assert.equal(pageAnswer(new TypeError('fetch failed')).status, 503);
	assert.equal(pageAnswer(new DOMException('slow', 'TimeoutError')).status, 503);
});

// connect.ts needs the Workers runtime, so its use of the two functions is read, not run.
test('the wall passes that answer on instead of showing an empty gallery', () => {
	const read = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
	assert.match(
		read('lib/server/connect.ts'),
		/if \(error instanceof NotOfferedHere\) throw error;/
	);
	for (const page of ['routes/gallery/+page.server.ts', 'routes/gallery/[id]/+page.server.ts'])
		assert.match(read(page), /pageAnswer\(e\)/, page);
	assert.ok(new NotOfferedHere() instanceof Error);
});
