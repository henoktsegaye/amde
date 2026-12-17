import { lazy, Suspense, useState, useEffect, useEffectEvent, useRef } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getSubject } from '../data/content'
import type { Lesson } from '../data/content'
import { getPathStep, getSectionStep, isTopicUnlocked, sectionHref } from '../data/learningFlow'
import { PathNotes } from '../components/PathNotes'
import { LessonSelection } from '../components/LessonSelection'
import { BlockRenderer } from '../components/BlockRenderer'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { useProgress } from '../context/ProgressContext'

const PocockPlayground = lazy(() => import('../components/PocockPlayground'))

const accent = '#6A5AE0'

export function LessonPage() {
  const { subjectId = 'ai-engineering', nodeId, sectionId, lessonId } = useParams()
  const { search, hash } = useLocation()
  const progress = useProgress()
  const subject = getSubject(subjectId)
  const node = subject?.nodes.find((item) => item.id === nodeId)
  const section = node?.sections.find((item) => item.id === sectionId)
  const lesson = section?.lessons.find((item) => item.id === lessonId)
  const bp = useBreakpoint()
  const roadmap = subject ? `/${subject.id}${nodeId ? `?topic=${nodeId}` : ''}` : '/paths'
  const unlocked = subject && node && isTopicUnlocked(subject, node, progress)

  if (!progress.historyReady) return <p role="status" style={{ padding: 24 }}>Loading lesson progress…</p>

  if (!subject || !node || !section || !lesson?.screens.length || !unlocked) {
    return (
      <div style={{ padding: 40, fontFamily: 'Figtree, system-ui, sans-serif', color: '#18181B' }}>
        <p>{!lesson ? 'Lesson not found.' : !lesson.screens.length ? 'This lesson is coming soon.' : 'Complete the prerequisite topics first.'}</p>
        <Link to={roadmap} style={{ color: accent }}>← Back to roadmap</Link>
      </div>
    )
  }

  if (subject.id === 'matt-pocock-skills' && node.id === 'playground') {
    return <Suspense fallback={<p role="status">Opening the playground…</p>}>
      <PocockPlayground key={lesson.id} id={lesson.id} />
    </Suspense>
  }

  const reviewing = new URLSearchParams(search).has('review') && section.quiz.questions.length > 0
  const read = progress.readLessons.includes(lesson.id)
  const afterReading = read ? progress : { ...progress, readLessons: [...progress.readLessons, lesson.id] }
  const inSection = getSectionStep(subject, node, section, afterReading)
  const next = inSection ?? getPathStep(subject, afterReading)
  const label = inSection?.kind === 'lesson' ? `Next lesson · ${inSection.title}`
    : next?.kind === 'lesson' ? `Next section · ${next.sectionTitle}` : next?.label ?? 'Finish lesson'
  const props: LessonViewProps = {
    lesson,
    sectionTitle: section.title,
    subjectTitle: subject.title,
    subjectAccent: subject.accent,
    screenId: hash.slice(1) || (!read && !reviewing ? progress.checkpoints.get(lesson.id)?.screenId : '') || '',
    onScreen: (id) => { if (!reviewing && !read) progress.saveCheckpoint(lesson.id, id) },
    roadmap,
    reviewing,
    completion: {
      href: reviewing ? `${sectionHref(subject.id, node.id, section.id)}/quiz` : next?.href ?? roadmap,
      label: reviewing ? 'Retry section quiz' : label,
      onClick: () => { if (!reviewing) progress.markLessonRead(lesson.id, lesson.minutes) },
    },
  }
  const key = `${subject.id}/${section.id}/${lesson.id}${search}${hash}`
  const lessonHref = `${sectionHref(subject.id, node.id, section.id)}/${lesson.id}`
  return <>
    {bp === 'desktop' ? <DesktopLesson key={key} {...props} /> : <MobileLesson key={key} {...props} />}
    <PathNotes key={lessonHref} subject={subject} currentLesson={lessonHref} />
    <LessonSelection key={`selection:${key}`} path={subject.title} topic={node.title} section={section.title} lesson={lesson.title} />
  </>
}

type LessonViewProps = {
  lesson: Lesson
  sectionTitle: string
  subjectTitle: string
  subjectAccent: string
  screenId: string
  onScreen: (id: string) => void
  roadmap: string
  reviewing: boolean
  completion: { href: string; label: string; onClick: () => void }
}

// ─── Desktop ──────────────────────────────────────────────────────────────────

