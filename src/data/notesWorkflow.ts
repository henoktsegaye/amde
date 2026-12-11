type StepId = 'brief' | 'searchTrial' | 'browseTrial' | 'searchBuild' | 'browseBuild' | 'searchPilot' | 'browsePilot' | 'shippedSearch' | 'shippedBrowse' | 'handoff'
type Choice = { label: string; next: StepId; record: string }
type Step = { title: string; skill: string; evidence: string; question?: string; choices: Choice[]; exercise?: 'search' | 'browse' }

export const workflow: Record<StepId, Step> = {
  brief: {
    title: 'Choose a solution to prototype', skill: '/grill-with-docs',
    evidence: 'Two learners lost a saved note. Sam remembers the word “retry” but forgot the lesson. Li remembers saving a note under Delivery but forgot the wording. You have one afternoon to try one interaction.',
    question: 'Which learner will you design for first?',
    choices: [
      { label: 'Search note text for Sam', next: 'searchTrial', record: 'Prioritized recall of a word in the note. Prototype a path-scoped text search.' },
      { label: 'Browse by lesson for Li', next: 'browseTrial', record: 'Prioritized recall of the lesson. Prototype a group picker for the current path.' },
    ],
  },
  searchTrial: {
    title: 'Observe the text-search trial', skill: '/prototype',
    evidence: 'Simulated trial: Sam types “ RETRY ”. The exact-match prototype returns nothing. After the facilitator trims the query and ignores case, Sam finds two Backend notes. Li still cannot remember a word.',
    question: 'Which evidence should drive your next step?',
    choices: [
      { label: 'Implement tolerant text matching', next: 'searchBuild', record: 'Ticket: normalize whitespace and case, limit results to this path, and restore the list when cleared.' },
      { label: 'Try lesson browsing with Li first', next: 'browseTrial', record: 'Changed direction after the text trial left Li without a starting point.' },
    ],
  },
  browseTrial: {
    title: 'Observe the browsing trial', skill: '/prototype',
    evidence: 'Simulated trial: Li opens Delivery and finds the retry-budget note on the first attempt. The initial prototype drops notes saved outside a lesson. Sam tries two groups before giving up.',
    question: 'Which change do you want to take forward?',
    choices: [
      { label: 'Implement groups including General', next: 'browseBuild', record: 'Ticket: show notes in the selected group, include General, and provide an all-groups view within the path.' },
      { label: 'Try text search with Sam first', next: 'searchTrial', record: 'Changed direction after the grouped prototype left Sam guessing lesson names.' },
    ],
  },
  searchBuild: {
    title: 'Build the text matcher', skill: '/tdd', exercise: 'search',
    evidence: 'The text-search ticket is ready. Your JavaScript supplies the implementation used for each test. Inspect the starter’s failures and change it until the returned note bodies meet the ticket.',
    choices: [{ label: 'Take the tested search to pilot', next: 'searchPilot', record: 'Implemented text search and passed the path, query and ordering fixtures.' }],
  },
  browseBuild: {
    title: 'Build the lesson filter', skill: '/tdd', exercise: 'browse',
    evidence: 'The group-picker ticket is ready. The General group exists in two paths. Exercise your implementation against both before the pilot.',
    choices: [{ label: 'Take the tested group picker to pilot', next: 'browsePilot', record: 'Implemented browsing and passed the group, path and ordering fixtures.' }],
  },
  searchPilot: {
    title: 'Review the search pilot', skill: '/code-review',
    evidence: 'Simulated pilot: 5 of 5 learners who remember a word reopen the right note. Only 1 of 4 who remember just the lesson succeeds. The agreed release audience is people who remember a word.',
    choices: [
      { label: 'Release search to the word-recall cohort', next: 'shippedSearch', record: 'Released search to the cohort it helped. Group-only recall remains open.' },
      { label: 'Hold the release and hand off the gap', next: 'handoff', record: 'Held search. Next experiment: observe the four lesson-recall learners using a group picker.' },
    ],
  },
  browsePilot: {
    title: 'Review the browsing pilot', skill: '/code-review',
    evidence: 'Simulated pilot: 4 of 4 learners who remember the lesson reopen their note, including a General note. Only 1 of 5 word-recall learners succeeds. The agreed release audience is people who remember the lesson.',
    choices: [
      { label: 'Release browsing to the lesson-recall cohort', next: 'shippedBrowse', record: 'Released the group picker to the cohort it helped. Word-only recall remains open.' },
      { label: 'Hold the release and hand off the gap', next: 'handoff', record: 'Held browsing. Next experiment: test a text field with the five word-recall learners.' },
    ],
  },
  shippedSearch: { title: 'Text search released', skill: '/pr', evidence: 'The simulated release includes the matcher you tested. The next owner can read the trial and pilot evidence below.', choices: [] },
  shippedBrowse: { title: 'Lesson browsing released', skill: '/pr', evidence: 'The simulated release includes the group picker logic you tested. The next owner can read the trial and pilot evidence below.', choices: [] },
  handoff: { title: 'Release held for another trial', skill: '/handoff', evidence: 'The pilot stays limited. Your decision record gives the next owner the tested implementation and the open research question.', choices: [] },
}

export type WorkflowDecision = { choice: number; implementation?: string }

export function traceWorkflow(decisions: WorkflowDecision[]) {
  let step: StepId = 'brief'
  const records = []
  for (const decision of decisions) {
    const stage: Step = workflow[step]
    const choice = stage.choices[decision?.choice]
    if (!choice || (stage.exercise && typeof decision.implementation !== 'string')) break
    records.push({ skill: stage.skill, label: choice.label, body: choice.record, implementation: stage.exercise ? decision.implementation : undefined })
    step = choice.next
  }
  return { stage: workflow[step], step, records }
}
