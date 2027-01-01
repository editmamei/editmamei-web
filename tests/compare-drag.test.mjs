// The before/after sliders on a phone: the first movement of a finger decides
// between sliding the line and scrolling the page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { compareDrag } from '../src/lib/actions/compare-drag.ts';

/** A 200px wide photo at the left edge, and a finger that follows `points`. */
function swipe(points, { onGrip = false } = {}) {
	const node = new EventTarget();
	node.getBoundingClientRect = () => ({ left: 0, width: 200 });
	const target = { closest: () => (onGrip ? {} : null) };
	const moves = [];
	const holds = [];
	compareDrag(node, { move: (p) => moves.push(p), hold: (h) => holds.push(h) });

	const fire = (type, [clientX, clientY]) => {
		const e = new Event(type, { cancelable: true });
		const touches = [{ clientX, clientY }];
		Object.defineProperty(e, 'target', { value: target });
		Object.assign(e, { touches: type === 'touchend' ? [] : touches, changedTouches: touches });
		node.dispatchEvent(e);
		return e.defaultPrevented;
	};
	fire('touchstart', points[0]);
	const refused = points.slice(1).map((p) => fire('touchmove', p));
	fire('touchend', points.at(-1));
	return { moves, holds, refused };
}

test('a sideways drag slides, and refuses the scroll from its first movement', () => {
	const { moves, holds, refused } = swipe([
		[40, 100],
		[50, 92],
		[100, 60]
	]);
	assert.deepEqual(moves, [25, 50]);
	assert.deepEqual(refused, [true, true]);
	assert.deepEqual(holds, [true, false]);
});

test('an up or down swipe scrolls and never moves the line, even if it turns sideways later', () => {
	const { moves, holds, refused } = swipe([
		[40, 100],
		[42, 80],
		[120, 75]
	]);
	assert.deepEqual(moves, []);
	assert.deepEqual(refused, [false, false]);
	assert.deepEqual(holds, []);
});

test('a drag that starts on the handle slides even when it goes up first', () => {
	const { moves, refused } = swipe(
		[
			[100, 100],
			[100, 70],
			[160, 60]
		],
		{ onGrip: true }
	);
	assert.deepEqual(moves, [50, 80]);
	assert.deepEqual(refused, [true, true]);
});

test('a tap moves the line to the finger', () => {
	assert.deepEqual(swipe([[40, 100]]).moves, [20]);
});

test('both sliders use the shared drag and have a handle that never scrolls', () => {
	for (const name of ['CompareLens', 'StudioCampaign']) {
		const source = readFileSync(
			new URL(`../src/lib/components/landing/${name}.svelte`, import.meta.url),
			'utf8'
		);
		assert.match(source, /use:compareDrag/, name);
		assert.match(source, /data-grip\s+class="[^"]*pointer-events-auto[^"]*touch-none/, name);
	}
});
