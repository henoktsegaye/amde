import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthUser } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { learnerSettings } from '../data/learnerSettings'
import { learningPaths, sectionHref } from '../data/learningFlow'

const sectionsByQuiz = new Map(learningPaths.flatMap(subject => subject.nodes.flatMap(node =>
  node.sections.map(section => [
    JSON.stringify([section.id, section.quiz.id]),
    { subject, section, base: sectionHref(subject.id, node.id, section.id) },
  ] as const),
)))

export function ReviewPage() {
  const { quizAttempts, historyReady } = useProgress()
  const { revealAnswers } = learnerSettings(useAuthUser())
  const [path, setPath] = useState('')
  const missed = new Map<string, { path: string; section: string; prompt: string; selected: string; correct: string; explanation: string; lesson?: string; quiz: string }>()
  for (const attempt of quizAttempts) {
    const details = attempt.details
    if (!details || !Array.isArray(details.answers)) continue
    const entry = sectionsByQuiz.get(JSON.stringify([attempt.sectionId, details.quizId]))
    if (!entry || (entry.section.quiz.version ?? 1) !== details.version) continue
    const { base, section, subject } = entry
    for (const saved of details.answers) {
      const q = section.quiz.questions.find(item => item.id === saved.questionId)
      if (!q) continue
      const key = base + '/' + q.id
      if (saved.correct) { missed.delete(key); continue }
      const options = q.type === 'mc' ? q.options : ['True', 'False']
      const correctIndex = q.type === 'mc' ? q.answer : q.answer ? 0 : 1
      missed.set(key, { path: subject.id, section: section.title, prompt: q.prompt,
        selected: options[saved.selected], correct: options[correctIndex], explanation: q.explanation,
        lesson: q.review && base + '/' + q.review.lessonId + '?review=1#' + q.review.screenId,
        quiz: base + '/quiz' })
    }
  }
  const list = [...missed].filter(([, item]) => !path || path === item.path)
  return <main className="account-page"><div className="account-content">
    <h1 style={{ fontSize: 28, fontWeight: 600 }}>Review</h1>
    {!historyReady ? <p role="status">Loading quiz history…</p> : <>
      <p>{missed.size ? 'Revisit missed questions. A correct answer on a later quiz clears that question.' : 'Your review queue is clear. Missed questions from new quizzes appear here.'}</p>
      {missed.size > 0 && <label className="account-form">Learning path<select value={path} onChange={e => setPath(e.target.value)}>
        <option value="">All paths</option>{learningPaths.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
      </select></label>}
      {path && !list.length && <p>No missed questions in this path.</p>}
      {list.map(([key, item]) => <section key={key} className="account-card">
        <p>{item.section}</p><h2>{item.prompt}</h2>
        <details key={String(revealAnswers)} open={revealAnswers || undefined}><summary>Answer and explanation</summary>
          <p>You chose “{item.selected}”.</p><p><strong>Correct answer</strong> · {item.correct}</p><p>{item.explanation}</p>
        </details>
        {item.lesson && <Link className="account-secondary" to={item.lesson}>Revisit lesson</Link>}
        <Link className="account-primary" to={item.quiz}>Retry quiz</Link>
      </section>)}
      {!missed.size && <Link className="account-secondary" to="/paths">Explore learning paths</Link>}
    </>}
  </div></main>
}
