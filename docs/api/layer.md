# `layer`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`useLayer`](#uselayer) | função | Takes an overlay out of its `LayerStack` when the component showing it unmounts (and puts it back if it mounts again while open), so an overlay that disappears without closing, such as a menu inside a window that was closed, never blocks Escape and outside clicks of the ones opened later. Pass the control and its open state: `value` for `Dialog`, `Popover` and `Menu`, `open` for `Select` and `Combobox`. |

---

## `useLayer`

função · [src/layer/model.ts:13](../../src/layer/model.ts#L13)

Takes an overlay out of its `LayerStack` when the component showing it unmounts (and puts it back if it mounts again while open),
so an overlay that disappears without closing, such as a menu inside a window that was closed, never blocks Escape and outside
clicks of the ones opened later. Pass the control and its open state: `value` for `Dialog`, `Popover` and `Menu`, `open` for
`Select` and `Combobox`.

```ts
function useLayer(control: { readonly id: string; readonly layers: LayerStack }, open: TReactive<boolean>): void
```

**Exemplo**

```ts
const size = useMemo(() => new Select({ items: ['S', 'M'] }), [])
useLayer(size, size.open)
```
