# `window-frame`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`TWindowFrameProps`](#twindowframeprops) | tipo | The props of each part of a window. |
| [`useWindowFrame`](#usewindowframe) | função | Lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in `@lotexiu/dom`) and returns the props of each part, re-rendering when they change. Render the title bar and the eight handles with their props; read the geometry with `useReactive(frame.frame)`. |

---

## `TWindowFrameProps`

tipo · [src/window-frame/model.ts:10](../../src/window-frame/model.ts#L10)

The props of each part of a window.

```ts
type TWindowFrameProps = { … }
```

### Propriedades

#### `readonly root: TReactProps`

For the element that is the window.

#### `readonly titlebar: TReactProps`

For the bar that moves it.

#### `readonly title: TReactProps`

For the title text.

#### `readonly handles: Readonly<Record<TResizeDirection, TReactProps>>`

For each edge or corner that resizes it.

---

## `useWindowFrame`

função · [src/window-frame/model.ts:32](../../src/window-frame/model.ts#L32)

Lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in `@lotexiu/dom`) and returns the
props of each part, re-rendering when they change. Render the title bar and the eight handles with their props; read the geometry with `useReactive(frame.frame)`.

```ts
function useWindowFrame(frame: WindowFrame, root: RefObject<HTMLElement | null>): TWindowFrameProps
```

**Exemplo**

```ts
const frame = useMemo(() => new WindowFrame({ bounds }), [])
const rootRef = useRef<HTMLElement>(null)
const parts = useWindowFrame(frame, rootRef)
return <section ref={rootRef} {...parts.root}><header {...parts.titlebar}><span {...parts.title}>Notes</span></header>{DIRECTIONS.map((direction) => <i key={direction} {...parts.handles[direction]} />)}</section>
```
