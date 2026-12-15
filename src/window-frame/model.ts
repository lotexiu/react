import { useEffect } from 'react';
import type { RefObject } from 'react';
import { GestureUtils } from '@lotexiu/dom';
import { ReactPropsUtils } from '../props/utils';
import { useTracked } from '../part/model';
import type { TReactProps } from '../props/types';
import type { TResizeDirection, WindowFrame } from '@lotexiu/typescript';

/** The props of each part of a window. */
type TWindowFrameProps = {
	/** For the element that is the window. */
	readonly root: TReactProps;
	/** For the bar that moves it. */
	readonly titlebar: TReactProps;
	/** For the title text. */
	readonly title: TReactProps;
	/** For each edge or corner that resizes it. */
	readonly handles: Readonly<Record<TResizeDirection, TReactProps>>;
};

const DIRECTIONS: readonly TResizeDirection[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

/**
 * Lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in `@lotexiu/dom`) and returns the
 * props of each part, re-rendering when they change. Render the title bar and the eight handles with their props; read the geometry with `useReactive(frame.frame)`.
 * @example
 * const frame = useMemo(() => new WindowFrame({ bounds }), [])
 * const rootRef = useRef<HTMLElement>(null)
 * const parts = useWindowFrame(frame, rootRef)
 * return <section ref={rootRef} {...parts.root}><header {...parts.titlebar}><span {...parts.title}>Notes</span></header>{DIRECTIONS.map((direction) => <i key={direction} {...parts.handles[direction]} />)}</section>
 */
function useWindowFrame(frame: WindowFrame, root: RefObject<HTMLElement | null>): TWindowFrameProps {
	'use no memo';
	useEffect(() => {
		if (root.current === null) return;
		return GestureUtils.windowFrame(root.current, frame);
	}, [frame, root]);
	return useTracked(
		() => ({
			root: ReactPropsUtils.from(frame.parts.root()),
			titlebar: ReactPropsUtils.from(frame.parts.titlebar()),
			title: ReactPropsUtils.from(frame.parts.title()),
			handles: Object.fromEntries(DIRECTIONS.map((direction) => [direction, ReactPropsUtils.from(frame.parts.handle(direction))])) as Record<TResizeDirection, TReactProps>,
		}),
		[frame]
	);
}

export { useWindowFrame };
export type { TWindowFrameProps };
