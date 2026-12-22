// The gallery shows small copies of Connect's pictures, and the originals when a copy can't be had.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { original, small, srcset } from '../src/lib/gallery/pictures.ts';

const PICTURE = 'https://connect.editmamei.com/g/0011223344556677/after.jpg';

test('a small copy never makes a picture larger, and names its original', () => {
	assert.equal(
		small(PICTURE, 480),
		`https://editmamei.com/cdn-cgi/image/width=480,quality=78,format=auto,fit=scale-down/${PICTURE}`
	);
	assert.match(srcset(PICTURE, [320, 800]), /width=320.* 320w, .*width=800.* 800w$/);
});

/** An <img> as far as the action uses one. */
const image = (over = {}) => {
	const heard = {};
	return {
		complete: false,
		naturalWidth: 0,
		currentSrc: 'x',
		src: 'small',
		srcset: 'small',
		addEventListener: (name, run) => (heard[name] = run),
		removeEventListener: (name) => delete heard[name],
		removeAttribute(name) {
			delete this[name];
		},
		heard,
		...over
	};
};

test('the original takes over when the copy fails, once', () => {
	const img = image();
	original(img, PICTURE);
	assert.equal(img.src, 'small');
	img.heard.error();
	assert.equal(img.src, PICTURE);
	assert.equal(img.srcset, undefined);
	assert.equal(img.heard.error, undefined);
});

test('also when it failed before the page came to life, and never for a picture that loaded', () => {
	const failed = image({ complete: true });
	original(failed, PICTURE);
	assert.equal(failed.src, PICTURE);
	const loaded = image({ complete: true, naturalWidth: 480 });
	original(loaded, PICTURE);
	assert.equal(loaded.src, 'small');
});
