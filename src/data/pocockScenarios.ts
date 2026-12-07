type Decision = {
  question: string
  skill: string
  prompt: string
  output: string
  alternatives: Record<string, string>
  choices: string[]
}

type Scenario = { title: string; brief: string; decisions: Decision[] }

export const pocockScenarios: Scenario[] = [
  {
    title: 'Find the missing Atlas note',
    brief: 'A learner has three saved notes. They remember the word “retry”. Work from the existing Notes panel through a verified change.',
    decisions: [
      {
        question: 'The learner says they lost a note. You can inspect the checkout and interview them. How do you distinguish a saving bug from a retrieval problem?',
        choices: ['/grill-with-docs', '/to-spec', '/pr'], skill: '/grill-with-docs',
        alternatives: {
          '/to-spec': 'The expected behavior is still unclear. Publishing now could turn a request to find a note into an unnecessary storage rewrite.',
          '/pr': 'There is no diff yet. First establish what happened in the original path.',
        },
        prompt: 'Trace saving and reopening a note in PathNotes. Ask the learner which path they reopened and what they remembered about the note.',
        output: 'All three records still exist in the same path. The learner remembers “retry”, but the notes are split across lesson and general groups. The agreed feature is a body-text filter in the panel.',
      },
      {
        question: 'Your filter patch should match two notes and hide “indexes”. Which skill makes that behavior drive the implementation one check at a time?',
        choices: ['/research', '/tdd', '/wayfinder'], skill: '/tdd',
        alternatives: {
          '/research': 'The team has already settled the matching rule. The question is whether the implementation satisfies it.',
          '/wayfinder': 'The behavior fits in one test cycle. There is no unresolved multi-session planning problem.',
        },
        prompt: 'Start with the three notes from the lab. Verify typing “ RETRY ” hides “indexes” and preserves both matching groups. Then add clearing as a separate test.',
        output: 'The first check fails at the absent input. Once matching passes, a second check exposes a bug: clearing still shows only two notes. Keeping the saved list separate from the visible subset makes both checks pass.',
      },
      {
        question: 'The branch is ready. You want an independent check of the diff against ticket A and the repo conventions before presenting it. Which skill?',
        choices: ['/handoff', '/code-review', '/prototype'], skill: '/code-review',
        alternatives: {
          '/handoff': 'A handoff preserves context. You need someone to inspect the actual patch and its evidence.',
          '/prototype': 'The interaction has been chosen and implemented. Verify the branch learners will use.',
        },
        prompt: 'Compare the branch to the implementation baseline. Check the ticket, whether search writes to storage, and what happens after clearing and reopening Notes.',
        output: 'The review traces the storage writes and exercises clearing. The two matches are temporary and the original three notes reappear after reopening. The reviewer records what was actually tested for the PR.',
      },
    ],
  },
  {
    title: 'Explore an idea',
    brief: '“People keep losing their place in Atlas.” You have a project directory and a learner available to interview. The team has several sessions to build whatever you agree on.',
    decisions: [
      {
        question: 'What does “losing my place” actually mean to the learner?',
        choices: ['/prototype', '/grill-with-docs', '/to-spec'], skill: '/grill-with-docs',
        alternatives: {
          '/prototype': 'You could build a recap card, but the learner might simply want to reopen a page. First find out what they lost.',
          '/to-spec': 'A spec would have to guess at the desired outcome. Ask the learner for one recent example.',
        },
        prompt: 'Interview me about the last time I lost my place. Check how Atlas identifies a lesson screen before we settle on a design.',
        output: 'Learner: “I left halfway through a lesson. The next day I had to flip through screens to find the example again.” We agree that Resume should reopen the last screen on this device.',
      },
      {
        question: 'The learner sometimes uses a private window. What persistence can the browser promise?',
        choices: ['/research', '/grill-with-docs', '/to-tickets'], skill: '/research',
        alternatives: {
          '/grill-with-docs': 'The learner can describe what they want. Browser documentation can establish the storage guarantee.',
          '/to-tickets': 'A ticket promising permanent storage would commit the team to behavior it has yet to verify.',
        },
        prompt: 'Check browser documentation on localStorage in private browsing. Cite the source and explain what we can promise for Resume.',
        output: 'Research note: MDN documents that private-session localStorage clears when the last private tab closes. Acceptance criterion: if there is no saved position, open the first screen.',
      },
      {
        question: 'The team is split between reopening the screen immediately and showing a recap first. The learner wants to try both.',
        choices: ['/research', '/implement', '/prototype'], skill: '/prototype',
        alternatives: {
          '/research': 'Reading can suggest patterns. The open question is how these two versions feel with this lesson.',
          '/implement': 'A production build would commit to an interaction before the learner has tried either one.',
        },
        prompt: 'Build two throwaway versions using the same sample lesson. Let me try direct resume and recap-first with the same saved screen.',
        output: 'Trial note: the learner found their example immediately with direct resume. The recap added a click. Bring that decision back to the planning thread.',
      },
      {
        question: 'You agreed on direct resume and the fallback. A different developer will pick this up tomorrow. What will tell them what to build?',
        choices: ['/implement', '/to-spec', '/prototype'], skill: '/to-spec',
        alternatives: {
          '/implement': 'The build spans sessions. Capture the decisions while the interview and trial are still in context.',
          '/prototype': 'The trial has already settled the interaction. Preserve its result and the missing-position rule.',
        },
        prompt: 'Write a spec from our decisions. Include same-device scope, direct resume, and what happens when a saved screen is missing.',
        output: 'Spec excerpt: “Given a saved position, Resume opens that screen. Given no position or a deleted screen, it opens the first screen of the lesson. Cross-device sync is outside this release.”',
      },
      {
        question: 'How will two implementation sessions divide the spec into independently checkable work?',
        choices: ['/to-tickets', '/code-review', '/grill-me'], skill: '/to-tickets',
        alternatives: {
          '/code-review': 'A review needs a change to inspect. The team currently has an agreed spec.',
          '/grill-me': 'The product decisions are recorded. The remaining work is to slice the feature and identify dependencies.',
        },
        prompt: 'Split the spec into tickets. Give each an observable acceptance test and identify which ticket can start first.',
        output: 'Ticket A: save and reopen a valid screen on the same device. Ticket B: when that screen disappears, reopen the first screen. B depends on A’s resume entry point.',
      },
      {
        question: 'Ticket A has no blockers. Start a fresh implementation session with its ticket and spec. What do you run?',
        choices: ['/to-spec', '/implement', '/research'], skill: '/implement',
        alternatives: {
          '/to-spec': 'Both the behavior and its acceptance test are already written. Another spec would duplicate them.',
          '/research': 'The ticket names the entry point and the expected result. The next evidence should come from exercising it.',
        },
        prompt: 'Implement ticket A from the spec. Test through Resume: leave screen three, reopen the lesson, and verify screen three appears.',
        output: 'Implementation report: the navigation test first reopened screen one. After saving and restoring the screen ID, it passed. Review covered ticket A. The deleted-screen fallback is still queued in ticket B.',
      },
    ],
  },
  {
    title: 'Build a small feature',
    brief: 'The Atlas player already saves your screen. You have one session to handle a course edit that removes a saved screen.',
    decisions: [
      {
        question: 'The team agrees a removed screen should reopen the first screen of that lesson. There is a navigation test for Resume. Which skill fits this small change?',
        choices: ['/to-tickets', '/prototype', '/implement'], skill: '/implement',
        alternatives: {
          '/to-tickets': 'There is one agreed behavior and one session to deliver it. A ticket breakdown adds little here.',
          '/prototype': 'The fallback has already been chosen. You can test it directly through the existing player.',
        },
        prompt: 'Implement the missing-screen fallback. Start with a navigation test that saves screen three, removes it from the fixture, and reopens the lesson through Resume.',
        output: 'Test run: Resume initially showed an empty player. With the fallback in place it opens screen one of the same lesson. The existing valid-screen test also passes. The implementation review checks both cases.',
      },
    ],
  },
]
