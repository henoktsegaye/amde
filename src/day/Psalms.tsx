import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Bookmark, ChevronLeft, ChevronRight, CalendarDays, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPassage, reading, versesFrom, type Verse } from './model'
import { useDay } from './useDay'
import { psalm23 } from './psalm23'

const numbers = Array.from({ length: 150 }, (_, i) => i + 1)
function cached(n: number): Verse[] | null {
  if (n === 23) return psalm23
  try {
    const value = JSON.parse(localStorage.getItem('amde:psalm:amh:' + n) ?? 'null')
    if (Array.isArray(value) && value.length) return value
  } catch { /* The reader can still work online. */ }
  return null
}

function CopyBar({ n, verses, clear }: { n: number; verses: Verse[]; clear: () => void }) {
  const [copied, setCopied] = useState('')
  const fallback = useRef<HTMLDialogElement>(null)
  const passage = formatPassage(n, verses)
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(''), 2200)
    return () => clearTimeout(id)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(passage)
      setCopied(passage)
    } catch {
      fallback.current?.showModal()
      fallback.current?.querySelector('textarea')?.select()
    }
  }
  return <div className="verse-actions">
    <button aria-label="Clear selection" onClick={clear}><X size={18}/></button>
    <span>{verses.length} selected</span>
    <button className="copy-verses" onClick={copy} aria-live="polite">
      {copied === passage ? <><Check size={17}/>Copied</> : <><Copy size={17}/>Copy</>}
    </button>
    <dialog ref={fallback} aria-label="Copy selected verses">
      <div className="dialog-heading"><h2>Copy verses</h2>
        <button aria-label="Close" onClick={() => fallback.current?.close()}><X size={18}/></button>
      </div>
      <p>Automatic copying is unavailable. Use your device’s Copy command on the selected text.</p>
      <textarea lang="am" aria-label="Selected verses" readOnly value={passage} onFocus={e => e.target.select()} />
    </dialog>
  </div>
}

function Chapter({ n, picked, toggle }: { n: number; picked: Verse[]; toggle: (verse: Verse) => void }) {
  const { data: { bookmarks }, update } = useDay()
  const [verses, setVerses] = useState(() => cached(n))
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    if (verses) return
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)
    let active = true
    async function load() {
      try {
        const response = await fetch('https://bible.helloao.org/api/amh_amh/PSA/' + n + '.json', { signal: controller.signal })
        if (!response.ok) throw Error()
        const list = versesFrom((await response.json()).chapter.content)
        if (!list.length) throw Error()
        if (!active) return
        setVerses(list)
        try { localStorage.setItem('amde:psalm:amh:' + n, JSON.stringify(list)) } catch { /* Online only. */ }
      } catch { if (active) setFailed(true) }
      finally { clearTimeout(timeout) }
    }
    void load()
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [n, attempt, verses])
  if (failed) return <p role="alert">Couldn’t load Psalm {n}. Check your connection or open Psalm 23 offline. <button onClick={() => { setFailed(false); retry(attempt + 1) }}>Retry</button></p>
  if (!verses) return <p role="status">Loading Psalm {n}…</p>
  return <div className="day-verses" lang="am">
    <h1>መዝሙር {n}</h1>
    <div className="verse-hint" lang="en">Tap verses to select and copy</div>
    {verses.map(v => {
      const id = n + ':' + v.number
      const active = picked.some(item => item.number === v.number)
      return <p key={id}>
        <button className="verse-text" aria-pressed={active} onClick={e => {
          if (e.detail && window.getSelection()?.type === 'Range') return
          toggle(v)
        }}>
          <sup>{v.number}</sup><span>{v.text}</span>
        </button>
        <button aria-label={'Bookmark Psalm ' + id} aria-pressed={!!bookmarks[id]} onClick={() => {
          const next = { ...bookmarks }
          if (next[id]) delete next[id]
          else next[id] = v.text
          update({ bookmarks: next })
        }}><Bookmark size={17} fill={bookmarks[id] ? 'currentColor' : 'none'} /></button>
      </p>
    })}
  </div>
}

