import { describe, expect, it } from 'vitest';
import { act, createElement, StrictMode, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { Dialog, LayerStack } from '@lotexiu/typescript';
import { useLayer } from '../../layer/model';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('useLayer', () => {
	it('retira o overlay aberto quando o componente some e o mantém no StrictMode', () => {
		const layers = new LayerStack();
		let dialog!: Dialog;
		const Overlay = () => {
			dialog = useMemo(() => new Dialog({ layers }), []);
			useLayer(dialog, dialog.value);
			return null;
		};
		const container = document.createElement('div');
		const root = createRoot(container);
		act(() => root.render(createElement(StrictMode, null, createElement(Overlay))));
		act(() => void dialog.show());
		expect(layers.layers()).toEqual([dialog.id]);
		act(() => root.unmount());
		expect(layers.layers()).toEqual([]);
	});
});
