import { aiEngineering, webDevelopment } from './content'
import { backendEngineering } from './backendEngineering'
import { musicProduction } from './musicProduction'
import { investing } from './investing'
import { systemDesign } from './systemDesign'
import { webSecurity } from './webSecurity'
import { pocockPath } from './agentSkills'
import { criticalThinking } from './criticalThinking'
import type { Node, Section, Subject } from './content'

export const learningPaths = [aiEngineering, webDevelopment, backendEngineering, systemDesign, criticalThinking, webSecurity, pocockPath, musicProduction, investing]
export const passingScore = 70

type LearningProgress = {
  readLessons: string[]
  completedSections: string[]
  attemptedSections: string[]
}

export type LearningStep = {
  href: string
  label: string
  title: string
  sectionTitle: string
  detail: string
  sectionPct: number
  nodeId: string
  sectionId: string
  kind: 'lesson' | 'quiz'
}

export function sectionHref(subjectId: string, nodeId: string, sectionId: string) {
  return `/${subjectId}/${nodeId}/${sectionId}`
}

export function isSectionPublished(section: Section) {
  // A screen with no blocks is an outline placeholder, not published content.
  return section.lessons.length > 0 && section.lessons.every((lesson) =>
    lesson.screens.length > 0 && lesson.screens.every((screen) => screen.blocks.length > 0))
}

export function isSectionComplete(section: Section, progress: LearningProgress) {
  if (progress.completedSections.includes(section.id)) return true
  return isSectionPublished(section) && section.quiz.questions.length === 0
    && section.lessons.every((lesson) => progress.readLessons.includes(lesson.id))
}

// Every topic is open. `prereqs` still draws the roadmap's suggested order, but no longer gates access.
export function isTopicUnlocked(_subject: Subject, _node: Node, _progress: LearningProgress) {
  return true
}

export function getSectionStep(subject: Subject, node: Node, section: Section, progress: LearningProgress): LearningStep | null {
  if (!isSectionPublished(section) || isSectionComplete(section, progress)) return null

  const base = sectionHref(subject.id, node.id, section.id)
  const read = section.lessons.filter((lesson) => progress.readLessons.includes(lesson.id))
  const unread = section.lessons.find((lesson) => !progress.readLessons.includes(lesson.id))
  const common = {
    nodeId: node.id,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionPct: Math.round((read.length / section.lessons.length) * 100),
  }

  if (unread) return {
    ...common,
    kind: 'lesson',
    label: read.length > 0 ? 'Continue lesson' : 'Start lesson',
    title: unread.title,
    href: `${base}/${unread.id}`,
    detail: `${unread.minutes} min`,
  }

  const retry = progress.attemptedSections.includes(section.id)
  return {
    ...common,
    kind: 'quiz',
    label: retry ? 'Retry section quiz' : 'Take section quiz',
    title: retry ? 'Retry section quiz' : 'Section quiz',
    href: `${base}/quiz`,
    detail: `${section.quiz.questions.length} questions`,
  }
}

export function getPathStep(subject: Subject, progress: LearningProgress): LearningStep | null {
  for (const node of subject.nodes) {
    if (!isTopicUnlocked(subject, node, progress)) continue
    for (const section of node.sections) {
      const step = getSectionStep(subject, node, section, progress)
      if (step) return step
    }
  }

  return null
}

export function getPathProgress(subject: Subject, progress: LearningProgress) {
  const sections = subject.nodes.flatMap((node) => node.sections)
  const published = sections.filter(isSectionPublished)
  const done = published.filter((section) => isSectionComplete(section, progress)).length
  const lessons = published.flatMap(section => section.lessons)
  const lessonsRead = lessons.filter(lesson => progress.readLessons.includes(lesson.id)).length
  const quizzes = published.filter(section => section.quiz.questions.length)
  const steps = lessons.length + quizzes.length
  const completed = lessonsRead + quizzes.filter(section => isSectionComplete(section, progress)).length
  const complete = done > 0 && done === published.length
  const started = done > 0 || lessonsRead > 0 || published.some(section => progress.attemptedSections.includes(section.id))
  // Keep the first completed step visible on long paths and reserve 100% for completion.
  const partial = completed ? Math.max(1, Math.min(99, Math.round(100 * completed / steps))) : 0

  return {
    done,
    total: published.length,
    topics: subject.nodes.length,
    isPreview: published.length < sections.length,
    lessonsRead, lessonCount: lessons.length,
    pct: complete ? 100 : partial,
    status: complete ? 'Complete' : started ? 'Started' : 'New',
  }
}
