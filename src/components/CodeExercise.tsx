import { useEffect, useRef, useState } from 'react'
import { useAuthUser } from '../context/AuthContext'
import { exercises, type ExerciseId } from '../data/codeExercises'
import { runExercise } from '../lib/runExercise'

type Props = { id: ExerciseId; onResult?: (passed: boolean, code?: string) => void }

export function CodeExercise(props: Props) {
  const user = useAuthUser()
  const draftKey = 'atlas.code.v1.' + (user?.id ?? 'local') + '.' + props.id
  return <Editor key={draftKey} {...props} draftKey={draftKey} />
}

function Editor({ id, draftKey, onResult }: Props & { draftKey: string }) {
  const exercise = exercises[id]
  const [code, setCode] = useState(() => {
    try { return sessionStorage.getItem(draftKey) ?? exercise.starter } catch { return exercise.starter }
  })
  const [running, setRunning] = useState(false)
  const [results, setResults] = useState<string[]>([])
  const [error, setError] = useState('')
  const active = useRef<AbortController | null>(null)
  useEffect(() => () => active.current?.abort(), [])
  function edit(value: string) {
    active.current?.abort()
    setRunning(false)
    setCode(value)
    setError('')
    setResults([])
    onResult?.(false)
    try { sessionStorage.setItem(draftKey, value) } catch { /* Editing still works in memory. */ }
  }
  function matches(actual: string, expected: unknown) {
    if (typeof expected === 'number') {
      const number = Number(actual)
      return actual.trim() !== '' && Math.abs(number - expected) < 1e-8
    }
    return actual === JSON.stringify(expected)
  }
  async function run() {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    setRunning(true)
    setResults([])
    setError('')
    onResult?.(false)
    const result = await runExercise(code, exercise.name, exercise.tests.map(test => test.args), controller.signal)
    if (controller.signal.aborted) return
    setRunning(false)
    if ('error' in result) { setError(result.error); return }
    setResults(result.results)
    onResult?.(exercise.tests.every((test, index) => matches(result.results[index], test.expected)), code)
  }
  return <section aria-label={exercise.title} className="grid min-w-0 gap-3 rounded-xl border border-zinc-200 p-4">
    <h3 className="font-semibold">{exercise.title}</h3>
    <p>{exercise.instructions}</p>
    <details><summary className="cursor-pointer">Inspect the test inputs</summary>
      {exercise.tests.map(test => <div className="mt-2" key={test.title}><strong>{test.title}</strong>
        <pre className="whitespace-pre-wrap break-all text-sm">{exercise.name}({test.args.map(value => JSON.stringify(value)).join(', ')})</pre>
      </div>)}
    </details>
    <label className="grid gap-1">JavaScript
      <textarea aria-label="JavaScript implementation" className="w-full rounded-lg border border-zinc-400 p-3 font-mono text-sm" rows={7}
        spellCheck={false} autoCapitalize="off" value={code} onChange={event => edit(event.target.value)} />
    </label>
    <button type="button" disabled={running} onClick={run} className="exercise-run w-fit rounded-lg bg-violet-700 px-4 py-2 text-white">{running ? 'Running…' : 'Run tests'}</button>
    <div role="status">{error || (results.length > 0 && <ul>{exercise.tests.map((test, i) =>
      <li key={test.title} className="my-1"><strong>{matches(results[i], test.expected) ? 'Pass' : 'Fail'}</strong> · {test.title}
        <div className="break-all text-sm">Expected {JSON.stringify(test.expected)} · Received {results[i]}</div></li>)}</ul>)}</div>
    <details><summary className="cursor-pointer">Show a hint</summary><p>{exercise.hint}</p></details>
  </section>
}