function DesktopLesson({ lesson, sectionTitle, subjectTitle, subjectAccent, screenId, onScreen, roadmap, completion }: LessonViewProps) {
  const article = useRef<HTMLElement>(null)
  const [initialScreen] = useState(screenId)
  const savePosition = useEffectEvent(onScreen)
  useEffect(() => {
    const target = initialScreen ? document.getElementById(initialScreen) : null
    if (target && article.current?.contains(target)) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    } else {
      article.current?.scrollIntoView()
    }
    const screens = Array.from(article.current?.querySelectorAll<HTMLElement>('section[data-screen]') ?? [])
    if (!screens.length) return
    savePosition(target?.id || screens[0].id)
    let timer: number | undefined
    function captureScroll() {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const marker = window.innerHeight * 0.3
        const active = screens.filter((screen) => screen.getBoundingClientRect().top <= marker).at(-1) ?? screens[0]
        savePosition(active.id)
      }, 120)
    }
    window.addEventListener('scroll', captureScroll, true)
    return () => {
      window.removeEventListener('scroll', captureScroll, true)
      window.clearTimeout(timer)
    }
  }, [initialScreen])
  return (
    <article className="reading-page" ref={article} style={{ maxWidth: 720, padding: '40px 48px', width: '100%', marginInline: 'auto', boxSizing: 'border-box' }}>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28, fontSize: 13, color: '#6B6B76' }}>
        <Link to={roadmap} style={{ color: '#6B6B76' }}>{subjectTitle}</Link>
        <span>›</span>
        <span style={{ textTransform: 'capitalize' }}>{sectionTitle}</span>
        <span>›</span>
        <span style={{ color: '#18181B', fontWeight: 600 }}>{lesson.title}</span>
      </nav>

      <header style={{ marginBottom: 36 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: subjectAccent, marginBottom: 8 }}>
          {sectionTitle} · {lesson.minutes} min read
        </div>
        <h1 style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-0.02em', color: '#18181B', lineHeight: 1.15 }}>{lesson.title}</h1>
      </header>

      {/* All screens rendered as sections */}
      <div data-lesson-text style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        {lesson.screens.map((screen) => (
          <section key={screen.id} data-screen id={screen.id} tabIndex={screen.id ? -1 : undefined}>
            <h2 style={{ margin: '0 0 20px', fontSize: 22, fontWeight: 600, color: '#18181B', letterSpacing: '-0.01em' }}>
              {screen.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {screen.blocks.map((block, j) => (
                <BlockRenderer key={j} block={block} screenId={screen.id} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #ECECF0', display: 'flex', gap: 12 }}>
        <Link
          to={completion.href}
          onClick={completion.onClick}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 24px', borderRadius: 999, background: '#15803D', color: '#fff', fontSize: 15, fontWeight: 600 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
          {completion.label}
        </Link>
        <Link
          to={roadmap}
          style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 24px', borderRadius: 999, background: '#F5F5F7', color: '#18181B', fontSize: 15, fontWeight: 500 }}
        >
          Back to roadmap
        </Link>
      </div>
    </article>
  )
}

// ─── Mobile ───────────────────────────────────────────────────────────────────

function MobileLesson({ lesson, sectionTitle, subjectAccent, screenId, onScreen, roadmap, reviewing, completion }: LessonViewProps) {
  const [current, setCurrent] = useState(() => Math.max(0, lesson.screens.findIndex((screen) => screen.id === screenId && screenId)))
  const scroll = useRef<HTMLElement>(null)
  const total = lesson.screens.length
  const screen = lesson.screens[current]
  const isLast = current === total - 1

  const savePosition = useEffectEvent(onScreen)
  useEffect(() => {
    scroll.current?.scrollTo({ top: 0 })
    savePosition(screen.id)
  }, [screen.id])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      {/* Header */}
      <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 20px 8px', flexShrink: 0 }}>
        <Link to={roadmap} aria-label="Close lesson"
          style={{ width: 44, height: 52, borderRadius: 999, background: '#F5F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </Link>
        <div style={{ flex: 1, display: 'flex', gap: 5 }}>
          {lesson.screens.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 7, borderRadius: 999, background: i <= current ? subjectAccent : '#ECECF0', cursor: 'pointer', transition: 'background 0.2s' }} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#6B6B76', minWidth: 28, textAlign: 'right' }}>{current + 1}/{total}</span>
      </header>

      <div style={{ padding: '4px 20px 0', fontSize: 13, color: '#6B6B76', flexShrink: 0 }}>
        {sectionTitle} · {lesson.title}
      </div>

      <main className="reading-page" data-lesson-text ref={scroll} style={{ flex: 1, minHeight: 0, padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
        <h1 key={screen.id} id={screen.id} style={{ margin: 0, fontSize: 28, lineHeight: 1.2, fontWeight: 500, letterSpacing: '-0.02em' }}>{screen.title}</h1>
        {screen.blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} screenId={screen.id} />
        ))}
      </main>

      <footer style={{ display: 'flex', gap: 10, padding: '14px 20px 24px', flexShrink: 0 }}>
        <button disabled={current === 0} onClick={() => setCurrent((c) => c - 1)} aria-label="Previous"
          style={{ width: 48, height: 52, borderRadius: 999, background: '#F5F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: current === 0 ? 0.4 : 1, cursor: current === 0 ? 'default' : 'pointer' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        {!isLast && !reviewing ? (
          <button onClick={() => setCurrent((c) => c + 1)} style={{ flex: 1, height: 52, borderRadius: 999, background: '#18181B', color: '#fff', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>Next</button>
        ) : (
          <Link to={completion.href} onClick={completion.onClick}
            style={{ flex: 1, height: 52, borderRadius: 999, background: '#15803D', color: '#fff', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
            {completion.label}
          </Link>
        )}
      </footer>
    </div>
  )
}
