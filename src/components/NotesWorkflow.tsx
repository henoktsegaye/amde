import { useState } from 'react'
import { useAuthUser } from '../context/AuthContext'
import { traceWorkflow, type WorkflowDecision } from '../data/notesWorkflow'
import { CodeExercise } from './CodeExercise'

export function NotesWorkflow() {
  const user = useAuthUser()
  const storageKey = 'atlas.notes-workflow.v1.' + (user?.id ?? 'local')
  return <Project key={storageKey} storageKey={storageKey} />
}

function Project({ storageKey }: { storageKey: string }) {
  const [history, setHistory] = useState<WorkflowDecision[]>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? '[]')
      if (Array.isArray(saved)) return saved.slice(0, traceWorkflow(saved).records.length)
    } catch { /* A fresh project works without browser storage. */ }
    return []
  })
  const [verified, setVerified] = useState<string>()
  const { stage, step, records } = traceWorkflow(history)
  function move(next: WorkflowDecision[]) {
    setVerified(undefined)
    setHistory(next)
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep the current run in memory. */ }
  }
  return <section aria-label="Branching notes project" className="grid gap-4 rounded-2xl bg-zinc-100 p-4">
    <header aria-live="polite"><p className="font-mono text-sm">{stage.skill}</p><h2 className="text-xl font-semibold">{stage.title}</h2></header>
    <p>{stage.evidence}</p>
    {stage.exercise && <CodeExercise key={step} id={stage.exercise} onResult={(passed, code) => setVerified(passed ? code : undefined)} />}
    {stage.question && <strong>{stage.question}</strong>}
    {stage.choices.map((choice, i) => <button type="button" key={choice.label} disabled={!!stage.exercise && verified === undefined}
      className="rounded-lg bg-white p-3 text-left hover:bg-violet-50 disabled:opacity-50"
      onClick={() => move([...history, { choice: i, ...(stage.exercise && { implementation: verified }) }])}>{choice.label} →</button>)}
    {records.length > 0 && <>
      <section><h3 className="font-semibold">Your decision record</h3><ol className="grid list-decimal gap-2 pl-5">
        {records.map((record, i) => <li key={i}><strong>{record.skill}</strong> · {record.body}
          {record.implementation && <details><summary>Tested implementation</summary><pre className="whitespace-pre-wrap break-all">{record.implementation}</pre></details>}
        </li>)}
      </ol></section>
      <div className="flex flex-wrap gap-4"><button type="button" className="underline" onClick={() => move(history.slice(0, -1))}>Revisit last decision</button>
        {!stage.choices.length && <button type="button" className="underline" onClick={() => move([])}>Start another run</button>}</div>
    </>}
  </section>
}
