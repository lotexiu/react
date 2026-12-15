# `drag`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`useDrag`](#usedrag) | função | Lets the pointer move `drag` by grabbing the element in `handle` (`PointerUtils.drag` in `@lotexiu/dom`) and returns the root part's attributes as React props, to spread on the element that moves. `target` is the element that moves when it is not the handle itself (a title bar dragging its window); it is measured when a drag starts. Read the position with `useReactive(drag.value)`. |

---

## `useDrag`

função · [src/drag/model.ts:20](../../src/drag/model.ts#L20)

Lets the pointer move `drag` by grabbing the element in `handle` (`PointerUtils.drag` in `@lotexiu/dom`) and returns the root
part's attributes as React props, to spread on the element that moves. `target` is the element that moves when it is not the
handle itself (a title bar dragging its window); it is measured when a drag starts. Read the position with `useReactive(drag.value)`.

```ts
function useDrag(drag: Drag, handle: RefObject<HTMLElement | null>, options: { target?: RefObject<Element | null>; ignore?: string } = {}): TReactProps
```

**Exemplo**

```ts
const frame = useMemo(() => new Drag({ bounds: viewport }), [])
const frameRef = useRef<HTMLDivElement>(null)
const titleRef = useRef<HTMLDivElement>(null)
const frameProps = useDrag(frame, titleRef, { target: frameRef })
const { x, y } = useReactive(frame.value)
return <div ref={frameRef} {...frameProps} onKeyDown={frame.keydown} style={{ transform: `translate(${x}px, ${y}px)` }}><div ref={titleRef} /></div>
```
