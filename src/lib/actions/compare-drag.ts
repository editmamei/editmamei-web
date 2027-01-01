interface CompareDrag {
	/** The line's new place, 0 to 100 from the left. */
	move: (pos: number) => void;
	/** A drag began or ended. */
	hold?: (held: boolean) => void;
}

/** A finger path up to this much steeper than it is wide still slides (about 50 degrees). */
const LEAN = 1.2;

/**
 * Moves the line of a before/after photo with a mouse, a pen or a finger.
 *
 * A finger on a photo can mean two things, so its first movement decides: mostly
 * sideways slides, up or down scrolls the page and leaves the line alone. A finger
 * that starts on the handle (`data-grip`) always slides. `touch-action` alone can't
 * do this: with `pan-y`, a thumb that drifts up at the start scrolls instead.
 */
export function compareDrag(node: HTMLElement, { move, hold }: CompareDrag) {
	const to = (x: number) => {
		const r = node.getBoundingClientRect();
		move(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
	};

	// Mouse and pen. A finger is handled by the touch events below.
	let pointer: number | null = null;
	const onPointerDown = (e: PointerEvent) => {
		if (e.pointerType === 'touch' || e.button !== 0) return;
		pointer = e.pointerId;
		node.setPointerCapture(e.pointerId);
		hold?.(true);
		to(e.clientX);
	};
	const onPointerMove = (e: PointerEvent) => {
		if (e.pointerId === pointer) to(e.clientX);
	};
	const onPointerEnd = (e: PointerEvent) => {
		if (e.pointerId !== pointer) return;
		pointer = null;
		hold?.(false);
	};

	let touch: 'undecided' | 'slide' | 'scroll' | null = null;
	let startX = 0;
	let startY = 0;
	const slide = () => {
		touch = 'slide';
		hold?.(true);
	};
	const onTouchStart = (e: TouchEvent) => {
		if (e.touches.length > 1) return onTouchCancel();
		startX = e.touches[0].clientX;
		startY = e.touches[0].clientY;
		touch = 'undecided';
		if ((e.target as Element).closest('[data-grip]')) slide();
	};
	const onTouchMove = (e: TouchEvent) => {
		const { clientX, clientY } = e.touches[0];
		if (touch === 'undecided') {
			const dx = Math.abs(clientX - startX);
			const dy = Math.abs(clientY - startY);
			if (!dx && !dy) return;
			if (dy <= dx * LEAN) slide();
			else touch = 'scroll';
		}
		if (touch !== 'slide') return;
		// The browser scrolls unless the first movement is refused.
		if (e.cancelable) e.preventDefault();
		to(clientX);
	};
	const onTouchEnd = (e: TouchEvent) => {
		// A tap moves the line to the finger.
		if (touch === 'undecided') to(e.changedTouches[0].clientX);
		onTouchCancel();
	};
	const onTouchCancel = () => {
		if (touch === 'slide') hold?.(false);
		touch = null;
	};

	const listeners = new AbortController();
	const { signal } = listeners;
	node.addEventListener('pointerdown', onPointerDown, { signal });
	node.addEventListener('pointermove', onPointerMove, { signal });
	node.addEventListener('pointerup', onPointerEnd, { signal });
	node.addEventListener('pointercancel', onPointerEnd, { signal });
	node.addEventListener('touchstart', onTouchStart, { signal, passive: true });
	node.addEventListener('touchmove', onTouchMove, { signal, passive: false });
	node.addEventListener('touchend', onTouchEnd, { signal });
	node.addEventListener('touchcancel', onTouchCancel, { signal });
	return { destroy: () => listeners.abort() };
}
