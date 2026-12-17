import assert from 'node:assert/strict'
import { test, after } from 'node:test'
import { createServer } from 'vite'
import { auditSection } from '../scripts/content-quality.mjs'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, hmr: false, watch: null } })
after(() => vite.close())
const { learningPaths, isSectionPublished } = await vite.ssrLoadModule('/src/data/learningFlow.ts')
const { getSubject } = await vite.ssrLoadModule('/src/data/content.ts')

for (const path of learningPaths) {
  test(path.title + ' has usable lessons, practice and quiz review links', () => {
    assert.equal(getSubject(path.id), path)
    for (const section of path.nodes.flatMap(node => node.sections)) {
      assert.ok(isSectionPublished(section), section.id)
      const { rows, issues } = auditSection(section)
      assert.deepEqual(issues, [], section.id)
      const questions = section.quiz.questions.map(q => q.id)
      assert.equal(new Set(questions).size, questions.length, section.id)
      for (const row of rows) {
        // Report editorial length targets separately through audit:content.
        assert.deepEqual(row.issues.filter(issue => !issue.startsWith('below ')), [], row.id)
      }
    }
  })
}

test('roadmaps lead through the published lessons and quizzes in order', async () => {
  const { getPathStep } = await vite.ssrLoadModule('/src/data/learningFlow.ts')
  const { getLesson } = await vite.ssrLoadModule('/src/data/content.ts')
  const lessonIds = new Set()
  const sectionIds = new Set()
  for (const path of learningPaths) {
    const seen = new Set()
    const progress = { readLessons: [], completedSections: [], attemptedSections: [] }
    for (const node of path.nodes) {
      for (const parent of node.prereqs) assert.ok(seen.has(parent), node.id + ' before ' + parent)
      seen.add(node.id)
      for (const section of node.sections) {
        assert.ok(!sectionIds.has(section.id), section.id)
        sectionIds.add(section.id)
        const base = '/' + [path.id, node.id, section.id].join('/')
        for (const lesson of section.lessons) {
          assert.ok(!lessonIds.has(lesson.id), lesson.id)
          lessonIds.add(lesson.id)
          assert.equal(getLesson(path.id, node.id, section.id, lesson.id), lesson)
          assert.equal(getPathStep(path, progress)?.href, base + '/' + lesson.id)
          progress.readLessons.push(lesson.id)
        }
        if (section.quiz.questions.length) {
          assert.equal(getPathStep(path, progress)?.href, base + '/quiz')
          progress.completedSections.push(section.id)
        }
      }
    }
    assert.equal(getPathStep(path, progress), null)
  }
})

test('each path opens with a worked introduction and an assessed workshop', () => {
  for (const path of learningPaths) {
    const section = path.nodes[0].sections[0]
    assert.equal(section.lessons[0].depth, 'orientation', path.id)
    assert.ok(section.lessons.some(lesson => lesson.depth === 'workshop'), path.id)
    for (const row of auditSection(section).rows) assert.deepEqual(row.issues, [], row.id)
  }
})
