# `pan-zoom`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`usePanZoom`](#usepanzoom) | função | Lets the pointer pan `view` and the wheel zoom it, on the viewport element in `viewport` (`GestureUtils.panZoom` in `@lotexiu/dom`), and returns the root part's props. Apply `transform` to the content from `useReactive(view.value)`. |

---

## `usePanZoom`

função · [src/pan-zoom/model.ts:18](../../src/pan-zoom/model.ts#L18)

Lets the pointer pan `view` and the wheel zoom it, on the viewport element in `viewport` (`GestureUtils.panZoom` in `@lotexiu/dom`), and returns
the root part's props. Apply `transform` to the content from `useReactive(view.value)`.

```ts
function usePanZoom(view: PanZoom, viewport: RefObject<HTMLElement | null>): TReactProps
```

**Exemplo**

```ts
const view = useMemo(() => new PanZoom(), [])
const viewportRef = useRef<HTMLDivElement>(null)
const rootProps = usePanZoom(view, viewportRef)
const { x, y, scale } = useReactive(view.value)
return <div ref={viewportRef} {...rootProps} onKeyDown={view.keydown}><img style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, transformOrigin: '0 0' }} /></div>
```
