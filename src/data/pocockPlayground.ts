import type { Node } from './content'

type Decision = { action: string; feedback: string; advances?: true }
type Stage = {
  id: string; title: string; phase: string; skill: string; brief: string; evidence: string
  prompt: string; assignment: string; question: string; options: Decision[]; artifact: string; output: string
  exercise?: 'prototype' | 'tests' | 'release'
}

export const playgroundBase = '/matt-pocock-skills/playground/idea-to-production'
export const stages: Stage[] = [
  {
    id: 'brief', title: 'Frame the idea', phase: 'Discovery', skill: 'ask-matt',
    brief: 'You maintain Atlas. A learner asks for “AI search for my notes”. You have the existing repo, a learner to interview, and several sessions to ship a change.',
    evidence: 'Support message · “I wrote something about retries last week. I clicked through three lessons and still couldn’t find it.”',
    assignment: 'Write a one-sentence brief that names what the learner remembers and what they want to retrieve.',
    prompt: 'I have the Atlas repo and one support message. Which skill would help me understand the retrieval problem, and what evidence would justify implementing a search feature?',
    question: 'What should the first deliverable establish?',
    options: [
      { action: 'Pick a search provider', feedback: 'The learner remembers a specific word. A provider decision cannot tell you whether simple matching is sufficient.' },
      { action: 'Reconstruct one failed lookup', feedback: 'You can now ask what the learner remembered, where they looked, and what success would have looked like.', advances: true },
    ],
    artifact: 'Problem brief', output: 'A learner wants to retrieve a previously saved note using a word they remember. Success means reopening the intended note within the current path.',
  }, {
    id: 'inspect', title: 'Locate the change in Atlas', phase: 'Discovery', skill: 'setup-matt-pocock-skills',
    brief: 'Configure a practice checkout. Use local Markdown tickets and inspect how Atlas already saves, loads and groups notes.',
    evidence: 'Repo baseline 0da6b8f\nsrc/components/PathNotes.tsx → save, refresh, byLesson\nsrc/data/pathNotes.ts → pathNotesPrefix, readPathNotes\nsrc/lib/Progress.ts → lesson and quiz activity',
    assignment: 'Trace one note from its storage key to its group. Cite the two files that support your trace.',
    prompt: 'Set up Matt’s skills for this repo using local issues. Then trace a note from the save handler to the open Notes panel. Show which code establishes the current user and path before grouping.',
    question: 'Which observation narrows the implementation?',
    options: [
      { action: 'The progress API contains every saved note', feedback: 'That API exchanges learning activity. The notes panel has a separate reader.' },
      { action: 'The panel already loads the current path’s notes', feedback: 'The current list provides the inputs for a display-only filter. The original records can stay intact.', advances: true },
    ],
    artifact: 'Repository trace', output: 'PathNotes.save writes the note. readPathNotes reads the user/path prefix. The panel groups that collection by lessonHref. An empty lessonHref identifies a general note.',
  }, {
    id: 'interview', title: 'Interview the learner', phase: 'Discovery', skill: 'grill-with-docs',
    brief: 'Bring the code trace into the interview. “General note” sounds global, but the repo scopes it to one path. Settle the boundary before promising what a search will find.',
    evidence: 'Learner · “I remember the word retry in the body. I knew it was in Backend Engineering. Sometimes I save a note without picking a lesson.”',
    assignment: 'Write a pair of notes that would distinguish matching the body from matching the lesson title. Predict which should appear.',
    prompt: 'Using the trace, interview me about search scope, blank input, general notes and lesson titles. Record only decisions we agree on. Give me a counterexample for each ambiguous term.',
    question: 'Which follow-up would change the acceptance criteria?',
    options: [
      { action: 'Should a lesson titled Retries match when its note body says indexes?', feedback: 'The learner chooses body text only. Include general and lesson notes in the current path and keep their group labels.', advances: true },
      { action: 'Should we name the component SearchPanelV2?', feedback: 'A component name cannot settle which saved records belong in the result set.' },
    ],
    artifact: 'Decision record', output: 'Match a substring in the note body, ignoring case and surrounding query whitespace. Search the open path, including general notes. Clearing restores the original groups and order.',
  }, {
    id: 'evidence', title: 'Choose the evidence', phase: 'Discovery', skill: 'research',
    brief: 'A reviewer raises multilingual matching. Decide which question needs an external source and which belongs to the learner.',
    evidence: 'Fixture · “café” can contain one accented code point or an e followed by a combining accent. The ticket currently promises matching the literal body text after case conversion.',
    assignment: 'Write one question the repo can answer and one that needs external evidence. Say which decision each answer would change.',
    prompt: 'Investigate composed and decomposed strings using official JavaScript documentation. Save a cited note and a runnable example. Distinguish what normalization does from the product choice about accent-free lookup.',
    question: 'What should the team conclude from the research?',
    options: [
      { action: 'Automatically expand the release to fuzzy multilingual search', feedback: 'That changes retrieval semantics without evidence that the learner needs them.' },
      { action: 'Record the string behavior and ask whether accent folding belongs in scope', feedback: 'The team defers accent folding. The first release has a concrete matching rule that the next session can test.', advances: true },
    ],
    artifact: 'Research finding', output: 'Canonical normalization and accent-insensitive search solve different problems. The first release promises case-insensitive substring matching. Broader matching needs separate examples from learners.',
  }, {
    id: 'prototype', title: 'Try the interaction', phase: 'Design', skill: 'prototype', exercise: 'prototype',
    brief: 'Try the notes fixture below before writing a spec. Search for retry, inspect the groups, then clear the field. The sample includes a note from another path.',
    evidence: 'Prototype question · Can someone retrieve both matching notes and then return to their original context?',
    assignment: 'Record the query you tried, which groups stayed visible, and what clearing restored. Name one behavior this prototype cannot verify.',
    prompt: 'In a throwaway prototype, let me search four fixture notes from two paths. Keep the active path fixed. Show the matching groups, an empty state and what clearing does. Return observations to the planning session with /handoff.',
    question: 'What evidence can travel back from this prototype?',
    options: [
      { action: 'The interaction works with the fixture; persistence still needs its own check', feedback: 'Carry the fixture and observations forward. A disposable prototype can settle the interaction before production storage is involved.', advances: true },
      { action: 'The prototype proves stored notes survive a reload', feedback: 'The fixture lives in memory. You still need to reopen the real Notes panel in the implementation test.' },
    ],
    artifact: 'Prototype handoff', output: 'The inline field finds both retry notes in their existing groups. Clearing restores three visible notes in the current path. A note from another path stays outside the result set.',
  }, {
    id: 'spec', title: 'Write an executable specification', phase: 'Plan', skill: 'to-spec',
    brief: 'Another implementation session will only have the spec. Give it a fixture, action, expected result and an explicit scope boundary.',
    evidence: 'Inputs agreed so far · current path only · include general notes · trim query · case-insensitive substring · preserve grouping and stored data.',
    assignment: 'Write the fixture, action and expected outcome for a zero-match search followed by reopening the panel.',
    prompt: 'Synthesize our interview and prototype into a local spec. Test through the Notes panel. Include mixed case, whitespace, no matches, clear, reopen and a note belonging to a second path.',
    question: 'Which criterion would reveal a destructive filter?',
    options: [
      { action: 'The input has an onChange handler', feedback: 'This describes a mechanism and says nothing about what survives filtering.' },
      { action: 'After filtering, clearing and reopening restores all three original notes', feedback: 'This catches a patch that writes the filtered subset back to the store.', advances: true },
    ],
    artifact: 'Acceptance spec', output: 'Given three notes in Backend and one in AI, “ RETRY ” shows two Backend results. “zzz” has no results. Clearing and reopening shows all three Backend notes. Their grouping, order and underlying records survive.',
  }, {
    id: 'tickets', title: 'Split the first shippable slice', phase: 'Plan', skill: 'to-tickets',
    brief: 'Two fresh sessions will build this feature. Every ticket needs something a reviewer can demonstrate and a clear dependency on earlier work.',
    evidence: 'Proposed work · filter the list · clear the query · explain zero matches · add a clear action in the empty state.',
    assignment: 'Write a first ticket that a reviewer can demonstrate. Name the second ticket and its dependency.',
    prompt: 'Split the local spec into vertical tickets. Name the test seam, demo and blockers. Identify which session can start with just its ticket and the spec.',
    question: 'Which ticket can ship first?',
    options: [
      { action: 'Filter and clear through the actual panel, preserving both groups', feedback: 'Ticket A is demonstrable. Ticket B can then add the zero-results explanation and clear action against A’s input.', advances: true },
      { action: 'Create a ticket for CSS and another for state variables', feedback: 'Neither ticket lets a learner find a note. Slice by an observable action.' },
    ],
    artifact: 'Ticket graph', output: 'A · Filter and clear notes through the panel. No blockers. B · Explain zero results and clear from the empty state. Blocked by A. Run /implement per ticket, or use /implement-spec to coordinate the whole graph.',
  }, {
    id: 'build', title: 'Make the behavioral tests pass', phase: 'Build', skill: 'tdd', exercise: 'tests',
    brief: 'Start /implement with ticket A, then work test-first. Run the starter against the fixtures. Inspect the differences, edit the JavaScript, and rerun the tests to verify your own implementation.',
    evidence: 'Red case · a body containing “Retry” should match “ RETRY ”. A note in another path must stay hidden even when its body matches.',
    assignment: 'Record one failing input and the smallest change that made it pass. Name the panel-level check you still owe.',
    prompt: 'Implement ticket A using /tdd. Start with a failing assertion at the Notes panel. Make one behavior pass, rerun the focused cases, then check clearing and reopening against real storage.',
    question: 'What must still be tested after the matcher is green?',
    options: [
      { action: 'The integrated panel and its persistence behavior', feedback: 'The fixture exercises matching and scope. The integrated check proves the field and storage participate correctly.', advances: true },
      { action: 'Nothing; every device interaction is now covered', feedback: 'A passing matcher cannot show whether the on-screen keyboard obscures the results.' },
    ],
    artifact: 'Implementation evidence', output: 'The fixture tests cover case, whitespace, path boundaries, empty and cleared results. The ticket also requires a panel-level save/filter/clear/reopen check and the repo build before merge.',
  }, {
    id: 'review', title: 'Review the actual change', phase: 'Build', skill: 'code-review',
    brief: 'A proposed patch renders the correct results on the first search. Compare it to the spec before accepting the demonstration.',
    evidence: 'Candidate diff (simplified)\n+ const hits = notes.filter(matchesQuery)\n+ setNotes(hits)\n+ for (const note of notes) {\n+   if (!hits.includes(note)) removeSavedNote(note.id)\n+ }',
    assignment: 'Write a review finding with the triggering input, the storage write and its visible consequence after reopening.',
    prompt: 'Review the branch against the fixed baseline and ticket A. Explain the consequence of each changed storage write. Give the smallest manual sequence that exposes any data loss.',
    question: 'What review finding blocks the merge?',
    options: [
      { action: 'The loop removes saved records on every nonmatch', feedback: 'Request a derived visible list. Verify filter, clear and reopen with all original data still present.', advances: true },
      { action: 'The variable hits is short', feedback: 'A name is secondary here. Follow the loop when the user types a word with zero hits.' },
    ],
    artifact: 'Review disposition', output: 'Block the destructive patch. Accept the revision only after it derives a visible list, leaves storage untouched and passes the reopen check. Verify both the ticket and the project standards.',
  }, {
    id: 'preview', title: 'Prepare the release candidate', phase: 'Release', skill: 'pr',
    brief: 'Write the PR another engineer can use to make a release decision. The branch build passes and desktop has been exercised. Phone behavior is still an open question.',
    evidence: 'Candidate A · build passed · panel reopen passed on desktop · risk: mobile keyboard covers the clear action · previous version available for rollback.',
    assignment: 'Draft the release note. Include one tested flow, one untested device case and the rule for stopping the pilot.',
    prompt: 'Draft a PR from the actual diff and evidence. Include before/after behavior, the untested device case and rollback impact. Prepare a preview smoke check on a phone-width screen with the keyboard open.',
    question: 'Which release note gives the operator enough information?',
    options: [
      { action: '“All good, ship it.”', feedback: 'It hides the open mobile check and gives no rollback signal.' },
      { action: 'Record the tested flows, the mobile gap and the release threshold', feedback: 'The practice team sets a canary rule: stop if more than 2% of lookups fail or any stored note disappears.', advances: true },
    ],
    artifact: 'Pull request and release brief', output: 'Candidate A exposes an inline filter. No schema changes. Exercise mixed case, no matches, keyboard open and clear/reopen. Canary stop criteria: over 2% lookup failures or any loss of notes. Keep the previous build available.',
  }, {
    id: 'rollout', title: 'Operate the production rollout', phase: 'Release', skill: 'diagnosing-bugs', exercise: 'release',
    brief: 'You are the release operator in a simulation. Promote to a small cohort, read the measurements, recover the service and verify a corrected build. The release controls model the team’s deployment process.',
    evidence: 'Canary policy · failed lookup rate ≤ 2% · zero lost notes · expand only after the sample window completes. All traffic, builds and metrics in this exercise are simulated.',
    assignment: 'Record the numerator and denominator for each candidate, the decision you took and the observation that justified retrying.',
    prompt: 'The mobile canary regressed. Use /diagnosing-bugs to reproduce the failure with the keyboard open. Compare the old and new builds, isolate the first broken interaction and add a focused regression check.',
    question: 'What belongs in the production release record?',
    options: [
      { action: 'Only the final green build', feedback: 'That hides the failed cohort and the reason operators changed course.' },
      { action: 'Both candidates, the rollback, the targeted fix and post-release checks', feedback: 'The release record now explains what shipped, what failed, why recovery worked and what evidence justified expansion.', advances: true },
    ],
    artifact: 'Production release record', output: 'A: 8/100 failed lookups, zero lost notes. Rolled back. Reproduced a keyboard-obscured clear control. B: mobile regression passed; 1/200 failures, zero lost notes. Expanded. Full rollout: 4/1,000 failures, zero lost notes.',
  }, {
    id: 'retro', title: 'Close the loop', phase: 'Operate', skill: 'retro',
    brief: 'Production is healthy. Make the next release easier for a fresh agent. Choose an improvement that would have caught the failure you actually saw.',
    evidence: 'Incident timeline · desktop passed · a real mobile interaction failed · the canary caught it · the existing build command never opened a keyboard.',
    assignment: 'Write a handoff that lets the next reviewer reproduce the missed mobile case and decide whether a future build can expand.',
    prompt: 'Review the release session. Recommend one durable change to the agent’s environment, identify its owner and explain how the next contributor can verify the improvement. Prepare a concise /handoff.',
    question: 'Which follow-up addresses the missed signal?',
    options: [
      { action: 'Run a keyboard-open clear-and-restore check in the mobile preview checklist', feedback: 'Give the next reviewer the fixture, failure threshold, owning team and command or device steps. Your production handoff is ready.', advances: true },
      { action: 'Add a general reminder to be more careful', feedback: 'A fresh contributor still lacks a reproducible check for the original failure.' },
    ],
    artifact: 'Retrospective and handoff', output: 'The release owner adds a keyboard-open lookup and clear check to the preview workflow. The next reviewer runs it on the three-note fixture and records the device, build and result alongside the canary evidence.',
  },
]

export const playgroundLessonId = (id: string) => 'pocock-play-' + id
export const playgroundTopic: Node = {
  id: 'playground', title: 'Playground · Idea to production', prereqs: ['repo-lab'],
  sections: [{
    id: 'idea-to-production', title: 'Ship an Atlas feature',
    lessons: stages.map(stage => ({
      id: playgroundLessonId(stage.id), title: stage.title, minutes: 4,
      screens: [{ id: stage.id, title: stage.title, blocks: [{ type: 'text', body: stage.brief }] }],
    })),
    quiz: { id: 'pocock-playground-quiz', questions: [] },
  }],
}
