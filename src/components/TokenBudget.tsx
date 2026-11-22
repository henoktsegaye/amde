import { useState } from 'react'

const capacity = 4096
const tokens = new Intl.NumberFormat('en-US')

export function TokenBudget() {
  const [input, setInput] = useState(3000)
  const [output, setOutput] = useState(800)
  const remaining = capacity - input - output

  return (
    <section aria-label="Try a token budget" style={{ display: 'grid', gap: 10 }}>
      <strong>Try a {tokens.format(capacity)}-token budget</strong>
      <label style={{ display: 'grid' }}>
        Input · {tokens.format(input)} tokens
        <input type="range" min="0" max={capacity} value={input}
          onChange={(event) => setInput(event.currentTarget.valueAsNumber)} />
      </label>
      <label style={{ display: 'grid' }}>
        Reserved output · {tokens.format(output)} tokens
        <input type="range" min="0" max={capacity} value={output}
          onChange={(event) => setOutput(event.currentTarget.valueAsNumber)} />
      </label>
      <output>{tokens.format(Math.abs(remaining))} tokens {remaining < 0 ? 'over budget' : 'remaining'}</output>
    </section>
  )
}
