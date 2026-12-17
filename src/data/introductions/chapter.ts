import type { Block, Lesson, Node, Question, Screen, Subject } from '../content'

export const example = (title: string, body: string): Block => ({ type: 'example', title, body })
export const check = (prompt: string, answer: string): Block => ({ type: 'check', prompt, answer })

export function page(id: string, title: string, ...parts: (string | Block)[]): Screen {
  return { id, title, blocks: parts.map(part => typeof part === 'string' ? { type: 'text', body: part } : part) }
}

export function lesson(id: string, title: string, depth: NonNullable<Lesson['depth']>, minutes: number, ...screens: Screen[]): Lesson {
  return { id, title, depth, minutes, screens }
}

export function quiz(screen: string, prompt: string, options: [string, string, string], answer: 0 | 1 | 2, explanation: string) {
  return { screen, prompt, options, answer, explanation }
}

export function chapter(id: string, title: string, question: string, lessons: Lesson[], items: ReturnType<typeof quiz>[]): Node {
  const questions: Question[] = items.map(({ screen, ...item }) => {
    for (const lesson of lessons) {
      const target = lesson.screens.find(s => s.id === screen)
      if (target) return {
        ...item, type: 'mc', id: screen + '-quiz',
        review: { lessonId: lesson.id, screenId: target.id, title: target.title },
      }
    }
    throw new Error('Missing review screen ' + screen)
  })
  return {
    id, title, prereqs: [],
    sections: [{ id: id + '-chapter', title: question, lessons, quiz: { id: id + '-quiz', questions } }],
  }
}

// A project can revisit a decision after one lesson or at the end of a section.
export type Case = [question: string, explanation: string, task: string, feedback: string]

export function introduce(subject: Subject, opening: Node, cases: Record<string, Case>): Subject {
  const nodes = subject.nodes.map(node => ({
    ...node,
    prereqs: node.prereqs.length ? node.prereqs : [opening.id],
    sections: node.sections.map(section => ({
      ...section,
      lessons: section.lessons.map((item, index) => {
        const last = index === section.lessons.length - 1
        const entry = cases[item.id] ?? (last ? cases[section.id] : undefined)
        if (!entry) return item
        const [title, body, prompt, answer] = entry
        const application = page(item.id + '-application', title, body, check(prompt, answer))
        return { ...item, minutes: item.minutes + 2, screens: [...item.screens, application] }
      }),
    })),
  }))
  return { ...subject, nodes: [opening, ...nodes] }
}
