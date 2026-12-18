import { useState } from 'react'
import { clock, timeDigits } from './model'
import './flip.css'

function Digit({ value }: { value: string }) {
  const [face, setFace] = useState({ current: value, previous: value })
  if (face.current !== value) setFace({ current: value, previous: face.current })

  return <span className="flip-digit">
    <span className="flip-half top"><b>{value}</b></span>
    <span className="flip-half bottom"><b>{value}</b></span>
    {face.previous !== value && <span className="flip-motion" key={value}>
      <span className="flip-half bottom hold"><b>{face.previous}</b></span>
      <span className="flip-half top outgoing"><b>{face.previous}</b></span>
      <span className="flip-half bottom incoming"><b>{value}</b></span>
    </span>}
  </span>
}

type Props = { date: Date } | { seconds: number }

export function FlipClock(props: Props) {
  const timer = 'seconds' in props
  const parts = timer ? clock(props.seconds).split(':') : timeDigits(props.date)
  const time = parts.join(':')
  const digits = parts.map((part, i) => (
    <span key={i} className="flip-pair" aria-hidden="true">
      <Digit value={part[0]} />
      <Digit value={part[1]} />
    </span>
  ))
  if (timer) return <div className="flip-clock" role="timer" aria-label={time + ' remaining'}>{digits}</div>
  return <time className="flip-clock" dateTime={time} aria-label={time}>{digits}</time>
}
