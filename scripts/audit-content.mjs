import { createServer } from 'vite'
import { auditSection } from './content-quality.mjs'

const [pathId, sectionId] = process.argv.slice(2)
const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, hmr: false, watch: null } })
try {
  const { learningPaths } = await vite.ssrLoadModule('/src/data/learningFlow.ts')
  let sections = 0, lessons = 0, flagged = 0, sectionIssues = 0
  for (const path of learningPaths) {
    if (pathId && path.id !== pathId) continue
    for (const section of path.nodes.flatMap(node => node.sections)) {
      if (sectionId && section.id !== sectionId) continue
      sections++
      const { rows, issues } = auditSection(section)
      const key = path.id + '/' + section.id
      sectionIssues += issues.length
      for (const issue of issues) console.log(key, issue)
      for (const row of rows) {
        lessons++
        if (row.issues.length) flagged++
        if (pathId || row.issues.length) console.log(key + '/' + row.id, row.words, 'words,', row.screens, 'screens |', row.issues.join(', ') || 'OK')
      }
    }
  }
  if (!sections) throw new Error('No matching sections. Supply a path ID and optionally a section ID.')
  console.log(`${flagged}/${lessons} lessons flagged, ${sectionIssues} section issues in ${sections} sections.`)
  if (pathId && (flagged || sectionIssues)) process.exitCode = 1
} finally {
  await vite.close()
}
