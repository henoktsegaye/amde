import type { Node } from './content'

const atlas = 'https://github.com/henoktsegaye/amde/blob/0da6b8f16c7d24a11dc076c22eef38ee13b43089'

export const pocockRepoLab: Node = {
  id: 'repo-lab', title: 'Build a notes filter in the Atlas repo', prereqs: ['workflow'],
  sections: [{
    id: 'pocock-notes-lab', title: 'From a saved note to a reviewed change',
    lessons: [{
      id: 'pocock-open-the-repo', title: 'Open Atlas and trace a saved note', minutes: 8,
      screens: [{
        id: 'workbench', title: 'Set up a practice checkout',
        blocks: [
          { type: 'text', body: 'A learner remembers writing “retry” during a course but forgets which lesson it was in. Your job is to help them retrieve that note. The course uses a real version of Atlas where notes already exist and the panel has no search box. The proposed filter, conversations and expected results below are a worked exercise. You can implement it in your own checkout.' },
          { type: 'code', lang: 'shell', body: 'git clone https://github.com/henoktsegaye/amde.git atlas-notes-lab\ncd atlas-notes-lab\ngit switch -c lab/find-a-note 0da6b8f\nnpm ci\nnpm run test:progress' },
          { type: 'text', body: 'Use a new checkout so you can follow the same baseline even after Atlas changes. The progress tests exercise existing sync behavior. To try the UI, configure .env from .env.example with your development Supabase project, run npm run dev, open the URL Vite prints and sign in with a test account. Reading the code and practicing the interview require no account.' },
          { type: 'reading-link', title: 'Open the baseline Atlas checkout on GitHub', href: atlas.replace('/blob/', '/tree/') },
        ],
      }, {
        id: 'load-skills', title: 'Give the agent the skills and a place to work',
        blocks: [
          { type: 'text', body: 'From the checkout, install the published selection for your agent if it is missing. For editable project-local skills, use the interactive installer below and include setup-matt-pocock-skills. The upstream README also lists the managed Codex and Claude plugins. Choose one installation method.' },
          { type: 'code', lang: 'shell', body: 'npx skills@latest add mattpocock/skills' },
          { type: 'steps', items: [
            { title: 'Start an agent in atlas-notes-lab', body: 'Ask it to identify the current branch and list the installed Matt Pocock skills it can load. If a skill is missing, check the agent and installation scope you selected, then reopen the session.' },
            { title: 'Configure the exercise', body: 'Select setup-matt-pocock-skills. Say “Use local Markdown issues for this lab, one glossary for Atlas, and the existing repo conventions. Show me the tracker location.” Inspect the resulting diff. You will use that location when publishing the spec and tickets.' },
            { title: 'Invoke by name', body: 'This guide uses /name as shorthand. Select the installed skill in your client’s skill picker or explicitly ask it to use that skill. Enter the prompt in the agent session. Only the commands labeled shell go in your terminal.' },
          ] },
          { type: 'text', body: 'You explicitly start orchestration skills such as /to-spec or /implement. Other skills teach a technique that the agent can also select during a task. For example, you can ask for /tdd yourself, or let /implement use it for the agreed checks. The catalog below links to the source for each skill. Its frontmatter shows whether the author disables automatic invocation.' },
          { type: 'reading-link', title: 'Upstream installation and per-repo setup', href: 'https://github.com/mattpocock/skills#installation-30-second-setup' },
        ],
      }, {
        id: 'trace-the-code', title: 'Find where the proposed change belongs',
        blocks: [
          { type: 'code', lang: 'shell', body: "rg -n 'readPathNotes|pathNotesPrefix|byLesson|function save' src/components/PathNotes.tsx src/data/pathNotes.ts" },
          { type: 'example', title: 'Give the agent this first task', body: '“Trace one save and one reopen through PathNotes. Name the writer, the reader, and the last place all notes for this path are together before grouping. Cite the files. Leave the code alone while we decide what to build.”' },
          { type: 'check', prompt: 'Before opening the trace, name the writer, the reader and the earliest point where a filter could see both general and lesson notes.', answer: 'The save handler writes one record to localStorage. refresh reads records with a prefix for the current user and path. readPathNotes returns newest first. PathNotes then groups the records by lessonHref. An empty lessonHref puts a note under General path notes. This is enough to try a display-only filter without touching the database or the progress queue.' },
          { type: 'reading-link', title: 'Inspect the panel, save handler and grouping loop', href: atlas + '/src/components/PathNotes.tsx' },
          { type: 'reading-link', title: 'Inspect the note record, storage prefix and sort order', href: atlas + '/src/data/pathNotes.ts' },
        ],
      }],
    }, {
      id: 'pocock-plan-notes', title: 'Turn the learner’s complaint into a ticket', minutes: 8,
      screens: [{
        id: 'interview', title: 'Run the interview before offering a search box',
        blocks: [
          { type: 'example', title: 'You → /grill-with-docs', body: '“I lost a note last week. Interview me about what I remembered. Inspect how notes are scoped in Atlas. Recommend the smallest behavior we can test.”' },
          { type: 'walkthrough', label: 'A worked conversation', frames: [
            { title: 'Ask what the learner remembers', body: 'Agent: “Tell me the last thing you tried.” Learner: “I opened Backend Engineering. I remembered writing retry in the body, but opened three lessons to find it.” This establishes one known path and a remembered word.' },
            { title: 'Resolve one real ambiguity', body: 'Agent: “Should searching retry also find a note whose lesson title says Retry but whose body never uses it?” Learner: “Body only for now. Include general notes too.” That answer defines which fields and groups to search.' },
            { title: 'Test the boundary', body: 'Agent: “What should a blank query do? What about RETRY?” Learner: “Restore every note in its original group for blank or whitespace. RETRY should match retry.” Now another developer can predict the result.' },
          ] },
          { type: 'check', prompt: 'What if the initial request already says “filter current-path notes by body, case-insensitively”?', answer: 'Trace the existing panel and settle only the missing behaviors, such as blank and zero matches. If one session can build and check it, give /implement the agreement directly.' },
        ],
      }, {
        id: 'settle-uncertainty', title: 'Choose how to resolve the remaining question',
        blocks: [
          { type: 'steps', items: [
            { title: 'A code question', body: '“Can the panel already see notes from all lessons in this path?” Follow refresh and byLesson. The repo already answers this. No research session is needed.' },
            { title: 'An interaction question', body: 'If the learner is unsure where the filter belongs, hand off a fixture of six notes to /prototype. Try an always-visible input and a search icon that expands. Ask the learner to find “retry” while the phone keyboard is open. Bring the observed result back to the planning thread.' },
            { title: 'An external fact', body: 'If someone proposes accent-insensitive search across languages, ask /research to investigate JavaScript normalization and locale casing against primary sources. Decide with the learner whether that complexity belongs in this release.' },
          ] },
          { type: 'example', title: 'Decision for this lab', body: 'Use an inline input, trim whitespace, ignore letter case, and compare a substring of the saved body. Keep groups and ordering. An empty result explains how to restore the list. The learner chose the scope. The prototype and research are optional branches.' },
        ],
      }, {
        id: 'spec-and-tickets', title: 'Write the artifact the next session can use',
        blocks: [
          { type: 'example', title: 'You → /to-spec', body: '“Use the decisions above. Save the spec to the configured local tracker. Test at the Notes panel. Include the three fixtures below, missing matches, and clearing the filter. Leave cross-path search for another feature.”' },
          { type: 'code', lang: 'example spec excerpt', body: 'Given a general note “Retry later”, a lesson note “retry budget”,\nand a lesson note “indexes”, all in the open path,\nwhen I enter “ RETRY ”, I see the first two under their existing groups.\nWhen I clear the field, all three return in their original order.\nTyping a word with no hits leaves the saved notes intact.' },
          { type: 'example', title: 'You → /to-tickets for a multi-session build', body: '“Read that spec and show the blocking edges.” Example ticket A: filter and clear through the Notes panel, including general and lesson groups. Ticket B: add the no-matches message and its clear action, using A’s filter. A is ready and B depends on A. Each ends with a behavior someone can demonstrate.' },
          { type: 'check', prompt: 'The proposed tickets are “add state”, “style field”, and “write tests”. Which one can a learner try?', answer: 'None by itself. Combine a thin piece of UI, matching behavior and its test into the first ticket. Keep the rest of the behavior for the next independently verifiable ticket.' },
        ],
      }],
    }, {
      id: 'pocock-deliver-notes', title: 'Implement, challenge and hand off the change', minutes: 8,
      screens: [{
        id: 'test-one-slice', title: 'Give a fresh session just enough to implement ticket A',
        blocks: [
          { type: 'example', title: 'You → /implement', body: '“On the lab branch, read ticket A and its spec from the local tracker. Use /tdd at the Notes panel. Show the first failing observation and one passing check after the smallest change. Keep edits within ticket A.” Supply the actual paths printed by the previous session.' },
          { type: 'steps', items: [
            { title: 'Red', body: 'Save the three notes from the spec using the UI. Start with a check that locates the filter by its accessible name, enters “ RETRY ” and checks the visible groups. At baseline the field is absent. If the test fails during sign-in instead, fix the fixture before changing the feature.' },
            { title: 'Green', body: 'One possible implementation keeps the query in panel state, normalizes it once and filters the loaded notes before grouping. Clearing the input displays the original list. Verify both matching groups and the absence of “indexes”.' },
            { title: 'Refactor and rerun', body: 'With the behavior passing, simplify duplicate matching logic if it exists. Repeat the panel check and run the existing tests and build. Atlas’s progress suite alone cannot exercise typing into the Notes panel.' },
          ] },
          { type: 'code', lang: 'shell', body: 'npm run test:progress\nnpm run build\ngit diff --stat 0da6b8f' },
        ],
      }, {
        id: 'review-evidence', title: 'Find a change that looks correct but loses data',
        blocks: [
          { type: 'text', body: 'Suppose a patch replaces the stored list with the two matches. The first search looks right. Clearing it still shows two notes and a reload loses “indexes”. This is the difference between displaying a subset and changing the learner’s saved collection.' },
          { type: 'example', title: 'You → /code-review', body: '“Review the lab branch from the pre-implementation commit against ticket A. Check clearing, reloading and path isolation. Cite the changed line for each finding and give me the shortest UI sequence that makes it visible.”' },
          { type: 'example', title: 'Evidence to put in /pr', body: 'Before: searching is unavailable. After: “ RETRY ” displays two matches in two groups. Clearing and reopening brings all three back. In another path, neither match appears. Attach the actual run or screenshots, identify the tested device, and report any remaining gaps.' },
          { type: 'check', prompt: 'What goes into the next session?', answer: 'Use /handoff for the location of the spec, ticket and tested commit, the observed checks and the next unresolved ticket. A fresh session should be able to reproduce the result without reading this conversation.' },
        ],
      }],
    }],
    quiz: { id: 'pocock-notes-lab-quiz', version: 2, questions: [
      { id: 'pocock-lab-scope', type: 'mc', prompt: 'Where can Atlas apply a current-path notes filter while keeping the stored notes intact?', options: ['Overwrite the saved records with the matches', 'Filter the loaded notes before grouping them for display', 'Remove nonmatches from the progress queue'], answer: 1, explanation: 'The reader has already scoped the collection to the user and path. A derived list changes what appears in the panel and preserves the original records.', review: { lessonId: 'pocock-open-the-repo', screenId: 'trace-the-code', title: 'Trace a saved note' } },
      { id: 'lab-question', type: 'mc', prompt: 'A note says “backoff” under a lesson called “Retry”. Who can settle whether typing retry should find it?', options: ['The storage reader can determine what the learner wants', 'An interview can settle the fields that count as a match', 'A browser compatibility table defines what search means'], answer: 1, explanation: 'The code shows which fields exist. The interview establishes whether the learner expects a title match to count.', review: { lessonId: 'pocock-plan-notes', screenId: 'interview', title: 'Settle a search boundary' } },
      { id: 'lab-failure', type: 'mc', prompt: 'Your first test fails while signing in, before it reaches Notes. What does this establish about the proposed filter?', options: ['The filter fails its first behavioral test', 'Authentication belongs in the filter ticket', 'The fixture must reach Notes before it can test the filter'], answer: 2, explanation: 'A useful red test reaches the intended behavior and fails there. Repair the setup and observe the missing filter first.', review: { lessonId: 'pocock-deliver-notes', screenId: 'test-one-slice', title: 'Read the first failure' } },
      { id: 'pocock-lab-evidence', type: 'mc', prompt: 'Two matching notes appear after filtering. Which check would catch accidental data loss?', options: ['Count the visible groups again', 'Run only the progress sync suite', 'Clear the filter and reopen Notes to verify all three original notes'], answer: 2, explanation: 'The initial match count can be correct even if the implementation discarded a record. Reopening checks persistence as well as the displayed result.', review: { lessonId: 'pocock-deliver-notes', screenId: 'review-evidence', title: 'Review the evidence' } },
    ] },
  }],
}
