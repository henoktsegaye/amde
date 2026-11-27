import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { WalkthroughBlock } from '../data/content'

export function LessonWalkthrough({ label, frames }: WalkthroughBlock) {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const frame = frames[selected]

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % frames.length; break
      case 'ArrowLeft': next = (index + frames.length - 1) % frames.length; break
      case 'Home': next = 0; break
      case 'End': next = frames.length - 1; break
      default: return
    }
    event.preventDefault()
    setSelected(next)
    buttons.current[next]?.focus()
  }

  return (
    <div style={{ padding: 16, borderRadius: 16, background: '#F5F5F7' }}>
      <strong id={id}>{label}</strong>
      <div role="tablist" aria-labelledby={id} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBlock: 12 }}>
        {frames.map((step, index) => (
          <button
            type="button" role="tab" key={step.title} id={`${id}-tab-${index}`}
            aria-selected={selected === index} aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            ref={(node) => { buttons.current[index] = node }}
            onClick={() => setSelected(index)} onKeyDown={(event) => navigate(event, index)}
            style={{
              borderRadius: 8, padding: '8px 10px', cursor: 'pointer',
              background: selected === index ? '#6A5AE0' : '#fff',
              color: selected === index ? '#fff' : '#3F3F46',
            }}
          >
            {step.title}
          </button>
        ))}
      </div>
      {frames.map((step, index) => (
        <div role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`}
          key={step.title} hidden={step !== frame} tabIndex={0} style={{ lineHeight: 1.6 }}>
          {step.body}
        </div>
      ))}
    </div>
  )
}
