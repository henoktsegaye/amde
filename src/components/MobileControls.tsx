import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { buttonSize, placeButton, type Point } from '../lib/floatingPosition'
import './MobileControls.css'

type Control = 'nav' | 'notes'
type Positions = Record<Control, Point>
const defaults: Positions = { nav: { x: 0, y: 1 }, notes: { x: 1, y: 1 } }
const storageKey = 'amde_mobile_controls'

function readPositions(): Positions {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if ([saved?.nav, saved?.notes].every(p => Number.isFinite(p?.x) && Number.isFinite(p?.y))) return saved
  } catch { /* Storage is optional. */ }
  return defaults
}

type Controls = {
  layer: HTMLDivElement
  points: Positions
  move: (control: Control, point: Point, save: boolean) => void
}
const Context = createContext<Controls | null | undefined>(undefined)

export function MobileControls({ children, collapsed }: { children: ReactNode; collapsed: boolean }) {
  const layer = useRef<HTMLDivElement>(null)
  const [area, setArea] = useState<{ element: HTMLDivElement; limit: Point }>()
  const [positions, setPositions] = useState(readPositions)
  const [hasNotes, setHasNotes] = useState(false)

  useLayoutEffect(() => {
    const element = layer.current!
    function measure() {
      setArea({
        element,
        limit: {
          x: Math.max(0, element.clientWidth - buttonSize),
          y: Math.max(0, element.clientHeight - buttonSize),
        },
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function controls(element: HTMLDivElement, bounds: Point): Controls {
    const fromRatio = (p: Point) => ({ x: p.x * bounds.x, y: p.y * bounds.y })
    const nav = placeButton(fromRatio(positions.nav), bounds)
    const notes = placeButton(fromRatio(positions.notes), bounds, collapsed ? nav : undefined)
    function move(control: Control, point: Point, save: boolean) {
      const other = control === 'nav' ? notes : nav
      const placed = placeButton(point, bounds, collapsed && hasNotes ? other : undefined)
      const next = { ...positions, [control]: { x: placed.x / (bounds.x || 1), y: placed.y / (bounds.y || 1) } }
      setPositions(next)
      if (save) {
        try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep the session position. */ }
      }
    }
    return { layer: element, points: { nav, notes }, move }
  }

  return (
    <NotesPresence.Provider value={setHasNotes}>
      <Context.Provider value={area ? controls(area.element, area.limit) : null}>
        {children}
        <div className="mobile-controls" ref={layer} />
      </Context.Provider>
    </NotesPresence.Provider>
  )
}

const NotesPresence = createContext<(visible: boolean) => void>(() => {})

type Props = ComponentPropsWithoutRef<'button'> & { control: Control }

export function FloatingButton({ control, onClick, children, ...props }: Props) {
  const controls = useContext(Context)
  const setHasNotes = useContext(NotesPresence)
  const drag = useRef<{ start: Point; origin: Point; moved: boolean; id: number } | null>(null)
  const suppressClick = useRef(false)
  useLayoutEffect(() => {
    if (control !== 'notes') return
    setHasNotes(true)
    return () => setHasNotes(false)
  }, [control, setHasNotes])

  if (controls === undefined) return <button {...props} onClick={onClick}>{children}</button>
  if (!controls) return null
  const position = controls.points[control]
  function update(event: React.PointerEvent<HTMLButtonElement>, save: boolean) {
    const held = drag.current
    if (!held || held.id !== event.pointerId) return
    const dx = event.clientX - held.start.x
    const dy = event.clientY - held.start.y
    if (!held.moved && Math.hypot(dx, dy) < 6) return
    held.moved = true
    suppressClick.current = true
    controls?.move(control, { x: held.origin.x + dx, y: held.origin.y + dy }, save)
  }

  return createPortal(
    <button {...props} className="mobile-fab" data-control={control}
      aria-description="Drag or use arrow keys to move. Press Home to reset."
      style={{ left: position.x, top: position.y, width: buttonSize, height: buttonSize }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        suppressClick.current = false
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { start: { x: event.clientX, y: event.clientY }, origin: position, id: event.pointerId, moved: false }
      }}
      onPointerMove={event => update(event, false)}
      onPointerUp={event => { update(event, true); drag.current = null }}
      onPointerCancel={() => { drag.current = null }}
      onClick={event => {
        if (suppressClick.current && event.detail) event.preventDefault()
        else onClick?.(event)
      }}
      onKeyDown={event => {
        if (event.key === 'Home') {
          event.preventDefault()
          controls.move(control, { x: control === 'nav' ? 0 : Infinity, y: Infinity }, true)
          return
        }
        const delta = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key]
        if (!delta) return
        event.preventDefault()
        controls.move(control, { x: position.x + delta[0], y: position.y + delta[1] }, true)
      }}
    >{children}</button>,
    controls.layer,
  )
}
