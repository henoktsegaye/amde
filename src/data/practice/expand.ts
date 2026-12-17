import type { Lesson, Subject, Screen } from '../content'

export type CaseStudy = {
  question: string
  mechanism: string
  example: string
  prompt: string
  feedback: string
  lab?: { title: string; body: string; prompt: string; answer: string; code?: { lang: string; body: string } }
  assessment?: { prompt: string; answer: boolean }
}

function practiceScreens(lesson: Lesson, study: CaseStudy): Screen[] {
  const { question, mechanism, example, prompt, feedback } = study
  const screens: Screen[] = [{
    id: lesson.id + '-field-case',
    title: question,
    blocks: [
      { type: 'text', body: mechanism },
      { type: 'example', title: 'Work through the case', body: example },
      { type: 'check', prompt, answer: feedback },
    ],
  }]
  const lab = study.lab
  if (lab) {
    const screen: Screen = {
      id: lesson.id + '-field-lab', title: lab.title,
      blocks: [{ type: 'text', body: lab.body }],
    }
    if (lab.code) screen.blocks.push({ type: 'code', ...lab.code })
    screen.blocks.push({ type: 'check', prompt: lab.prompt, answer: lab.answer })
    screens.push(screen)
  }
  return screens
}

function expandLesson(lesson: Lesson, study?: CaseStudy): Lesson {
  if (!study) return lesson
  const screens = practiceScreens(lesson, study)
  const index = lesson.screens.findIndex(s => s.blocks.every(b =>
    b.type === 'check' || b.type === 'reading-link' || b.type === 'simulation'))
  const at = index < 0 ? lesson.screens.length : index
  return {
    ...lesson, minutes: lesson.screens.length ? lesson.minutes + 2 : 5,
    screens: [...lesson.screens.slice(0, at), ...screens, ...lesson.screens.slice(at)],
  }
}

export function withPractice(subject: Subject, studies: Record<string, CaseStudy>): Subject {
  return { ...subject, nodes: subject.nodes.map(node => ({
    ...node, sections: node.sections.map(section => {
      const lessons = section.lessons.map(lesson => expandLesson(lesson, studies[lesson.id]))
      const questions = [...section.quiz.questions]
      for (const lesson of lessons) {
        const study = studies[lesson.id]
        if (!study?.assessment) continue
        const screen = lesson.screens.find(s => s.id === lesson.id + '-field-case')!
        questions.push({
          type: 'tf', id: lesson.id + '-assessment', ...study.assessment,
          explanation: study.mechanism + ' ' + study.example,
          review: { lessonId: lesson.id, screenId: screen.id, title: screen.title },
        })
      }
      return { ...section, lessons, quiz: { ...section.quiz, questions } }
    }),
  })) }
}
