import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { stages, playgroundBase, playgroundLessonId } from '../data/pocockPlayground'
import { pocockFieldGuide } from '../data/pocockFieldGuide'
import './PocockPlayground.css'

const fixtures = [
  { path: 'Backend', group: 'General', body: 'Retry later' },
  { path: 'Backend', group: 'Delivery', body: 'Set a retry budget' },
  { path: 'Backend', group: 'Databases', body: 'Compare indexes' },
  { path: 'AI', group: 'General', body: 'Retry model requests' },
]

const matchers = [
  { label: 'Compare the original strings', code: 'note.path === path && note.body.includes(query)', match: (note: typeof fixtures[number], query: string) => note.path === 'Backend' && note.body.includes(query) },
  { label: 'Normalize across all paths', code: 'note.body.toLowerCase().includes(query.trim().toLowerCase())', match: (note: typeof fixtures[number], query: string) => note.body.toLowerCase().includes(query.trim().toLowerCase()) },
  { label: 'Scope to the path, then normalize', code: 'note.path === path && note.body.toLowerCase().includes(query.trim().toLowerCase())', match: (note: typeof fixtures[number], query: string) => note.path === 'Backend' && note.body.toLowerCase().includes(query.trim().toLowerCase()) },
]

function NotesPrototype({ onReady }: { onReady: () => void }) {
  const [query, setQuery] = useState('')
  const [found, setFound] = useState(false)
  const visible = fixtures.filter(note => matchers[2].match(note, query))
  function change(value: string) {
    setQuery(value)
    if (value.trim().toLowerCase() === 'retry') setFound(true)
    if (found && !value.trim()) onReady()
  }
  return <fieldset><legend>Notes prototype · Backend path</legend>
    <label>Find a note<input type="search" value={query} placeholder="Try retry" onChange={event => change(event.target.value)} /></label>
    <button type="button" disabled={!query} onClick={() => change('')}>Clear search</button>
    <p role="status">{visible.length} matching notes</p>
    <ul>{visible.map(note => <li key={note.body}><strong>{note.group}</strong> · {note.body}</li>)}</ul>
    {found && query && <p>Now clear the search to check that all three notes return.</p>}
  </fieldset>
}

const cases = [
  { title: 'Mixed case and whitespace', query: ' RETRY ', expected: ['Retry later', 'Set a retry budget'] },
  { title: 'Other paths excluded', query: 'model', expected: [] },
  { title: 'No matching text', query: 'zzz', expected: [] },
  { title: 'Clear restores original order', query: '', expected: fixtures.slice(0, 3).map(note => note.body) },
]

function MatcherBench({ onReady }: { onReady: () => void }) {
  const [candidate, setCandidate] = useState(0)
  const [run, setRun] = useState<number | null>(null)
  const [seenRed, setSeenRed] = useState(false)
  const check = (idx: number) => cases.map(test => {
    const actual = fixtures.filter(note => matchers[idx].match(note, test.query)).map(note => note.body)
    return { ...test, actual, passed: JSON.stringify(actual) === JSON.stringify(test.expected) }
  })
  function execute() {
    setRun(candidate)
    if (check(candidate).some(test => !test.passed)) setSeenRed(true)
    else if (seenRed) onReady()
  }
  return <fieldset><legend>Behavioral test bench</legend>
    <label>Candidate implementation<select value={candidate} onChange={event => { setCandidate(Number(event.target.value)); setRun(null) }}>
      {matchers.map((matcher, index) => <option key={matcher.label} value={index}>{matcher.label}</option>)}
    </select></label>
    <pre>{matchers[candidate].code}</pre>
    <button type="button" onClick={execute}>Run four tests</button>
    {run !== null && <div aria-live="polite"><ul>{check(run).map(test => <li key={test.title}><strong>{test.passed ? 'Pass' : 'Fail'}</strong> · {test.title}
      {!test.passed && <p>Expected {test.expected.join(', ') || 'no notes'}. Received {test.actual.join(', ') || 'no notes'}.</p>}</li>)}</ul>
      {!seenRed && <p>Try a failing candidate, inspect the difference, then rerun the passing design.</p>}
    </div>}
  </fieldset>
}

const rollout = [
  { label: 'Preview', data: 'Candidate A passed the desktop suite. Previous build is healthy.', action: 'Start candidate A canary' },
  { label: 'Canary A', data: '8 failures / 100 lookups (8%). Zero lost notes. The stop threshold is 2%.', action: 'Roll back candidate A' },
  { label: 'Previous build restored', data: 'Stable traffic recovered. On a narrow screen with the keyboard open, the clear action sits outside the visible area.', action: 'Test the corrected mobile layout' },
  { label: 'Preview B', data: 'Candidate B keeps Clear reachable. On the phone fixture, filter, clear and reopen all pass.', action: 'Start candidate B canary' },
  { label: 'Canary B', data: 'Full sample window complete. 1 failure / 200 lookups (0.5%), zero lost notes.', action: 'Expand candidate B to all traffic' },
  { label: 'Production B', data: '4 failures / 1,000 lookups (0.4%). Zero lost notes. The full-release window is healthy.', action: 'Verify production results' },
  { label: 'Verified', data: 'Candidate B is serving all simulated traffic. The release record includes both canaries, the rollback and the final smoke check.', action: '' },
]

