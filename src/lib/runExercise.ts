import frameDocument from './exercise-frame.html?raw'

type RunResult = { results: string[] } | { error: string }

export function runExercise(source: string, functionName: string, inputs: unknown[][], signal: AbortSignal): Promise<RunResult> {
  return new Promise(resolve => {
    const frame = document.createElement('iframe')
    const channel = new MessageChannel()
    frame.hidden = true
    frame.sandbox.add('allow-scripts')
    frame.srcdoc = frameDocument

    function finish(result: RunResult) {
      clearTimeout(timeout)
      signal.removeEventListener('abort', cancel)
      channel.port1.close()
      channel.port2.close()
      frame.remove()
      resolve(result)
    }
    const cancel = () => finish({ error: 'Run cancelled.' })
    const timeout = window.setTimeout(() => finish({ error: 'The runner did not respond. Try running the exercise again.' }), 6000)
    if (signal.aborted) return cancel()
    signal.addEventListener('abort', cancel, { once: true })

    channel.port1.onmessage = ({ data }) => {
      if (Array.isArray(data?.results) && data.results.length === inputs.length && data.results.every((entry: unknown) => typeof entry === 'string')) {
        finish({ results: data.results })
      } else {
        finish({ error: typeof data?.error === 'string' ? data.error.slice(0, 1000) : 'Unexpected output from the runner.' })
      }
    }
    // functionName comes from the exercise definition. Source is sent as data to the frame.
    const program = [
      '"use strict";', source,
      'self.onmessage = ({data}) => {',
      '  try {',
      '    const results = data.map(args => {',
      '      const value = ' + functionName + '(...args);',
      '      return (JSON.stringify(value) ?? String(value)).slice(0, 2000);',
      '    });',
      '    self.postMessage({ results });',
      '  } catch (error) { self.postMessage({ error: String(error) }); }',
      '};',
    ].join('\n')
    frame.onload = () => frame.contentWindow?.postMessage({ program, inputs }, '*', [channel.port2])
    document.body.append(frame)
  })
}
