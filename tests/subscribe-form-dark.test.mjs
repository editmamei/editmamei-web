// The sign-up form also stands on dark green panels. Its messages ("Check your inbox", every error) are the only
// answer a person gets, so on those panels nothing in it may use the dark brand color as its text.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const form = readFileSync(
	new URL('../src/lib/components/SubscribeForm.svelte', import.meta.url),
	'utf8'
);

test('on a dark panel the sign-up form has light text throughout', () => {
	const dark = [...form.matchAll(/\bdark\s*\?\s*'([^']*)'/g)].map((m) => m[1]);
	assert.ok(dark.length >= 3, 'the dark look was found: field, button and message');
	for (const classes of dark)
		for (const name of classes.split(/\s+/))
			assert.doesNotMatch(name, /^(placeholder:)?text-brand(\/|$)/, classes);
});
