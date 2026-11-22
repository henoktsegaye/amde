import { Link } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { learningPaths, sectionHref } from '../data/learningFlow'

const sectionsByQuiz = new Map(learningPaths.flatMap((subject) => subject.nodes.flatMap((node) =>
  node.sections.map((section) => [
    JSON.stringify([section.id, section.quiz.id]),
    { section, base: sectionHref(subject.id, node.id, section.id) },
  ] as const),
)))

export function ReviewPage() {
  const { quizAttempts, historyReady } = useProgress()
  const missed = new Map<string, { prompt: string; answer: string; explanation: string; href: string; label: string }>()

  for (const attempt of quizAttempts) {
    const details = attempt.details
    if (!details || !Array.isArray(details.answers)) continue
    const entry = sectionsByQuiz.get(JSON.stringify([attempt.sectionId, details.quizId]))
    if (!entry || (entry.section.quiz.version ?? 1) !== details.version) continue
    const { base, section } = entry
    for (const saved of details.answers) {
      const question = section.quiz.questions.find((item) => item.id === saved.questionId)
      if (!question) continue
      const key = `${base}/${question.id}`
      if (saved.correct) {
        missed.delete(key)
        continue
      }
      const options = question.type === 'mc' ? question.options : ['True', 'False']
      const review = question.review
      missed.set(key, {
        prompt: question.prompt, answer: options[saved.selected], explanation: question.explanation,
        href: review ? `${base}/${review.lessonId}?review=1#${review.screenId}` : `${base}/quiz`,
        label: review ? `Review ${review.title}` : `Retry ${section.title}`,
      })
    }
  }

  return (
    <main style={{ width: '100%', maxWidth: 760, marginInline: 'auto', padding: '32px 20px', overflowY: 'auto', minHeight: 0 }}>
      <h1 style={{ fontSize: 28, fontWeight: 600 }}>Review</h1>
      {!historyReady ? <p role="status">Loading quiz history…</p> : missed.size === 0 ? (
        <p>Questions you miss on new quiz attempts will appear here.</p>
      ) : [...missed.entries()].map(([key, item]) => (
        <section key={key} style={{ marginTop: 20, padding: 20, borderRadius: 16, background: '#F5F5F7' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>{item.prompt}</h2>
          <p style={{ marginTop: 8 }}>You chose “{item.answer}”. {item.explanation}</p>
          <Link style={{ display: 'inline-block', marginTop: 12, textDecoration: 'underline' }} to={item.href}>{item.label}</Link>
        </section>
      ))}
    </main>
  )
}
