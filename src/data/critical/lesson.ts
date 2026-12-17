import type { Block, Lesson, Question, Section } from '../content'

export const example = (title: string, body: string): Block => ({ type: 'example', title, body })
export const check = (prompt: string, answer: string): Block => ({ type: 'check', prompt, answer })
export const reading = (title: string, href: string): Block => ({ type: 'reading-link', title, href })

export function page(id: string, title: string, ...parts: (string | Block)[]) {
  return { id: 'ct-' + id, title, blocks: parts.map((part): Block => typeof part === 'string' ? { type: 'text', body: part } : part) }
}

export function quiz(screen: string, prompt: string, options: [string, string, string], answer: 0 | 1 | 2, explanation: string) {
  return { screen, prompt, options, answer, explanation }
}

export function unit(slug: string, title: string, lessonTitle: string, screens: Lesson['screens'], items: ReturnType<typeof quiz>[], depth: 'fundamental' | 'workshop' = 'fundamental'): Section {
  const id = 'ct-' + slug
  const lessonId = id + '-lesson'
  const questions = items.map(({ screen, ...item }): Question => {
    const target = screens.find(s => s.id === 'ct-' + screen)
    if (!target) throw new Error('Missing review screen for ' + screen)
    return { ...item, type: 'mc', id: target.id + '-question', review: { lessonId, screenId: target.id, title: target.title } }
  })
  return {
    id, title, lessons: [{ id: lessonId, title: lessonTitle, depth, minutes: depth === 'workshop' ? 12 : 8, screens }],
    quiz: { id: id + '-quiz', questions },
  }
}
