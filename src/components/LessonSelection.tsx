import { useEffect, useRef, useState } from 'react'
import { Copy, Sparkles, X } from 'lucide-react'
import './StudyTools.css'

type Context = { path: string; topic: string; section: string; lesson: string }
type Passage = { text: string; x: number; y: number }

function studyPrompt(context: Context, text: string) {
  return [
    `I'm studying ${context.path}. My current topic is “${context.topic}”, in the section “${context.section}”, lesson “${context.lesson}”.`,
    'Help me understand this passage from the lesson:',
    text.split('\n').map(line => '> ' + line).join('\n'),
    'Explain the main idea in plain language, then unpack how it works and any assumptions it relies on. If the passage is ambiguous or inaccurate, point out exactly what needs clarification.',
    'Walk through one concrete example step by step. Give a contrasting case where the same idea breaks down or a different approach works better. Explain the downsides, trade-offs, and how I would recognize them in practice.',
    'Connect the passage to one related concept and explain when that connection matters. Finish with a short practice question that asks me to apply the idea to a new situation.',
  ].join('\n\n')
}

export function LessonSelection(context: Context) {
  const [passage, setPassage] = useState<Passage | null>(null)
  const [prompt, setPrompt] = useState('')
  const [status, setStatus] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const promptField = useRef<HTMLTextAreaElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function update() {
      if (dialog.current?.open) return
      const selection = window.getSelection()
      const range = selection?.rangeCount && !selection.isCollapsed ? selection.getRangeAt(0) : null
      const start = range?.startContainer
      const element = start instanceof Element ? start : start?.parentElement
      const root = element?.closest('[data-lesson-text]')
      const text = selection?.toString().trim()
      if (!range || !root?.contains(range.endContainer) || !text) {
        setPassage(null)
        return
      }
      const rect = range.getBoundingClientRect()
      const bounds = root.getBoundingClientRect()
      const top = Math.max(0, bounds.top, rect.top)
      const bottom = Math.min(window.innerHeight, bounds.bottom, rect.bottom)
      if (!rect.width || bottom <= top) {
        setPassage(null)
        return
      }
      setPassage({
        text,
        x: Math.max(8, Math.min(rect.left, window.innerWidth - 120)),
        y: top >= 54 ? top - 50 : Math.min(bottom + 6, window.innerHeight - 50),
      })
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setPassage(null)
      if (event.shiftKey && event.key === 'F10' && trigger.current && !dialog.current?.open) {
        event.preventDefault()
        trigger.current.focus()
      }
    }
    document.addEventListener('selectionchange', update)
    document.addEventListener('scroll', update, true)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', update)
    return () => {
      document.removeEventListener('selectionchange', update)
      document.removeEventListener('scroll', update, true)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', update)
    }
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setStatus('Prompt copied.')
    } catch {
      promptField.current?.focus()
      promptField.current?.select()
      setStatus('The full prompt is selected. Use your device’s Copy command.')
    }
  }

  return <>
    {passage && <button ref={trigger} type="button" className="study-ask" style={{ left: passage.x, top: passage.y }}
      aria-haspopup="dialog" onMouseDown={e => e.preventDefault()} onClick={() => {
        setPrompt(studyPrompt(context, passage.text))
        setStatus('')
        dialog.current?.showModal()
      }}><Sparkles size={16} />Ask AI</button>}
    <dialog ref={dialog} className="study-prompt" aria-labelledby="study-prompt-title">
      <header className="study-heading">
        <div><h2 id="study-prompt-title">Ask AI</h2><p>Copy this prompt into your AI chat.</p></div>
        <button type="button" aria-label="Close AI prompt" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </header>
      <textarea aria-label="Full AI prompt" ref={promptField} value={prompt} readOnly />
      <div className="study-form-actions"><span role="status">{status}</span>
        <button type="button" className="study-primary" onClick={copy}><Copy size={16} />Copy prompt</button>
      </div>
    </dialog>
  </>
}
