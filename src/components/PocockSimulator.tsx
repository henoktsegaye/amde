import { useState } from 'react'
import { NotesWorkflow } from './NotesWorkflow'
import { pocockScenarios } from '../data/pocockScenarios'

export function PocockSimulator() {
  return <div className="grid gap-4">
    <NotesWorkflow />
    <details><summary className="cursor-pointer font-semibold">Practice individual skill choices</summary><GuidedScenarios /></details>
  </div>
}

function GuidedScenarios() {
  const [scenarioIndex, setScenarioIndex] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState('')
  const scenario = scenarioIndex === null ? null : pocockScenarios[scenarioIndex]
  const decision = scenario?.decisions[step]

  function start(index: number | null) {
    setScenarioIndex(index)
    setStep(0)
    setChoice('')
  }

  return (
    <section aria-label="Skill simulator" className="grid gap-4 rounded-2xl bg-zinc-100 p-4 text-zinc-800">
      {!scenario ? <>
        <p>Pick a scenario. Choose what you would ask the agent to do and see a simulated reply.</p>
        {pocockScenarios.map((item, index) => <button key={item.title} type="button"
          className="rounded-xl bg-white p-3 text-left hover:bg-violet-50" onClick={() => start(index)}>
          <strong>{item.title}</strong><span className="mt-1 block text-sm">{item.brief}</span>
        </button>)}
      </> : <>
        <header className="flex flex-wrap items-center justify-between gap-2">
          <strong>{scenario.title}</strong>
          <button type="button" className="text-sm underline" onClick={() => start(null)}>Change scenario</button>
        </header>
        <p>{scenario.brief}</p>
        {decision ? <>
          <div aria-live="polite">
            <p className="text-sm text-zinc-600">Decision {step + 1} of {scenario.decisions.length}</p>
            <p className="mt-1 font-semibold">{decision.question}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {decision.choices.map(skill => <button type="button" key={skill} aria-pressed={choice === skill}
              className={'rounded-lg px-3 py-2 font-mono text-sm ' + (choice === skill ? 'bg-violet-700 text-white' : 'bg-white text-zinc-800')}
              onClick={() => setChoice(skill)}>{skill}</button>)}
          </div>
          <div aria-live="polite">
            {choice && (choice === decision.skill ? <div className="grid gap-3 rounded-xl bg-white p-4">
              <div><strong>Example prompt</strong><p>{decision.skill} {decision.prompt}</p></div>
              <div><strong>Simulated output</strong><p>{decision.output}</p></div>
            </div> : <p>{decision.alternatives[choice]} Try another skill.</p>)}
          </div>
          {choice === decision.skill && <button type="button" className="justify-self-start rounded-lg bg-violet-700 px-4 py-2 text-white"
            onClick={() => { setChoice(''); setStep(step + 1) }}>
            {step + 1 === scenario.decisions.length ? 'See your workflow' : 'Next decision'}
          </button>}
        </> : <div aria-live="polite">
          <strong>Your workflow</strong>
          <ol className="mt-2 grid list-decimal gap-2 pl-5">{scenario.decisions.map(item =>
            <li key={item.skill}><code>{item.skill}</code> · {item.output}</li>)}</ol>
        </div>}
      </>}
    </section>
  )
}
