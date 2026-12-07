import type { Node, Section } from './content'

type SkillExample = {
  name: string
  purpose: string
  prompt: string
  result: string
  check: string
  answer: string
  productivity?: boolean
}

function skillLesson({ name, purpose, prompt, result, check, answer, productivity }: SkillExample): Section {
  const id = 'pocock-' + name
  const directory = productivity ? 'productivity' : 'engineering'
  return {
    id: id + '-guide', title: '/' + name,
    lessons: [{
      id, title: '/' + name, minutes: 3,
      screens: [{
        id: 'use-' + name, title: 'Using /' + name,
        blocks: [
          { type: 'text', body: purpose },
          { type: 'example', title: 'Try this prompt', body: prompt },
          { type: 'example', title: 'Example result', body: result },
          { type: 'check', prompt: check, answer },
          { type: 'reading-link', title: 'Read Matt’s instructions for ' + name, href: 'https://github.com/mattpocock/skills/blob/main/skills/' + directory + '/' + name + '/SKILL.md' },
        ],
      }],
    }],
    quiz: { id: id + '-guide-quiz', questions: [] },
  }
}

function chapter(id: string, title: string, after: string, examples: SkillExample[]): Node {
  return { id, title, prereqs: [after], sections: examples.map(skillLesson) }
}

