// Keyboard for a row of role="tab" buttons: arrow keys move to the next or
// previous tab (wrapping), Home and End jump to the ends, and the tab that
// gets focus is selected. Pair it with tabindex={selected ? 0 : -1} on each
// tab so Tab moves past the row in one step.
export function tabKeydown(e: KeyboardEvent, select: (index: number) => void) {
	// Leave Alt+arrow (back and forward) and other shortcuts to the browser.
	if (e.altKey || e.ctrlKey || e.metaKey) return;
	const tab = e.currentTarget as HTMLElement;
	const tabs = Array.from(
		tab.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]') ?? []
	);
	const at = tabs.indexOf(tab);
	if (at < 0) return;
	let next: number;
	switch (e.key) {
		case 'ArrowRight':
		case 'ArrowDown':
			next = (at + 1) % tabs.length;
			break;
		case 'ArrowLeft':
		case 'ArrowUp':
			next = (at - 1 + tabs.length) % tabs.length;
			break;
		case 'Home':
			next = 0;
			break;
		case 'End':
			next = tabs.length - 1;
			break;
		default:
			return;
	}
	e.preventDefault();
	select(next);
	tabs[next].focus();
}
