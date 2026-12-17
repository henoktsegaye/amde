// Editorial signals only. A count cannot establish that an explanation is correct.
const targets = {
  orientation: [400, 2], fundamental: [800, 4], standard: [1200, 5],
  advanced: [2000, 7], 'deep-dive': [3000, 10], workshop: [800, 4],
}

function prose(block) {
  switch (block.type) {
    case 'text':
    case 'example':
    case 'callout': return [block.body]
    case 'steps': return block.items.map(item => item.body)
    case 'walkthrough': return block.frames.map(frame => frame.body)
    case 'compare': return [...block.left.points, ...block.right.points]
    default: return []
  }
}

function normalize(text) {
  return text.toLowerCase().replace(/https?:\/\/\S+/g, '').match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.join(' ') ?? ''
}

export function auditSection(section) {
  const rows = section.lessons.map(lesson => {
    const issues = []
    const blocks = lesson.screens.flatMap(screen => screen.blocks)
    const unique = new Set()
    let words = 0
    for (const passage of blocks.flatMap(prose)) {
      const text = normalize(passage)
      if (!text) {
        issues.push('empty explanation')
        continue
      }
      const count = text.split(' ').length
      if (unique.has(text)) {
        if (count >= 12) issues.push('repeated passage')
        continue
      }
      unique.add(text)
      words += count
    }
    const [minWords, minScreens] = targets[lesson.depth ?? 'standard']
    if (!words) issues.push('no teaching prose')
    if (words < minWords) issues.push('below ' + minWords + ' words')
    if (lesson.screens.length < minScreens) issues.push('below ' + minScreens + ' screens')
    if (lesson.screens.some(s => !s.blocks.length || !s.title.trim())) issues.push('incomplete screen')
    if (new Set(lesson.screens.map(s => s.id)).size !== lesson.screens.length) issues.push('duplicate screen ID')
    if (!blocks.some(b => ['example', 'walkthrough'].includes(b.type) && prose(b).some(normalize))) issues.push('missing worked example')
    if (!blocks.some(b => b.type === 'check' && b.prompt.trim() && b.answer.trim())) issues.push('missing practice with feedback')
    if (!section.quiz.questions.some(q => q.review?.lessonId === lesson.id)) issues.push('missing quiz coverage')
    return { id: lesson.id, words, screens: lesson.screens.length, issues: [...new Set(issues)] }
  })
  const issues = []
  if (!rows.length) issues.push('no lessons')
  if (new Set(rows.map(r => r.id)).size !== rows.length) issues.push('duplicate lesson ID')
  for (const q of section.quiz.questions) {
    const lesson = section.lessons.find(l => l.id === q.review?.lessonId)
    if (!lesson?.screens.some(s => s.id === q.review?.screenId)) issues.push(q.id + ' invalid review target')
    if (!q.explanation?.trim()) issues.push(q.id + ' missing explanation')
    if (q.type === 'mc' ? !q.options[q.answer]?.trim() : typeof q.answer !== 'boolean') issues.push(q.id + ' invalid answer')
  }
  return { rows, issues }
}