export const pocockFieldGuide = [
  chapter('discovery', 'Set up and explore an idea', 'workflow', [
    {
      name: 'setup-matt-pocock-skills',
      purpose: 'Run this once in a repository so later skills can find its issue tracker, triage labels and domain documents. Installation makes the skills available to your agent. This step teaches those skills how this particular team works.',
      prompt: 'Inspect this Atlas lab checkout. Configure local Markdown tickets for practice, use a single Atlas glossary and show the files you intend to write. Keep existing project instructions.',
      result: 'The agent finds the remote and existing conventions, confirms the tracker choice, then records where tickets, definitions and architectural decisions live. Later, /to-spec can save an issue without asking where it goes.',
      check: 'How would you verify setup in a fresh session?',
      answer: 'Ask the agent where it would publish a practice ticket and which file establishes that convention. Check the file it cites against your choice.',
    }, {
      name: 'ask-matt',
      purpose: 'Use this when you know the situation but cannot choose a skill. Describe the evidence you already have, the decision still open, and the size of the job. It routes you through the catalog.',
      prompt: 'A learner says their notes disappeared. I have the Atlas checkout and one screenshot. I do not know whether saving failed or the learner switched paths. Which skill should I use first, and what would change that choice?',
      result: 'If there is a reproducible loss after saving, investigate with diagnosing-bugs. If reopening the original path reveals the note, interview the learner with grill-with-docs about how they expected retrieval to work.',
      check: 'What distinguishes a good recommendation here?',
      answer: 'It identifies one observation that changes the next step. A fixed list of every skill gives you no decision rule.',
    }, {
      name: 'grill-me', productivity: true,
      purpose: 'Use this for brainstorming when the idea is still loose and there is no repo to inspect. The interview turns an attractive solution into questions about an actual problem. Your job is to supply observations and correct the agent’s assumptions.',
      prompt: 'I want to add AI search to my learning app. Interview me about the last time I failed to find something and what would count as finding it.',
      result: 'Agent: “What did you remember?” Learner: “The exact word retry.” Agent: “Would typing that word into the current path solve that instance?” The answer narrows the first experiment to ordinary text matching.',
      check: 'What answer would reopen the design?',
      answer: '“I remember the meaning but none of the words.” Collect that example and try a retrieval task with it before choosing a matching algorithm.',
    }, {
      name: 'grill-with-docs',
      purpose: 'Use the repo-aware interview when making a product decision in an existing project. Let the agent answer factual questions from code. Spend your time on choices the repo cannot settle. Record durable vocabulary or architectural decisions when they emerge.',
      prompt: 'Read PathNotes.tsx and pathNotes.ts. Interview me about finding a remembered note. What is already scoped by the reader, and which search behaviors still need me to choose?',
      result: 'The reader already scopes notes to a user and a path. The agent asks whether lesson titles count as matches. You choose body text only. Together you test that choice against a note called “try again” under a lesson titled “Retries”.',
      check: 'The agent asks where notes are stored. What do you say?',
      answer: 'Point it back to the save handler and ask for the read/write trace. Then answer the product question about what the learner expects.',
    }, {
      name: 'grilling', productivity: true,
      purpose: 'This is the interview technique behind several named workflows. It groups decisions whose prerequisites are settled into a round. Each answer determines which questions become worth asking next. An agent can use it inside another skill.',
      prompt: 'Use grilling to settle the scope of note retrieval. Show me the first round with your recommended answers, then wait for mine.',
      result: 'Round one asks which path to search and what a learner remembers. After you say “current path, body text”, round two can ask about case and substring matching. Cross-path result ranking falls out of the discussion.',
      check: 'Why delay questions about ranking?',
      answer: 'Which notes enter the result set depends on scope. Ranking results across paths is wasted design work if a lookup never crosses a path.',
    }, {
      name: 'domain-modeling',
      purpose: 'Use this when different people use the same word for different things. Turn the ambiguity into examples, choose precise terms with the team, and capture the distinction in the glossary. Record a consequential choice in an ADR when its rationale matters later.',
      prompt: 'Check “path note”, “general note” and “lesson note” against the PathNote record. Is a general note visible across every path? Give me a counterexample before we settle the glossary.',
      result: 'A general note has no lesson target but still belongs to a single user and path. A lesson note has a lesson target within that path. Therefore the general group participates in current-path search.',
      check: 'What would expose a misleading definition of “general”?',
      answer: 'Create a general note in Backend Engineering, then open AI Engineering. If the definition predicted it would appear there, the definition contradicts the scope.',
    }, {
      name: 'research',
      purpose: 'Use research for a factual question that sources can settle. Matt’s skill delegates the investigation and saves a cited Markdown note. Give it one question and explain which engineering choice depends on the answer.',
      prompt: 'For a future Portuguese version, investigate how JavaScript represents accented characters. Use the standard or MDN. Give one pair of strings that looks identical but compares differently, and say what normalization would address.',
      result: 'A useful research note shows a precomposed é and an e followed by a combining acute accent, cites the normalization behavior, and supplies a tiny comparison you can run. Whether accent-free typing should match accented text remains a product choice.',
      check: 'What should you bring back to the planning session?',
      answer: 'The source, the executable example, and its consequence for the requirement. A list of search libraries would leave the original question open.',
    }, {
      name: 'prototype',
      purpose: 'Use a disposable implementation when the answer depends on trying something. A logic prototype can expose state transitions. A UI prototype can let someone compare interactions with identical sample data. Define the task and observation before building.',
      prompt: 'In a scratch directory build two phone-width versions of the notes panel from the same six fake notes. One always shows search. One reveals it from an icon. Ask me to find the note containing retry.',
      result: 'Record whether the learner discovers the control, how many actions it takes, and whether the keyboard obscures the match. Return that observation and the chosen interaction to the original planning session.',
      check: 'What would make the comparison unreliable?',
      answer: 'Giving one variant fewer notes or putting its match first. Use the same fixture and task so you learn about the interaction.',
    },
  ]),
  chapter('planning', 'Plan the work and resolve decisions', 'discovery', [
    {
      name: 'to-spec',
      purpose: 'Once the behavior is agreed, turn the conversation into a durable spec in the configured tracker. The skill synthesizes decisions and checks where the work can be tested. Resolve missing product decisions before asking it to publish.',
      prompt: 'Write the local spec from our notes-filter conversation. Include current-path scope, substring matching, clear and zero-result behavior. Propose a test through the open Notes panel.',
      result: 'A story says a learner can enter “ RETRY ” and retrieve both matching bodies, including a general note, while preserving their groups. It names cross-path search as outside this release and identifies the panel as the observable test boundary.',
      check: 'The spec says search should feel intuitive. What is missing?',
      answer: 'A fixture, an action and an expected visible result. A developer should be able to decide whether their change passes without consulting the original chat.',
    }, {
      name: 'to-tickets',
      purpose: 'Split agreed work into small pieces that each deliver a behavior someone can try. Mark the tickets that must finish before each piece can start. A local tracker records those dependencies in files.',
      prompt: 'Turn the notes spec into tickets sized for fresh sessions. Give each a demonstrable result, a test boundary and any blockers. Show me which ticket can start today.',
      result: 'A filters and restores notes through the real panel. B adds a helpful zero-results state with a clear action and depends on A. For a one-session change the single accepted behavior may already be a sufficient brief.',
      check: 'Why is “add a query column to the database” a poor first ticket?',
      answer: 'The observed behavior needs no stored search query, and a database column alone demonstrates nothing to the learner. Start at the retrieval task.',
    }, {
      name: 'wayfinder',
      purpose: 'Use this when the decisions themselves cannot fit in one session. Its map holds decision tickets and their dependencies. Define what the team needs to know before it can commission a build.',
      prompt: 'Map the decisions needed for cross-device notes in Atlas. We need to agree what happens when two offline devices edit the same note before we estimate implementation.',
      result: 'A map starts with “What identifies the same note across devices?” That decision informs “How do we represent an edit?” and then “Which conflict can the learner resolve?” Each closed decision explains what the next session may assume.',
      check: 'When should this map give way to a spec?',
      answer: 'When the conflict policy and other blocking choices are settled and someone can describe the behavior. A decision ticket can close with a documented choice and zero production code.',
    }, {
      name: 'triage',
      purpose: 'Use triage when a tracker entry is too vague to act on. Verify the report, classify it, and apply the repo’s configured category and state. A ready ticket should tell a fresh agent exactly which outcome to reproduce.',
      prompt: 'Triage the local issue “my note vanished”. Read its comments. Determine the path, account and steps needed to reproduce it before marking it ready.',
      result: 'If the reporter only says “I went back later”, ask which path they reopened and keep the ticket waiting for information. If they can save a note, reload the same path and lose it consistently, record the steps and example data in a bug brief.',
      check: 'When does this become an enhancement request?',
      answer: 'When the original path still contains the note and the requested behavior is finding it across paths. Keep that expectation distinct from a verified loss.',
    }, {
      name: 'to-questionnaire', productivity: true,
      purpose: 'Use this when someone outside the session holds the knowledge you need. Identify the recipient and the decision their answers will inform. Draft a short Markdown questionnaire that works asynchronously.',
      prompt: 'I need one learner’s input on note retrieval. They use Atlas weekly. Draft questions I can send to learn what they remember about a lost note and where they looked.',
      result: 'The draft asks “Describe the last note you tried to find”, “What words or lesson did you remember?” and “Where did you look first?” Their actual recall helps decide between body search, lesson navigation and cross-path retrieval.',
      check: 'Why remove “Would you like AI search?” from the questionnaire?',
      answer: 'A yes reveals interest in a proposed solution. A concrete recent example gives the team a retrieval task it can reproduce.',
    },
  ]),
  chapter('delivery', 'Build, test and review a change', 'planning', [
    {
      name: 'implement',
      purpose: 'Give this a well-defined change or a ready ticket. Supply the spec, the agreed test boundary and the intended branch. The skill drives implementation, runs checks, commits on the current branch and reviews the change.',
      prompt: 'Implement local ticket A on lab/find-a-note. Read its parent spec. Test through the Notes panel with general and lesson notes. Report the failing and passing observations and the commit to review.',
      result: 'You receive a change you can check out, a focused test or recorded run, and the result of the repo checks. Clearing the query should reveal all original notes. If review finds that a group disappeared, the follow-up fix gets checked as well.',
      check: 'What if the fresh agent only receives “do A”?',
      answer: 'Give it the ticket path or tracker reference and the parent spec. Ask it to state the ticket title so you know it picked the right item.',
    }, {
      name: 'implement-spec',
      purpose: 'Use this for an entire spec that already has linked tickets and blocking edges. It coordinates implementers in separate worktrees and combines their work on an integration branch. Independent tickets can progress together.',
      prompt: 'Implement the full saved-notes spec from our local tracker on an integration branch. Ticket A adds filtering, B depends on A for zero results, and C is an independent fix to the existing note editor label.',
      result: 'A and C can start from the integration baseline. B starts once A is integrated. The final review checks the combined panel, including keyboard focus when both filter and editor are present.',
      check: 'Why could all three ticket tests pass while the feature still fails?',
      answer: 'Two independently passing changes can conflict in the same panel. Exercise the combined behavior on the integration branch before treating the spec as finished.',
    }, {
      name: 'tdd',
      purpose: 'Use one red–green–refactor cycle per observable behavior. A test boundary is the place where you can act and see the result. Here the panel lets you type a query and inspect groups without tying the test to a React state variable.',
      prompt: 'Work test-first. Seed “Retry later”, “retry budget” and “indexes”. Write just the first test for filtering at the panel, show it fails for the expected reason, then implement enough to pass. Add clearing as the next cycle.',
      result: 'First failure: the labeled filter cannot be found. After the field and matching logic are present, two matches appear. The next test clears the query and expects the indexes note to return. The tests can survive a later change to the matching implementation.',
      check: 'What if the test goes green on the untouched baseline?',
      answer: 'Check the assertion. A test that only confirms both retry notes exist also passes in an unfiltered list. Assert the nonmatching note disappears.',
    }, {
      name: 'diagnosing-bugs',
      purpose: 'Use this when an observed behavior is broken and the cause is uncertain. Build a repeatable failure, reduce the input, rank plausible causes and take a measurement that distinguishes them before applying a fix.',
      prompt: 'On my lab branch, entering retry shows a lesson note but hides a matching general note. Reproduce with one note in each group. Trace them from readPathNotes to the rendered list.',
      result: 'If both records leave the reader and both survive matching, inspect the grouping/rendering step. If the general note already disappears in the predicate, inspect how it handles the empty lesson target. The first boundary where the note disappears narrows the repair.',
      check: 'What regression should survive the fix?',
      answer: 'A matching general note and matching lesson note appear together after typing, and reopening the panel still finds both. Capture the actual failing boundary before changing it.',
    }, {
      name: 'code-review',
      purpose: 'Give the reviewer a fixed starting commit, the intended diff and the originating spec. Two review questions matter independently: does it meet the agreement, and does the code follow the repo’s standards?',
      prompt: 'Review ticket A from the pre-implementation commit. Check the spec against clearing, general notes and ordering. Separately inspect whether the patch duplicates the storage reader. Cite a changed line and an observable consequence for each finding.',
      result: 'Example spec finding: clearing fails to restore “indexes” because the patch discarded the source collection. Example standards finding: the component parses raw storage a second time. One issue can be fixed by deriving visible notes from the existing loaded collection.',
      check: 'What evidence lets you close the data-loss finding?',
      answer: 'The originally failing sequence now restores all three notes, including after reopening. Link the fix and the check to the finding.',
    }, {
      name: 'pr',
      purpose: 'Use this to communicate a completed diff to its reviewer. Pick the smallest exhibit that explains the change, include before-and-after evidence, and explain the practical consequence of merging or reverting.',
      prompt: 'Draft a PR body for ticket A from the actual branch diff and test output. Include one before/after example on a phone and the effect of a revert. Mark any untested platform.',
      result: 'Before: a learner opened several groups to find retry. After: the same two hits appear in their original groups. If the patch only changes display, a revert removes the input and preserves saved records. Confirm that last claim against the diff.',
      check: 'Can a passing build stand in for the before-and-after example?',
      answer: 'It verifies compilation. Give the reviewer a reproducible retrieval sequence or a recording that demonstrates what learners will experience.',
    },
  ]),
  chapter('maintenance', 'Improve the repo and carry work forward', 'delivery', [
    {
      name: 'improve-codebase-architecture',
      purpose: 'Use this to survey a codebase for places where callers carry too much knowledge about their dependencies. The skill presents candidates in a visual report and discusses the candidate you pick. Supply a maintenance problem worth exploring.',
      prompt: 'Survey the notes area. PathNotes saves and removes storage keys while pathNotes.ts knows how to read and migrate them. Show the change cost and candidate boundaries before suggesting edits.',
      result: 'One candidate is a note store owning key construction, reads and writes. The report should show which callers would become simpler, what tests would become possible, and the cost of introducing that boundary.',
      check: 'What would justify leaving it alone?',
      answer: 'If callers remain equally coupled after the proposed extraction, the extra layer buys little. Ask for one realistic change that would become easier.',
    }, {
      name: 'codebase-design',
      purpose: 'Use this while designing one module. A deep module hides meaningful policy behind a small interface. Work from what callers need to accomplish and test whether the proposed boundary contains the difficult knowledge.',
      prompt: 'Compare exposing raw localStorage keys to offering list, save and remove operations scoped to one user and path. Walk a migration and a second browser tab through each design.',
      result: 'In the scoped design, the panel supplies a note and a target. The store can own key layout and legacy reads. The design must still explain how a storage event refreshes the panel and how a failed save preserves its draft.',
      check: 'Would renaming setItem to saveValue create a deep module?',
      answer: 'Only if it hides behavior the caller would otherwise repeat. If the caller still builds keys and serializes the record, most of the work remains outside.',
    }, {
      name: 'wizard',
      purpose: 'Use this when setting up the exercise includes a manual step that only its operator can perform. It generates an interactive shell guide, useful for walking another developer through project-specific setup.',
      prompt: 'A new Atlas contributor has to choose their own development Supabase project. Draft a setup wizard for the manual dashboard steps, using .env.example as the field list. Explain how the contributor can verify sign-in locally.',
      result: 'The guide pauses for the operator to select their project, explains which publishable settings the frontend uses, then gives a local sign-in check. The contributed script can be reviewed without including the developer’s configured values.',
      check: 'Would you use this for finding pathNotes.ts?',
      answer: 'The agent can locate that file itself. A wizard earns its keep when a human has to interact with an external dashboard or supply an environment choice.',
    }, {
      name: 'retro',
      purpose: 'Use this after a real session to improve the environment the next agent inherits. Give it the failed attempts and the correction. Ask for improvements ranked by their effect on future work.',
      prompt: 'Review our notes-filter session. The agent ran progress tests twice and missed the panel bug. What was hard to discover? Suggest one change to the repository that would have shortened the feedback loop.',
      result: 'If a panel test already exists, point agents to its command near the feature. If none exists, suggest adding a focused behavioral check. A strong retro explains why the original green result was misleading and who benefits from the change.',
      check: 'How would you know the improvement worked?',
      answer: 'Give a fresh agent a nearby panel change. See whether it finds and runs a check that can actually fail on that behavior.',
    }, {
      name: 'writing-for-agents', productivity: true,
      purpose: 'Use this to write steering documents future agents will act on. A helpful pointer says when to follow it and what the target owns. Keep facts with one authoritative document so the instructions remain maintainable.',
      prompt: 'Draft a short repo instruction for changes to saved notes. Point to the actual reader and panel, name the trigger, and explain the check a developer must choose for UI behavior.',
      result: 'Example: “When changing note storage or visibility, trace the write in src/components/PathNotes.tsx and the read in src/data/pathNotes.ts. Verify a save and reopen through the panel.” This helps a future agent find code without copying it into the instructions.',
      check: 'How do you test whether the pointer is specific enough?',
      answer: 'Try a note-storage task and an unrelated quiz-copy task. The first should reach those files. The second should be able to proceed without them.',
    }, {
      name: 'handoff', productivity: true,
      purpose: 'Use this at a session boundary. Specify the next session’s job so the handoff includes the relevant decisions, artifact locations and outstanding work. The upstream skill puts the dated summary in a temporary file.',
      prompt: 'Prepare a handoff for someone implementing ticket B tomorrow. Include the spec and ticket locations, the commit for A, how to reproduce zero matches and the single open wording decision.',
      result: 'The next agent receives a file path. The document points to A’s actual commit and says “On the lab branch, enter zzz in a path containing three notes. Decide the clear-action wording with the maintainer.” It can check branch state before editing.',
      check: 'What makes “search is done” an inadequate handoff?',
      answer: 'It hides both scope and evidence. Say which ticket passed which check, and what still requires a decision.',
    }, {
      name: 'teach', productivity: true,
      purpose: 'Use this to learn a technique over several sessions. Run it in a chosen teaching directory. It records your goal and learning progress there so later practice can build on what you found difficult.',
      prompt: 'Teach me to split Atlas features into vertical tickets. I can write React and SQL, but I keep organizing tickets by layer. Give me one exercise today and use my answer to plan the next.',
      result: 'First exercise: slice note search so a learner can find one general note. Tomorrow, the tutor can revisit why a standalone database ticket failed to deliver that outcome, then give a harder cross-device example.',
      check: 'What tells you the lesson changed your skill?',
      answer: 'Try an unfamiliar feature such as lesson bookmarks. Write its first independently demonstrable ticket and explain what can wait.',
    }, {
      name: 'wait-what', productivity: true,
      purpose: 'Use this immediately after an explanation loses you. Identify the sentence that stopped making sense. The agent restates the missing context using simpler language and the repo’s own vocabulary.',
      prompt: '“Derive a projection at the persistence seam” lost me. Use the three saved notes from our lab to explain exactly what would change when I type retry.',
      result: '“Atlas keeps all three saved notes. While the field contains retry, it draws just the two matching notes. Clear the field and it draws all three again.” You can now predict what reopening the panel should show.',
      check: 'What if the simpler explanation still leaves you guessing?',
      answer: 'Ask it to walk one input through the actual reader and panel in order. Identify the first step where you cannot predict the result.',
    },
  ]),
]
