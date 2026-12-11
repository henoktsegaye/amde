import type { Lesson, Section } from './content'

const lesson: Lesson = {
  id: 'pocock-ship-bookmarks', title: 'Take a bookmark request through release review', minutes: 15,
  screens: [{
    id: 'bookmark-brief', title: 'Choose a starting point',
    blocks: [
      { type: 'text', body: 'Work this case on your own. A learner says, “Give me a reading list. I keep losing things.” A second learner says, “I left halfway through a lesson and want to continue there.” In this simulation, a bookmark stores a lesson link on this device. Resume restores a screen within a lesson. Use Notes to keep your brief, ticket, test and release decision together.' },
      { type: 'check', prompt: 'Write the first question you would ask. What answer would send you down a different path?', answer: 'Ask for the last time they lost something and where they expected to return. “I finished it but want to teach it next week” supports saving a lesson. “I stopped halfway through” points toward Resume. In a repo-aware interview, inspect both entry points before agreeing to change either.' },
      { type: 'example', title: 'The learner answers', body: '“I finished the lesson on retries. Next week I want to reopen it directly from a saved list on this laptop.” Carry this answer into the next task.' },
    ],
  }, {
    id: 'bookmark-slice', title: 'Hand another engineer one testable ticket',
    blocks: [
      { type: 'text', body: 'There are two lessons called Retries in different paths. Each has its own URL. You have one session to deliver the first useful behavior. Draft a ticket with the user action, what must survive a page reload, and one feature you can defer. Then write a test that a title-only implementation would fail.' },
      { type: 'check', prompt: 'Compare your ticket and test with a worked answer', answer: 'Save the Backend Retries lesson, reload, open the saved list, and follow its link. Expect the original Backend URL even though another path has a lesson with the same title. Sorting can wait. A test that only asserts the word “Retries” is visible passes even if the link opens the wrong path.' },
      { type: 'check', prompt: 'The maintainer adds cross-device bookmarks and a second engineer. How does your handoff change?', answer: 'Clarify account scope and when the second device must see an edit. Use /to-spec to preserve those decisions. Split the work into independently demonstrable tickets, such as same-device reopen followed by signed-in cross-device retrieval. Document which behavior the second ticket depends on.' },
    ],
  }, {
    id: 'bookmark-release', title: 'Decide whether this build can expand',
    blocks: [
      { type: 'text', body: 'Simulated pilot agreement: all saved links must reopen the intended lesson. In the first 20 trials, 20 labels look correct and two links open the wrong path. The build and storage-helper tests passed. Write your release decision, a reproduction that starts in the UI, and the evidence the next engineer needs to reconsider it.' },
      { type: 'check', prompt: 'Review your decision against the pilot agreement', answer: 'Hold expansion. Reproduce with two same-title lessons from different paths and capture the saved and opened URLs. Trace where the selected lesson first loses its identity. On the corrected build, rerun the failing sequence after reload, then repeat the pilot check before expanding. Green helper tests leave the destination untested.' },
      { type: 'check', prompt: 'Grade your handoff before sharing it', answer: 'A fresh engineer should be able to tell who needs bookmarks, distinguish that need from Resume, run your first ticket through the real entry point, and decide from observed URLs whether to expand. If any answer depends on your conversation history, add the missing example to the handoff.' },
    ],
  }],
}

export const pocockCapstone: Section = {
  id: 'pocock-bookmark-capstone', title: 'Independent project · Ship lesson bookmarks',
  lessons: [lesson],
  quiz: { id: 'pocock-bookmark-quiz', questions: [
    { id: 'intent', type: 'mc', prompt: '“I want to teach this finished lesson next month.” Which first acceptance criterion matches the observation?', options: ['Restore the last scroll position after a break', 'Open that lesson from a saved list later', 'Resume the newest unfinished lesson'], answer: 1, explanation: 'The learner wants to retrieve a deliberately saved lesson after finishing it.', review: { lessonId: lesson.id, screenId: 'bookmark-brief', title: 'Distinguish retrieval from resuming' } },
    { id: 'identity', type: 'mc', prompt: 'Two saved lessons have the same title. Both rows appear after reload. Which assertion could still expose a regression?', options: ['Each row opens its original lesson URL', 'The list has two rows', 'The title appears twice'], answer: 0, explanation: 'Counts and labels can survive even if both links point to the same destination.', review: { lessonId: lesson.id, screenId: 'bookmark-slice', title: 'Test lesson identity through navigation' } },
    { id: 'rollout', type: 'mc', prompt: 'A proposed fix changes the link builder. Its unit tests pass. Which evidence directly addresses the original pilot failure?', options: ['Bookmarks were written to storage', 'The build finished twice', 'After reload, each previously failing link opens the intended path in the pilot'], answer: 2, explanation: 'The acceptance criterion names the destination reached by the learner. Repeating the failed journey tests that outcome.', review: { lessonId: lesson.id, screenId: 'bookmark-release', title: 'Decide from the pilot evidence' } },
  ] },
}
