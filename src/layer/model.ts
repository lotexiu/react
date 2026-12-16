import { useEffect } from 'react';
import type { LayerStack, TReactive } from '@lotexiu/typescript';

/**
 * Takes an overlay out of its `LayerStack` when the component showing it unmounts (and puts it back if it mounts again while open),
 * so an overlay that disappears without closing, such as a menu inside a window that was closed, never blocks Escape and outside
 * clicks of the ones opened later. Pass the control and its open state: `value` for `Dialog`, `Popover` and `Menu`, `open` for
 * `Select` and `Combobox`.
 * @example
 * const size = useMemo(() => new Select({ items: ['S', 'M'] }), [])
 * useLayer(size, size.open)
 */
function useLayer(control: { readonly id: string; readonly layers: LayerStack }, open: TReactive<boolean>): void {
	'use no memo';
	useEffect(() => {
		if (open()) control.layers.push(control.id);
		return () => control.layers.remove(control.id);
	}, [control, open]);
}

export { useLayer };