function ReleaseConsole({ onReady }: { onReady: () => void }) {
  const [position, setPosition] = useState(0)
  const [warning, setWarning] = useState('')
  const state = rollout[position]
  return <fieldset><legend>Release console · Simulation</legend>
    <div aria-live="polite"><strong>{state.label}</strong><p>{state.data}</p></div>
    {state.action && <button type="button" onClick={() => {
      setWarning('')
      setPosition(position + 1)
      if (position + 1 === rollout.length - 1) onReady()
    }}>{state.action}</button>}
    {position === 1 && <button type="button" onClick={() => setWarning('Expansion blocked. Eight failures exceed the two allowed in this window. Restore the previous build and investigate.')}>Expand candidate A</button>}
    {warning && <p role="status">{warning}</p>}
  </fieldset>
}

export default function PocockPlayground({ id }: { id: string }) {
  const progress = useProgress()
  const index = stages.findIndex(stage => playgroundLessonId(stage.id) === id)
  const stage = stages[index]
  const [answer, setAnswer] = useState<number | null>(null)
  const [labReady, setLabReady] = useState(false)
  const [showJournal, setShowJournal] = useState(false)
  const [notice, setNotice] = useState('')
  const [prompt, setPrompt] = useState('/' + stage.skill + ' ' + stage.prompt)
  const complete = (stageId: string) => progress.readLessons.includes(playgroundLessonId(stageId))
  const done = complete(stage.id)
  const finished = stages.filter(item => complete(item.id))
  const next = stages[index + 1] ?? stages.find(item => !complete(item.id))
  const chosen = answer === null ? undefined : stage.options[answer]
  const fieldGuide = pocockFieldGuide.find(node => node.sections.some(section => section.title === '/' + stage.skill))
  const journal = finished.map(item => '## ' + item.artifact + '\n\n' + item.output).join('\n\n')
  function download() {
    const url = URL.createObjectURL(new Blob(['# Atlas notes filter · Simulated release journal\n\n' + journal], { type: 'text/markdown' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'atlas-release-journal.md'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <article className="pocock-play">
    <Link to="/matt-pocock-skills?topic=playground">← Matt Pocock’s Engineering Skills</Link>
    <header><p>Idea to production · {stage.phase}</p><h1>{stage.title}</h1>
      <p>Stage {index + 1} of {stages.length}</p>
    </header>
    <nav aria-label="Playground stages">{stages.map((item, i) => <Link key={item.id}
      to={playgroundBase + '/' + playgroundLessonId(item.id)} aria-current={item.id === stage.id ? 'step' : undefined}
      aria-label={item.title + (complete(item.id) ? ', complete' : '')} title={item.title}>
      {complete(item.id) ? '✓' : i + 1}</Link>)}</nav>
    <p>{stage.brief}</p>
    <pre className="play-evidence">{stage.evidence}</pre>
    <details><summary>Use /{stage.skill} in your repo</summary>
      <label>Prompt to adapt<textarea value={prompt} rows={4} onChange={event => setPrompt(event.target.value)} /></label>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(prompt); setNotice('Prompt copied.') }
        catch { setNotice('Select the prompt text to copy it manually.') }
      }}>Copy prompt</button> <span role="status">{notice}</span>
      {fieldGuide && <p><Link to={'/matt-pocock-skills/' + fieldGuide.id + '/pocock-' + stage.skill + '-guide/pocock-' + stage.skill}>Read the /{stage.skill} example</Link></p>}
    </details>
    {stage.exercise === 'prototype' && <NotesPrototype onReady={() => setLabReady(true)} />}
    {stage.exercise === 'tests' && <MatcherBench onReady={() => setLabReady(true)} />}
    {stage.exercise === 'release' && <ReleaseConsole onReady={() => setLabReady(true)} />}
    <fieldset><legend>{stage.question}</legend>
      {stage.options.map((option, i) => <button type="button" key={option.action} aria-pressed={answer === i} onClick={() => setAnswer(i)}>{option.action}</button>)}
      {chosen && <p role="status">{chosen.feedback}</p>}
    </fieldset>
    {chosen?.advances && !done && <div>
      {stage.exercise && !labReady && <p>Complete the exercise above to record this stage.</p>}
      <button className="play-primary" type="button" disabled={!!stage.exercise && !labReady} onClick={() => progress.markLessonRead(id, 4)}>Record {stage.artifact.toLowerCase()}</button>
    </div>}
    {done && <section className="play-artifact"><h2>{stage.artifact}</h2><p>{stage.output}</p>
      {next && <Link to={playgroundBase + '/' + playgroundLessonId(next.id)}>Continue · {next.title} →</Link>}
    </section>}
    <section><button type="button" aria-expanded={showJournal} onClick={() => setShowJournal(!showJournal)}>Release journal · {finished.length}/{stages.length} records</button>
      {showJournal && <div>{finished.length ? <><p>Your completed stages form this simulated release record.</p>
        <button type="button" onClick={download}>Download journal (.md)</button>
        {finished.map(item => <section key={item.id}><h3>{item.artifact}</h3><p>{item.output}</p></section>)}</> : <p>Complete a stage to add its first record.</p>}</div>}
    </section>
  </article>
}
