// Which clicks scroll smoothly: links to a place on the page being read, and nothing else.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { samePageTarget } from '../src/lib/smooth-anchors.ts';

const here = 'https://example.com/desktop?app=gimp#install';

test('a link to a place on this page gives the place', () => {
	assert.equal(samePageTarget('https://example.com/desktop?app=gimp#pro', here), 'pro');
	assert.equal(samePageTarget('#how', here), 'how');
	assert.equal(samePageTarget('#caf%C3%A9', here), 'café');
	assert.equal(
		samePageTarget('#install', here),
		'install',
		'also when the address already names it'
	);
});

test('any other link is left to the browser', () => {
	for (const href of [
		'https://example.com/engine#pro',
		'https://example.com/desktop#pro',
		'https://other.example/desktop?app=gimp#pro',
		'https://example.com/desktop?app=gimp',
		'#',
		'#main',
		'mailto:someone@example.com'
	])
		assert.equal(samePageTarget(href, here), null, href);
});
