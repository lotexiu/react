import { useEffect, useInsertionEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { FocusUtils } from '@lotexiu/dom';

/**
 * Keeps keyboard focus inside `container` while `active` (see `FocusUtils.trap` in `@lotexiu/dom`): moves focus in, cycles
 * Tab/Shift+Tab, and gives the focus back when it deactivates. An element with `autoFocus` or `data-autofocus` gets the focus
 * first. Pair it with a modal `Dialog`.
 */
function useFocusTrap(container: RefObject<HTMLElement | null>, active: boolean): void {
	'use no memo';
	const previous = useRef<Element | null>(null);
	useInsertionEffect(() => {
		if (active) previous.current = document.activeElement;
	}, [active]);
	useEffect(() => {
		const element = container.current;
		if (!active || element === null) return;
		return FocusUtils.trap(element, previous.current);
	}, [container, active]);
}

export { useFocusTrap };
