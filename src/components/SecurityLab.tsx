import { useState } from 'react'
import { securityLabs, type SecurityLabId } from '../data/securityLabs'

export function SecurityLab({ id }: { id: SecurityLabId }) {
  const { title, description, trials } = securityLabs[id]
  const [selected, setSelected] = useState<number[]>([])
  const [run, setRun] = useState<number[] | null>(null)
  const controls = trials.map(([name], i) => ({ name, i })).sort((a,b) => a.name.localeCompare(b.name))
  const passed = (i: number) => run?.includes(i) === (i !== 2)
  return <div className="labs-scroll">
    <article className="labs-catalog security-lab">
      <small>SECURITY ENGINEERING / POLICY SIMULATION</small>
      <h1>{title}</h1><p>{description} Predict which settings will pass both security checks and preserve normal use.</p>
      <fieldset>
        <legend>Choose controls</legend>
        {controls.map(({ name, i }) => <label key={name}>
          <input type="checkbox" checked={selected.includes(i)} onChange={e => {
            setSelected(e.target.checked ? [...selected, i] : selected.filter(x => x !== i))
            setRun(null)
          }} />{name}
        </label>)}
      </fieldset>
      <button onClick={() => setRun(selected)}>Run three cases</button>
      <button onClick={() => { setSelected([]); setRun(null) }}>Reset</button>
      <div aria-live="polite">
        <p>{run ? trials.filter((_, i) => passed(i)).length + ' of 3 passed' : 'Local model · Each case isolates one setting. No requests are sent.'}</p>
        {trials.map(([, input, before, after], i) => <section key={input}>
          <small>{i === 2 ? 'NORMAL USE' : 'SECURITY CHECK'} {run && (passed(i) ? '· PASS' : '· FAIL')}</small>
          <h2>{input}</h2>
          {run && <><p>{run.includes(i) ? after : before}</p>
            <details><summary>Compare the opposite setting</summary>{run.includes(i) ? before : after}</details></>}
        </section>)}
      </div>
    </article>
  </div>
}
