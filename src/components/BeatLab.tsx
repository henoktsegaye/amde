import { useEffect, useRef, useState } from 'react'
import { makeGrid, patterns, voices, type Voice, type Preset } from '../data/beats'
import './BeatLab.css'

const counts = Array.from({length: 16}, (_, i) => ['1 2 3 4'.split(' ')[i >> 2], 'e', '&', 'a'][i % 4])
const lead = ['E','E','E','E','G','G','A','A','G','G','E','E','D','D','C','C']
const pitches: Record<string, number> = { C: 523.25, D: 587.33, E: 659.25, G: 784, A: 880 }

function instrument(ctx: AudioContext) {
  const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .2), ctx.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  return (voice: Voice, step: number, time: number, unit: number) => {
    function envelope(level: number, length: number) {
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, time)
      gain.gain.linearRampToValueAtTime(level, time + .005)
      gain.gain.exponentialRampToValueAtTime(.0001, time + length)
      gain.connect(ctx.destination)
      return gain
    }
    function tone(hz: number, level: number, length: number, end = hz) {
      const osc = ctx.createOscillator()
      osc.type = voice === 'Bass' || voice === 'Lead' ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(hz, time)
      osc.frequency.exponentialRampToValueAtTime(end, time + .085)
      osc.connect(envelope(level, length))
      osc.start(time)
      osc.stop(time + length)
    }
    if (voice === 'Kick') tone(165, .39, .36, 49)
    if (voice === 'Bass') tone(65.41, .21, unit * 3)
    if (voice === 'Keys') for (const hz of [261.63, 329.63, 392]) tone(hz, .052, unit * 9)
    if (voice === 'Lead') tone(pitches[lead[step]], .09, unit * 3)
    if (voice === 'Hat' || voice === 'Snare') {
      const hat = voice === 'Hat'
      if (!hat) tone(190, .13, .16, 145)
      const source = ctx.createBufferSource()
      source.buffer = noise
      const filter = ctx.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = hat ? 6500 : 1150
      source.connect(filter).connect(envelope(hat ? (step % 4 ? .085 : .14) : .24, hat ? .065 : .19))
      source.start(time)
    }
  }
}

export function BeatLab({initial}: {initial: Preset}) {
  const [preset, setPreset] = useState(initial)
  const [grid, setGrid] = useState(() => makeGrid(initial))
  const [muted, setMuted] = useState<Voice[]>([])
  const [tempo, setTempo] = useState(96)
  const [swing, setSwing] = useState(50)
  const [cursor, setCursor] = useState(-1)
  const [error, setError] = useState(false)
  const controls = useRef({grid, muted, tempo, swing})
  const player = useRef<(() => void) | null>(null)
  useEffect(() => { controls.current = {grid, muted, tempo, swing} }, [grid, muted, tempo, swing])
  useEffect(() => () => player.current?.(), [])

  function toggle() {
    if (player.current) {
      player.current()
      setCursor(-1)
      return
    }
    setError(false)
    try {
      const ctx = new AudioContext()
      const hit = instrument(ctx)
      let next = ctx.currentTime + .04
      let step = 0
      const queue: {time: number; index: number}[] = []
      const timer = window.setInterval(() => {
        const {grid, muted, tempo, swing} = controls.current
        const now = ctx.currentTime
        if (next < now) next = now + .01
        while (next < now + .1) {
          const unit = 15 / tempo
          voices.forEach((voice, i) => {
            if (grid[i][step] && !muted.includes(voice)) hit(voice, step, next, unit)
          })
          queue.push({time: next, index: step})
          next += unit * (step % 2 ? 100 - swing : swing) / 50
          step = (step + 1) % 16
        }
        while (queue.length && queue[0].time <= now) setCursor(queue.shift()!.index)
      }, 20)
      const stop = () => {
        clearInterval(timer)
        void ctx.close()
        player.current = null
      }
      player.current = stop
      setCursor(0)
      void ctx.resume().catch(() => {
        if (player.current === stop) { stop(); setCursor(-1); setError(true) }
      })
    } catch { setError(true) }
  }

  function reset(name: Preset) {
    setPreset(name)
    setGrid(makeGrid(name))
    setMuted([])
    setTempo(96)
    setSwing(50)
  }

  return <section className="beatLab" aria-label="One-bar studio">
    <div className="beatTools">
      <button className="beatPlay" onClick={toggle}>{cursor < 0 ? '▶ Play' : '■ Stop'}</button>
      <select aria-label="Pattern" value={preset} onChange={e => reset(e.target.value as Preset)}>
        {Object.keys(patterns).map(name => <option key={name}>{name}</option>)}
      </select>
      <button onClick={() => reset(preset)}>Reset</button>
    </div>
    {error && <p role="alert">Audio unavailable. Try opening this lesson in a browser with Web Audio enabled.</p>}
    <div className="beatScroll"><div className="beatGrid">
      <span>Count</span>{counts.map((count, i) => <span key={i} className={i === cursor ? 'current' : ''}>{count}</span>)}
      {voices.map((voice, row) => <div className="beatRow" key={voice}>
        <button aria-label={'Mute ' + voice} aria-pressed={muted.includes(voice)}
          onClick={() => setMuted(muted.includes(voice) ? muted.filter(v => v !== voice) : [...muted, voice])}>{voice}</button>
        {grid[row].map((on, i) => <button key={i} aria-pressed={on} aria-label={voice + ' step ' + (i + 1)}
          className={i === cursor ? 'current' : ''}
          onClick={() => setGrid(grid.map((line, r) => r === row ? line.map((v, j) => i === j ? !v : v) : line))}>
          {on ? (voice === 'Lead' ? lead[i] : voice === 'Bass' ? 'C' : '•') : ''}
        </button>)}
      </div>)}
    </div></div>
    <div className="beatTools">
      <label>{tempo} BPM<input type="range" min="65" max="145" value={tempo} onChange={e => setTempo(+e.target.value)} /></label>
      <label>Swing {swing}%<input type="range" min="50" max="68" value={swing} onChange={e => setSwing(+e.target.value)} /></label>
    </div>
    <p>Tap a name to mute. Tap a step to add or remove a hit. Keys play C major. Pitches are fixed. Switching patterns or leaving this screen resets edits.</p>
  </section>
}
