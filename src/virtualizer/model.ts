import { useEffect } from 'react';
import type { RefObject } from 'react';
import { ScrollUtils } from '@lotexiu/dom';
import type { TVirtualItem, Virtualizer } from '@lotexiu/typescript';
import { useTracked } from '../part/model';

/** What to render for a virtualized list. */
type TVirtualRows = {
	/** The items in or near the viewport. */
	readonly items: readonly TVirtualItem[];
	/** Length of the whole list: the height of the inner element. */
	readonly totalSize: number;
};

/**
 * Keeps `virtualizer` in step with the scroll container in `container` (`ScrollUtils.virtualize` in `@lotexiu/dom`) and returns the rows to render,
 * re-rendering when the visible range changes. Position each row absolutely at `item.start` inside an element `totalSize` tall.
 * @example
 * const rows = useMemo(() => new Virtualizer({ count: 50_000, itemSize: 28 }), [])
 * const containerRef = useRef<HTMLDivElement>(null)
 * const { items, totalSize } = useVirtualizer(rows, containerRef)
 * return <div ref={containerRef} style={{ overflow: 'auto', height: 400 }}><div style={{ height: totalSize, position: 'relative' }}>{items.map((item) => <div key={item.index} style={{ position: 'absolute', top: item.start, height: item.size }} />)}</div></div>
 */
function useVirtualizer(virtualizer: Virtualizer, container: RefObject<HTMLElement | null>): TVirtualRows {
	'use no memo';
	useEffect(() => {
		if (container.current === null) return;
		return ScrollUtils.virtualize(container.current, virtualizer);
	}, [virtualizer, container]);
	return useTracked(() => ({ items: virtualizer.items(), totalSize: virtualizer.totalSize() }), [virtualizer]);
}

export { useVirtualizer };
export type { TVirtualRows };