export function Psalms({ today }: { today: string }) {
  const { data, update } = useDay()
  const [picked, setPicked] = useState<Verse[]>([])
  function toggle(verse: Verse) {
    setPicked(prev => prev.some(v => v.number === verse.number)
      ? prev.filter(v => v.number !== verse.number)
      : [...prev, verse])
  }
  const plan = data.plan ?? { start: today, first: 23, count: 1 }
  const { chapters, day } = reading(plan, today)
  const [selected, setSelected] = useState<number>()
  const reader = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDialogElement>(null)
  const [saved, showSaved] = useState(false)
  function select(value?: number) {
    setPicked([])
    setSelected(value)
    panel.current?.close()
    reader.current?.scrollTo(0, 0)
  }
  const n = selected ?? chapters[0]
  const read = data.read[today] ?? []
  const done = read.includes(n)
  const next = chapters.find(c => !read.includes(c))
  const savedCount = Object.keys(data.bookmarks).length
  return <section className="psalm-reader">
    <header className="reader-tools">
      <button onClick={() => { showSaved(false); panel.current?.showModal() }}><CalendarDays size={18}/>Day {day}</button>
      <div>
        <button disabled={n === 1} aria-label="Previous Psalm" onClick={() => select(n - 1)}><ChevronLeft size={18}/></button>
        <select aria-label="Psalm" value={n} onChange={e => select(Number(e.target.value))}>{numbers.map(i => <option key={i} value={i}>Psalm {i}</option>)}</select>
        <button disabled={n === 150} aria-label="Next Psalm" onClick={() => select(n + 1)}><ChevronRight size={18}/></button>
      </div>
      <button aria-label="Saved verses" onClick={() => { showSaved(true); panel.current?.showModal() }}><Bookmark size={18}/>{savedCount}</button>
    </header>
    <article ref={reader} className="reading-scroll">
      <div className="reading-column">
        <Chapter key={n} n={n} picked={picked} toggle={toggle} />
        <div className="reader-end">
          <button onClick={() => update({ plan, read: { ...data.read, [today]: done ? read.filter(c => c !== n) : [...read, n] } })}>
            {done ? 'Read today ✓ · Undo' : 'Mark as read'}
          </button>
          {next && next !== n ? <button onClick={() => select(next)}>Read Psalm {next} →</button> : <Link to="/my-day/focus">Continue to Focus →</Link>}
        </div>
        <small>Amharic Psalms · MyDay and <a href="https://bible.helloao.org/" target="_blank" rel="noreferrer">HelloAO</a></small>
      </div>
    </article>
    {!!picked.length && <CopyBar n={n} verses={picked} clear={() => setPicked([])} />}
    <dialog ref={panel} className="reader-panel" aria-label={saved ? 'Saved verses' : 'Reading plan'}>
      <div className="dialog-heading"><h2>{saved ? 'Saved verses' : 'Reading plan'}</h2>
        <button aria-label="Close" onClick={() => panel.current?.close()}><X size={20}/></button>
      </div>
      {saved ? <>
        {!savedCount && <p>Tap the bookmark beside a verse to save it here.</p>}
        {Object.entries(data.bookmarks).map(([id,text]) =>
          <button className="saved-passage" key={id} onClick={() => select(Number(id.split(':')[0]))}>
            <strong>Psalm {id}</strong><span lang="am">{text}</span>
          </button>)}
      </> : <>
        <div className="today-chapters">Today {chapters.map(c => <button key={c} aria-pressed={c === n} onClick={() => select(c)}>Psalm {c}{read.includes(c) && ' ✓'}</button>)}</div>
        <form onSubmit={e => {
          e.preventDefault()
          const fields = new FormData(e.currentTarget)
          update({ plan: { first: Number(fields.get('first')), count: Number(fields.get('count')), start: today } })
          select()
        }}>
          <label>Start at<select name="first" defaultValue={chapters[0]}>{numbers.map(i => <option key={i}>{i}</option>)}</select></label>
          <label>Per day<select name="count" defaultValue={plan.count}>{numbers.slice(0,5).map(i => <option key={i}>{i}</option>)}</select></label>
          <button>Start today</button>
        </form>
      </>}
    </dialog>
  </section>
}
