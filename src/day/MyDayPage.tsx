import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Maximize2, Minimize2, Pause, Play, RotateCcw, Settings2, Sunrise, Timer, X } from 'lucide-react'
import { dayKey, modes, reading, remaining } from './model'
import { useDay, useNow } from './useDay'
import { SessionIndicator } from './store'
import { Psalms } from './Psalms'
import { FlipClock } from './FlipClock'
import './experience.css'

const tabs = [
  ['', 'Morning', Sunrise], ['psalms', 'Psalms', BookOpen], ['focus', 'Focus', Timer],
] as const
const ethiopian = new Intl.DateTimeFormat('am-ET-u-ca-ethiopic', { dateStyle: 'full' })
const gregorian = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' })

function Morning({ date, today }: { date: Date; today: string }) {
  const { data, update } = useDay()
  const navigate = useNavigate()
  const started = data.started === today
  const plan = data.plan ?? { start: today, first: 23, count: 1 }
  const { chapters } = reading(plan, today)
  return <section className="morning-scene">
    <div className="morning-face">
      <p>{gregorian.format(date)}</p>
      <FlipClock date={date}/>
      <p lang="am">{ethiopian.format(date)}</p>
      <button className="scene-action" onClick={() => { update({ started: today, plan }); navigate('/my-day/psalms') }}>
        {started ? 'Open Psalms' : 'Start day'} <ArrowRight size={18}/>
      </button>
    </div>
    <footer className="scene-footer">
      <Link to="/my-day/psalms"><BookOpen size={18}/>Psalm{chapters.length > 1 && 's'} {chapters.join(' · ')} {chapters.every(c => data.read[today]?.includes(c)) && '✓'}</Link>
      <Link to="/my-day/focus"><Timer size={18}/>{data.sessions[today] ?? 0} / {data.goal} sessions</Link>
    </footer>
  </section>
}

const playlists = [
  ['Deep Focus', '37i9dQZF1DWZeKCadgRdKQ'], ['Lo-Fi Beats', '37i9dQZF1DWWQRwui0ExPn'],
  ['Brain Food', '37i9dQZF1DXaxeBSqOtPi9'], ['Peaceful Piano', '37i9dQZF1DX4sWSpwq3LiO'],
  ['Chill Hits', '37i9dQZF1DXaRL7xedwhpE'], ['Sleep', '37i9dQZF1DWZd79rJ6a7lp'],
]

function Focus({ today, now }: { today: string; now: number }) {
  const { data, update } = useDay()
  const { durations, mode, end, goal, sessions } = data
  const full = durations[mode] * 60
  const left = remaining(data, now)
  const done = sessions[today] ?? 0
  const [music, choose] = useState(playlists[0][1])
  const settings = useRef<HTMLDialogElement>(null)
  return <section className="focus-scene">
    <div className="focus-modes">{modes.map((name, i) => <button key={name} aria-pressed={mode === i} disabled={!!end} onClick={() => {
      if (i !== mode) update({ mode: i, remaining: durations[i] * 60 })
    }}>{name}</button>)}</div>
    <div className="focus-display">
      <FlipClock seconds={left}/>
      <span role="status">{!left ? 'Session complete ✓' : end ? 'In session' : left === full ? 'Ready' : 'Paused'}</span>
    </div>
    <div className="focus-actions">
      <button className="round-control" aria-label="Timer settings" title="Timer settings" onClick={() => settings.current?.showModal()}><Settings2 size={20}/></button>
      <button className="scene-action" onClick={() => {
        const at = Date.now()
        if (end) {
          if (at < end) update({ remaining: remaining(data, at), end: 0 })
        } else update({ remaining: left || full, end: at + (left || full) * 1000 })
      }}>{end ? <Pause size={17}/> : <Play size={17}/>} {end ? 'Pause' : left && left !== full ? 'Resume' : 'Start timer'}</button>
      <button className="round-control" aria-label="Reset" title="Reset" onClick={() => update({ end: 0, remaining: full })}><RotateCcw size={18}/></button>
    </div>
    <footer className="scene-footer">
      <span>{done} / {goal} focus sessions {done >= goal && '✓'}</span>
      <Link to="/">Go to lessons <ArrowRight size={16}/></Link>
    </footer>
    <dialog className="session-settings" ref={settings} aria-label="Timer settings">
      <div className="dialog-heading"><h2>Timer settings</h2><button aria-label="Close" onClick={() => settings.current?.close()}><X size={20}/></button></div>
      <label>Minutes<select value={durations[mode]} disabled={!!end} onChange={e => {
        const mins = Number(e.target.value)
        update({ durations: durations.map((d,i) => i === mode ? mins : d), remaining: mins * 60 })
      }}>{[1, ...Array.from({ length: 18 }, (_, i) => (i+1)*5)].map(i => <option key={i}>{i}</option>)}</select></label>
      <label>Daily goal<select value={goal} onChange={e => update({ goal: Number(e.target.value) })}>{Array.from({ length: 12 }, (_, i) => <option key={i}>{i+1}</option>)}</select></label>
      <label>Playlist<select aria-label="Music" value={music} onChange={e => choose(e.target.value)}>{playlists.map(([name,id]) => <option key={id} value={id}>{name}</option>)}</select></label>
      <a href={'https://open.spotify.com/playlist/' + music} target="_blank" rel="noreferrer">Open Spotify ↗</a>
    </dialog>
  </section>
}

export default function MyDayPage() {
  const { section = '' } = useParams()
  const { failed } = useDay()
  const [immersive, setImmersive] = useState(false)
  const now = useNow()
  const current = new Date(now)
  const today = dayKey(current)
  if (!tabs.some(([id]) => id === section)) return <Navigate replace to="/my-day" />
  return <div className="day-world" data-immersive={immersive}>
    <Link className="day-home" to="/" aria-label="Back to Learn"><ArrowLeft size={18}/><span>Learn</span></Link>
    <nav className="day-rail" aria-label="My Day">
      {tabs.map(([id, name, Icon]) =>
        <Link key={id} to={id ? '/my-day/'+id : '/my-day'} aria-current={id === section ? 'page' : undefined}>
          <Icon size={21} strokeWidth={1.7}/>{name}
        </Link>)}
    </nav>
    {section !== 'focus' && <SessionIndicator />}
    <button className="day-expand round-control" aria-label={immersive ? 'Show navigation' : 'Hide navigation'}
      title={immersive ? 'Show navigation' : 'Hide navigation'} onClick={() => setImmersive(!immersive)}>
      {immersive ? <Minimize2 size={18}/> : <Maximize2 size={18}/>}
    </button>
    <main key={section} className="day-stage" aria-label={section || 'Morning'}>
      {failed && <p className="day-warning" role="alert">Storage unavailable. Changes will only last this session.</p>}
      {section === 'psalms' ? <Psalms key={today} today={today}/> :
        section === 'focus' ? <Focus today={today} now={now}/> : <Morning date={current} today={today}/>}
    </main>
  </div>
}
