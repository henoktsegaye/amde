import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { BookOpen, Check, ChevronLeft, ChevronRight, LayoutGrid, List, Network, LockKeyhole, X } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { PathNotes } from '../components/PathNotes'
import { ProgressRing } from '../components/ProgressRing'
import { SubjectRoadmap, TopicCollection } from '../components/SubjectRoadmap'
import type { RoadmapTopic } from '../components/SubjectRoadmap'
import { useProgress } from '../context/ProgressContext'
import { getSubject } from '../data/content'
import type { Subject } from '../data/content'
import { getPathProgress, getPathStep, getSectionStep, isSectionComplete, isSectionPublished, isTopicUnlocked, sectionHref } from '../data/learningFlow'
import { useBreakpoint } from '../hooks/useBreakpoint'
import './SubjectPage.css'

const views = [
  { id: 'diagram', label: 'Diagram', Icon: Network },
  { id: 'list', label: 'List', Icon: List },
  { id: 'grid', label: 'Grid', Icon: LayoutGrid },
] as const
type PathView = typeof views[number]['id']
const viewKey = 'atlas_path_view'

function savedView(): PathView {
  try {
    const saved = localStorage.getItem(viewKey)
    return views.find(view => view.id === saved)?.id ?? 'diagram'
  } catch {
    return 'diagram'
  }
}

export default function SubjectPage() {
  const { subjectId = '' } = useParams()
  const subject = getSubject(subjectId)
  const compact = useBreakpoint() === 'mobile'

  return subject
    ? <SubjectPath key={subject.id} subject={subject} compact={compact} />
    : <div style={{ padding: 24 }}><h1>Path unavailable</h1><Link to="/paths">View learning paths</Link></div>
}

function TopicDetails({ compact, onDismiss, children }: {
  compact: boolean
  onDismiss: () => void
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    return () => element.close()
  }, [compact])

  const props = { id: 'roadmap-topic-details', className: 'subject-roadmap-detail', 'aria-labelledby': 'roadmap-topic-title' }
  if (!compact) return <aside {...props}>{children}</aside>
  return <dialog {...props} ref={dialog}
    onCancel={event => { event.preventDefault(); onDismiss() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onDismiss()
    }}>
    {children}
  </dialog>
}

