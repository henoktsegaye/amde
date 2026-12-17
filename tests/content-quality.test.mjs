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
