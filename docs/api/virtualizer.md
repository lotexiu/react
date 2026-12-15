# `virtualizer`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`TVirtualRows`](#tvirtualrows) | tipo | What to render for a virtualized list. |
| [`useVirtualizer`](#usevirtualizer) | função | Keeps `virtualizer` in step with the scroll container in `container` (`ScrollUtils.virtualize` in `@lotexiu/dom`) and returns the rows to render, re-rendering when the visible range changes. Position each row absolutely at `item.start` inside an element `totalSize` tall. |

---

## `TVirtualRows`

tipo · [src/virtualizer/model.ts:8](../../src/virtualizer/model.ts#L8)

What to render for a virtualized list.

```ts
type TVirtualRows = { … }
```

### Propriedades

#### `readonly items: readonly TVirtualItem[]`

The items in or near the viewport.

#### `readonly totalSize: number`

Length of the whole list: the height of the inner element.

---

## `useVirtualizer`

função · [src/virtualizer/model.ts:24](../../src/virtualizer/model.ts#L24)

Keeps `virtualizer` in step with the scroll container in `container` (`ScrollUtils.virtualize` in `@lotexiu/dom`) and returns the rows to render,
re-rendering when the visible range changes. Position each row absolutely at `item.start` inside an element `totalSize` tall.

```ts
function useVirtualizer(virtualizer: Virtualizer, container: RefObject<HTMLElement | null>): TVirtualRows
```

**Exemplo**

```ts
const rows = useMemo(() => new Virtualizer({ count: 50_000, itemSize: 28 }), [])
const containerRef = useRef<HTMLDivElement>(null)
const { items, totalSize } = useVirtualizer(rows, containerRef)
return <div ref={containerRef} style={{ overflow: 'auto', height: 400 }}><div style={{ height: totalSize, position: 'relative' }}>{items.map((item) => <div key={item.index} style={{ position: 'absolute', top: item.start, height: item.size }} />)}</div></div>
```
