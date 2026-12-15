import { useEffect } from 'react';
import type { RefObject } from 'react';
import { GestureUtils } from '@lotexiu/dom';
import type { PanZoom } from '@lotexiu/typescript';
import { usePart } from '../part/model';
import type { TReactProps } from '../props/types';

/**
 * Lets the pointer pan `view` and the wheel zoom it, on the viewport element in `viewport` (`GestureUtils.panZoom` in `@lotexiu/dom`), and returns
 * the root part's props. Apply `transform` to the content from `useReactive(view.value)`.
 * @example
 * const view = useMemo(() => new PanZoom(), [])
 * const viewportRef = useRef<HTMLDivElement>(null)
 * const rootProps = usePanZoom(view, viewportRef)
 * const { x, y, scale } = useReactive(view.value)
 * return <div ref={viewportRef} {...rootProps} onKeyDown={view.keydown}><img style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, transformOrigin: '0 0' }} /></div>
 */
function usePanZoom(view: PanZoom, viewport: RefObject<HTMLElement | null>): TReactProps {
	'use no memo';
	useEffect(() => {
		if (viewport.current === null) return;
		return GestureUtils.panZoom(viewport.current, view);
	}, [view, viewport]);
	return usePart(() => view.parts.root(), [view]);
}

export { usePanZoom };
