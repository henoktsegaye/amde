import { Link } from 'react-router-dom'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { aiEngineering } from '../data/content'
import { useProgress } from '../context/ProgressContext'
import { useAuthUser } from '../context/AuthContext'
import { passingScore, getPathProgress, isSectionComplete, isSectionPublished, learningPaths } from '../data/learningFlow'
import { learnerSettings } from '../data/learnerSettings'
import { supabase } from '../lib/supabase'

const accent = aiEngineering.accent

export function ProgressPage() {
  const bp = useBreakpoint()
  const user = useAuthUser()
  const progress = useProgress()
  const { bestScores, streak, xp, weeklyMins: days, storageUnavailable, syncStatus } = progress
  const { weeklyGoal } = learnerSettings(user)
  const max = Math.max(...days.map((d) => d.mins), 1)
  const weekTotal = days.reduce((total, day) => total + day.mins, 0)

  const content = (
    <>
      <header style={{ padding: bp === 'desktop' ? '40px 0 24px' : '24px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <h1 className="progress-title" style={{ margin: 0, fontSize: bp === 'desktop' ? 28 : 26, fontWeight: 500, letterSpacing: '-0.02em', color: '#18181B' }}>Progress</h1>
        {supabase && <Link className="account-secondary" to="/account">{user ? 'Account' : 'Sign in'}</Link>}
      </header>

      <main style={{ flex: 1, minHeight: 0, padding: bp === 'desktop' ? '0 0 40px' : '8px 20px 16px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
        {storageUnavailable && <p role="alert">Browser storage is unavailable. {user ? 'Keep this tab open until sync completes.' : 'Progress in this tab may be lost when you leave.'}</p>}
        {syncStatus === 'pending' && <p role="status">{progress.pendingCount && !storageUnavailable ? `Saved on this device. ${progress.pendingCount} ${progress.pendingCount === 1 ? 'change' : 'changes'} waiting to sync.` : 'Progress sync is pending.'} <Link to="/account" style={{ textDecoration: 'underline' }}>View sync status</Link></p>}
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { icon: <svg style={{ color: '#C2410C' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.8 1.2 2.8 2.5 3V3z" /></svg>, value: streak > 0 ? `${streak} day${streak === 1 ? '' : 's'}` : '—', label: 'Streak' },
            { icon: <svg style={{ color: '#B45309' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>, value: `${xp}`, label: 'Total XP' },
            { icon: <svg style={{ color: accent }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>, value: `${weekTotal} min`, label: 'This week' },
          ].map((s, i) => (
            <div key={i} className="progress-sheet" style={{ borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {s.icon}
              <span style={{ fontSize: bp === 'desktop' ? 22 : 20, fontWeight: 700, color: '#18181B' }}>{s.value}</span>
              <span style={{ fontSize: 12, color: '#6B6B76' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Study time chart */}
        <section className="progress-sheet" style={{ borderRadius: 20, padding: 16 }}>
          <h2 style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 600, color: '#18181B' }}>Study time this week</h2>
          <p>{weekTotal} of {weeklyGoal} minutes · <Link to="/settings" style={{ textDecoration: 'underline' }}>Edit weekly goal</Link></p>
          <div role="img" aria-label="Minutes studied this week" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, alignItems: 'end', height: 100 }}>
            {days.map((d, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                {d.mins > 0 && <span style={{ fontSize: 10, fontWeight: 600, color: '#18181B' }}>{d.mins}</span>}
                <div style={{ width: '100%', height: Math.max(4, (d.mins / max) * 60), borderRadius: 999, background: d.mins === 0 ? '#ECECF0' : d.today ? accent : `${accent}55` }} />
                <span style={{ fontSize: 11, color: '#6B6B76', fontWeight: d.today ? 700 : 400 }}>{d.label}</span>
              </div>
            ))}
          </div>
        </section>

        {learningPaths.map((subject) => {
          const { done, total, pct, lessonsRead, lessonCount } = getPathProgress(subject, progress)
          if (!total) return null
          const sections = subject.nodes.flatMap((node) => node.sections).filter(isSectionPublished)
          return (
            <section key={subject.id} className="progress-sheet" style={{ borderRadius: 20, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
                <h2 style={{ fontSize: 14, fontWeight: 600 }}>{subject.title}</h2>
                <span style={{ fontSize: 13, color: '#6B6B76' }}>{lessonsRead}/{lessonCount} lessons read · {done}/{total} sections</span>
              </div>
              <div style={{ height: 7, borderRadius: 999, background: '#ECECF0', overflow: 'hidden', marginBottom: 14 }}>
                <div style={{ width: `${pct}%`, height: '100%', borderRadius: 999, background: subject.accent }} />
              </div>
              {sections.map((section) => {
                const score = bestScores.get(section.id)
                const complete = isSectionComplete(section, progress)
                const started = section.lessons.some((lesson) => progress.readLessons.includes(lesson.id))
                let label = started ? 'In progress' : 'Not started'
                if (complete) label = 'Complete'
                if (score !== undefined) label = `${score}% · ${complete ? 'Passed' : `Retry · ${passingScore}% to pass`}`
                return (
                  <div key={section.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '10px 0', borderBottom: '1px solid #ECECF0' }}>
                    <span style={{ fontSize: 14 }}>{section.title}</span>
                    <span style={{ flexShrink: 0, fontSize: 13, color: complete ? '#15803D' : '#6B6B76' }}>
                      {label}
                    </span>
                  </div>
                )
              })}
            </section>
          )
        })}
      </main>
    </>
  )

  if (bp === 'desktop') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 48px', width: '100%', boxSizing: 'border-box', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {content}
      </div>
    </div>
  )
  return <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>{content}</div>
}
