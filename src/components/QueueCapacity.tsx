import { useState } from 'react'

export function QueueCapacity() {
  const [arrivals, setArrivals] = useState(120)
  const [workers, setWorkers] = useState(3)
  const capacity = workers * 30
  const backlog = Math.max(0, (arrivals - capacity) * 10)
  const drainTime = Math.ceil(backlog / capacity)

  return (
    <section aria-label="Queue capacity experiment" style={{ display: 'grid', gap: 10 }}>
      <strong>Model a ten-minute burst</strong>
      <p style={{ margin: 0 }}>Start with an empty queue. Each worker finishes 30 jobs per minute. After ten minutes, arrivals stop.</p>
      <label style={{ display: 'grid' }}>
        Incoming jobs per minute · {arrivals}
        <input type="range" min={0} max={240} step={10} value={arrivals}
          onChange={(event) => setArrivals(event.currentTarget.valueAsNumber)} />
      </label>
      <label style={{ display: 'grid' }}>
        Workers · {workers}
        <input type="range" min={1} max={8} value={workers}
          onChange={(event) => setWorkers(event.currentTarget.valueAsNumber)} />
      </label>
      <output>
        Capacity is {capacity} jobs per minute. After the burst, {backlog} jobs remain.
        {' '}{backlog > 0 ? `Allow ${drainTime} more full minute${drainTime === 1 ? '' : 's'} to finish them, rounding up.` : 'The workers keep up with arrivals.'}
      </output>
    </section>
  )
}
