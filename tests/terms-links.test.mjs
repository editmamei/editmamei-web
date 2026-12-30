// What a buyer can read before paying: the terms, the refund answer, and what Pro may not be used to make.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BUILD_DIR = join(
	resolve(dirname(fileURLToPath(import.meta.url)), '..'),
	'.svelte-kit',
	'cloudflare'
);
const TERMS = 'href="https://connect.editmamei.com/terms"';
const skip = existsSync(join(BUILD_DIR, 'index.html'))
	? false
	: 'the build is absent: run npm run build first to enable these checks';

const page = (file) => readFileSync(join(BUILD_DIR, file), 'utf8');
/** The words a reader sees, on one line. */
const words = (html) =>
	html
		.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
		.replace(/<[^>]+>/g, '')
		.replace(/\s+/g, ' ');

test('every page links the terms in its footer', { skip }, () => {
	for (const file of ['index.html', 'pricing.html', 'desktop.html', 'connect.html', 'faq.html']) {
		const footer = page(file).split('<footer').pop();
		assert.ok(footer.includes(TERMS), `${file} has no Terms link in its footer`);
	}
});

test(
	'pricing answers the refund question and links the terms and the Pro license',
	{ skip },
	() => {
		const html = page('pricing.html');
		const main = html.slice(0, html.lastIndexOf('<footer'));
		assert.ok(main.includes(TERMS), 'no link to the terms before the footer');
		assert.ok(main.includes('href="/license"'), 'no link to the Pro license before the footer');
		assert.match(words(main), /All purchases are final\. We don’t refund plans or credits/);
		assert.match(words(main), /No image, video or music model makes them\./);
	}
);

test('the Pro license says what may not be made, and when it last changed', { skip }, () => {
	const text = words(page('license.html'));
	assert.match(text, /Last updated: \w+ \d{1,2}, \d{4}\s*Copyright \(c\) \d{4} EMBD Artifacts LLC/);
	for (const rule of [
		'(f) use the Software to make or share content, including images, graphics, video, and sound, that:',
		'(i) is illegal, including child sexual abuse material;',
		'(ii) shows a real person in an intimate or sexual way without their consent;',
		'(iii) shows or imitates a real person in order to deceive others',
		'(iv) infringes the copyrights, trademarks, or other rights of others.'
	])
		assert.ok(text.includes(rule), `missing: ${rule}`);
});
