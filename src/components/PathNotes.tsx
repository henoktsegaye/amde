import { FloatingButton } from './MobileControls'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, NotebookPen, Pencil, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthUser } from '../context/AuthContext'
import type { Subject } from '../data/content'
import { sectionHref } from '../data/learningFlow'
import { pocockPath } from '../data/agentSkills'
import { migratePocockNotes, pathNotesPrefix, readPathNotes, type PathNote } from '../data/pathNotes'
import './StudyTools.css'

type Props = { subject: Subject; currentLesson?: string }

export function PathNotes({ subject, currentLesson }: Props) {
  const user = useAuthUser()
  const userId = user?.id ?? 'guest'
  const prefix = pathNotesPrefix(userId, subject.id)
  const panelId = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [notes, setNotes] = useState<PathNote[]>([])
  const [draft, setDraft] = useState('')
  const [target, setTarget] = useState(currentLesson ?? '')
  const [editing, setEditing] = useState<PathNote | null>(null)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const groups = useMemo(() => subject.nodes.flatMap(node => node.sections.map(section => ({
    title: section.title,
    topic: node.title,
    href: sectionHref(subject.id, node.id, section.id),
    lessons: section.lessons.filter(lesson => lesson.screens.length).map(lesson => ({
      href: `${sectionHref(subject.id, node.id, section.id)}/${lesson.id}`,
      title: lesson.title,
    })),
  }))).filter(group => group.lessons.length), [subject])

  const refresh = useCallback(() => {
    try {
      if (subject.id === pocockPath.id) migratePocockNotes(userId)
      setNotes(readPathNotes(prefix))
      setError('')
    } catch {
      setError('Could not read the notes saved in this browser.')
    }
  }, [prefix, subject.id, userId])

  useEffect(() => {
    if (!open) return
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key.startsWith(prefix)) refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [open, prefix, refresh])

  function resetEditor() {
    setEditing(null)
    setDraft('')
    setTarget(currentLesson ?? '')
  }

  function save(event: FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    try {
      const note: PathNote = {
        id: editing?.id ?? crypto.randomUUID(),
        createdAt: editing?.createdAt ?? Date.now(),
        lessonHref: target,
        text: draft.trim(),
      }
      localStorage.setItem(prefix + note.id, JSON.stringify(note))
      resetEditor()
      refresh()
    } catch {
      setError('Could not save this note. Your draft is still here.')
    }
  }

  function remove(note: PathNote) {
    if (!window.confirm('Delete this note?')) return
    try {
      localStorage.removeItem(prefix + note.id)
      if (editing?.id === note.id) resetEditor()
      refresh()
    } catch {
      setError('Could not delete this note.')
    }
  }

  function renderNotes(items: PathNote[]) {
    return <ul className="study-note-list">{items.map(note => (
      <li key={note.id}>
        <p>{note.text}</p>
        <div className="study-note-actions">
          <button type="button" aria-label="Edit note" title="Edit note" onClick={() => {
            setDraft(note.text)
            setTarget(note.lessonHref)
            setEditing(note)
            editor.current?.focus()
          }}><Pencil size={15} /></button>
          <button type="button" aria-label="Delete note" title="Delete note" onClick={() => remove(note)}><Trash2 size={15} /></button>
        </div>
      </li>
    ))}</ul>
  }

  const byLesson = new Map<string, PathNote[]>()
  for (const note of notes) {
    const list = byLesson.get(note.lessonHref)
    if (list) list.push(note)
    else byLesson.set(note.lessonHref, [note])
  }

  return <>
    <FloatingButton control="notes" type="button" aria-label="Notes" className="study-launcher" popoverTarget={panelId} aria-expanded={open} aria-controls={panelId}>
      <NotebookPen size={19} aria-hidden="true" /><span>Notes</span>
    </FloatingButton>
    <aside id={panelId} popover="auto" aria-label={`${subject.title} notes`} className="study-panel" onToggle={e => {
        const visible = e.newState === 'open'
        setOpen(visible)
        if (visible) refresh()
      }}>
      {open && <>
        <header className="study-heading">
          <div><h2>Path notes</h2><p>{subject.title} · Saved in this browser</p></div>
          <button type="button" aria-label="Close notes" popoverTarget={panelId} popoverTargetAction="hide"><X size={20} /></button>
        </header>
        <form onSubmit={save} className="study-form">
          <label>Save to
            <select value={target} onChange={e => setTarget(e.target.value)}>
              <option value="">General path notes</option>
              {groups.map(group => <optgroup key={group.href} label={`${group.topic} · ${group.title}`}>
                {group.lessons.map(lesson => <option key={lesson.href} value={lesson.href}>{lesson.title}</option>)}
              </optgroup>)}
            </select>
          </label>
          <label>{editing ? 'Edit note' : 'New note'}
            <textarea ref={editor} rows={3} value={draft} placeholder="Write a note…" onChange={e => setDraft(e.target.value)} />
          </label>
          <div className="study-form-actions">
            {editing && <button type="button" onClick={resetEditor}>Cancel</button>}
            <button type="submit" className="study-primary" disabled={!draft.trim()}>{editing ? 'Save changes' : 'Add note'}</button>
          </div>
        </form>
        {error && <p role="alert">{error}</p>}
        {notes.length === 0 && !error && <p className="study-muted">Your notes for this path will appear here.</p>}
        {byLesson.has('') && <section className="study-group"><h3>General path notes</h3>{renderNotes(byLesson.get('')!)}</section>}
        {groups.map(group => {
          const annotated = group.lessons.filter(lesson => byLesson.has(lesson.href))
          if (!annotated.length) return null
          return <section className="study-group" key={group.href}>
            <h3>{group.title}</h3>
            {annotated.map(lesson => <div key={lesson.href}>
              <Link to={lesson.href} onClick={e => e.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover()}>{lesson.title}<ArrowUpRight size={14} /></Link>
              {renderNotes(byLesson.get(lesson.href)!)}
            </div>)}
          </section>
        })}
      </>}
    </aside>
  </>
}