function SubjectPath({ subject, compact }: { subject: Subject; compact: boolean }) {
  const progress = useProgress()
  const [view, setView] = useState(savedView)

  function changeView(value: PathView) {
    setView(value)
    try { localStorage.setItem(viewKey, value) } catch { /* Still usable without storage. */ }
  }

  const [params, setParams] = useSearchParams()
  const topicTrigger = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const summary = getPathProgress(subject, progress)
  const next = getPathStep(subject, progress)
  const selectedId = params.get('topic') ?? (compact ? null : next?.nodeId ?? subject.nodes[0]?.id)
  const topics = useMemo(() => subject.nodes.map((node): RoadmapTopic => {
    const available = node.sections.filter(isSectionPublished)
    const doneSections = available.filter((section) => isSectionComplete(section, progress)).length
    const started = doneSections > 0 || available.some((section) => progress.attemptedSections.includes(section.id)
      || section.lessons.some((lesson) => progress.readLessons.includes(lesson.id)))
    const state = !available.length || !isTopicUnlocked(subject, node, progress) ? 'locked'
      : doneSections === available.length ? 'complete' : started ? 'in-progress' : 'available'
    return { ...node, doneSections, state }
  }), [subject, progress])
  const selected = topics.find((topic) => topic.id === selectedId)
  const selectedUnlocked = selected && isTopicUnlocked(subject, selected, progress)
  const theme = { '--path-accent': subject.accent, '--path-tint': subject.tint } as CSSProperties

  function selectTopic(id: string, trigger?: HTMLButtonElement) {
    if (trigger) topicTrigger.current = trigger
    const openingDialog = compact && !selected
    const nextParams = new URLSearchParams(params)
    nextParams.set('topic', id)
    setParams(nextParams, { replace: !openingDialog, state: openingDialog ? { roadmapDialog: true } : location.state })
  }

  function closeDetails() {
    if (location.state?.roadmapDialog) {
      navigate(-1)
    } else {
      const nextParams = new URLSearchParams(params)
      nextParams.delete('topic')
      setParams(nextParams, { replace: true })
    }
    requestAnimationFrame(() => topicTrigger.current?.focus({ preventScroll: true }))
  }

  return (
    <div className="subject-roadmap" style={theme}>
      <PathNotes subject={subject} />
      <header className="subject-roadmap-header">
        <Link to="/paths" aria-label="Back to paths" className="subject-roadmap-back"><ChevronLeft size={21} aria-hidden="true" /></Link>
        <div className="subject-roadmap-heading">
          <h1>{subject.title}</h1>
          {!compact && <p>{subject.description}</p>}
          <p>{summary.lessonsRead} of {summary.lessonCount} lessons read <span aria-hidden="true">·</span> {summary.done} of {summary.total} {summary.isPreview ? 'published sections' : 'sections'} complete</p>
        </div>
        <ProgressRing pct={summary.pct} size={46} stroke={4} accent={subject.accent} label={`${summary.pct}%`} />
      </header>

      <div className="roadmap-toolbar">
        <span>{topics.length} topics</span>
        <div className="roadmap-views" role="group" aria-label="Path view">
          {views.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => changeView(id)}>
              <Icon size={16} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
      </div>

      <div className="subject-roadmap-body">
        {view === 'diagram' ? (
          <SubjectRoadmap topics={topics} selectedId={selectedId} onSelect={selectTopic}
            accent={subject.accent} compact={compact} title={subject.title} />
        ) : (
          <TopicCollection topics={topics} selectedId={selectedId} onSelect={selectTopic}
            view={view} title={subject.title} />
        )}
        {selected && (
          <TopicDetails compact={compact} onDismiss={closeDetails}>
            <div className="subject-roadmap-detail-header">
              <div>
                <h2 id="roadmap-topic-title">{selected.title}</h2>
                <p>{selected.doneSections} of {selected.sections.filter(isSectionPublished).length} sections complete</p>
              </div>
              {compact && (
                <button type="button" aria-label="Close topic details" onClick={closeDetails}>
                  <X size={20} aria-hidden="true" />
                </button>
              )}
            </div>

            {!selectedUnlocked && (
              <p className="roadmap-prerequisites">
                <LockKeyhole size={16} aria-hidden="true" />
                <span>Complete {selected.prereqs.map((id, index) => (
                  <span key={id}>
                    {index > 0 && ' and '}
                    <button type="button" style={{ fontWeight: 700, textDecoration: 'underline' }} onClick={() => selectTopic(id)}>
                      {topics.find((topic) => topic.id === id)?.title ?? id}
                    </button>
                  </span>
                ))} first.</span>
              </p>
            )}

            <ul className="roadmap-sections">
              {selected.sections.map((section) => {
                const published = isSectionPublished(section)
                const done = isSectionComplete(section, progress)
                const step = getSectionStep(subject, selected, section, progress)
                const hasQuiz = section.quiz.questions.length > 0
                const Icon = done ? Check : !selectedUnlocked ? LockKeyhole : BookOpen
                const href = step?.href ?? `${sectionHref(subject.id, selected.id, section.id)}/${section.lessons[0]?.id}`
                const label = !published ? 'Coming soon' : !selectedUnlocked ? 'Locked'
                  : done ? hasQuiz ? 'Section passed' : 'Complete'
                  : step?.kind === 'quiz' ? step.label : `${section.lessons.length} ${section.lessons.length === 1 ? 'lesson' : 'lessons'}${hasQuiz ? ' + quiz' : ''}`
                const content = (
                  <>
                    <span className="roadmap-section-icon"><Icon size={16} aria-hidden="true" /></span>
                    <span className="roadmap-section-text"><strong>{section.title}</strong><span>{label}</span></span>
                  </>
                )

                return (
                  <li key={section.id} data-state={done ? 'complete' : next?.sectionId === section.id ? 'in-progress' : undefined}>
                    {!selectedUnlocked || !published ? (
                      <div className="roadmap-section" aria-disabled="true">{content}</div>
                    ) : (
                      <Link className="roadmap-section" to={href}>
                        {content}<ChevronRight size={16} className="roadmap-section-arrow" aria-hidden="true" />
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </TopicDetails>
        )}
      </div>
    </div>
  )
}
