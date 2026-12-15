import { useEffect } from 'react';
import type { RefObject } from 'react';
import { PointerUtils } from '@lotexiu/dom';
import type { Drag } from '@lotexiu/typescript';
import { usePart } from '../part/model';
import type { TReactProps } from '../props/types';

/**
 * Lets the pointer move `drag` by grabbing the element in `handle` (`PointerUtils.drag` in `@lotexiu/dom`) and returns the root
 * part's attributes as React props, to spread on the element that moves. `target` is the element that moves when it is not the
 * handle itself (a title bar dragging its window); it is measured when a drag starts. Read the position with `useReactive(drag.value)`.
 * @example
 * const frame = useMemo(() => new Drag({ bounds: viewport }), [])
 * const frameRef = useRef<HTMLDivElement>(null)
 * const titleRef = useRef<HTMLDivElement>(null)
 * const frameProps = useDrag(frame, titleRef, { target: frameRef })
 * const { x, y } = useReactive(frame.value)
 * return <div ref={frameRef} {...frameProps} onKeyDown={frame.keydown} style={{ transform: `translate(${x}px, ${y}px)` }}><div ref={titleRef} /></div>
 */
function useDrag(drag: Drag, handle: RefObject<HTMLElement | null>, options: { target?: RefObject<Element | null>; ignore?: string } = {}): TReactProps {
	'use no memo';
	const { target, ignore } = options;
	useEffect(() => {
		if (handle.current === null) return;
		return PointerUtils.drag(handle.current, drag, { target: target?.current ?? undefined, ignore });
	}, [drag, handle, target, ignore]);
	return usePart(() => drag.parts.root(), [drag]);
}

export { useDrag };
