import { pocockPathOpening, pocockPathProject } from './introductions/pocockPath.ts'
import { introduce } from './introductions/chapter.ts'
import { pocockPathCases } from './practice/pocockPath.ts'
import { withPractice } from './practice/expand.ts'
import type { Section, Subject } from './content'
import { pocockCapstone } from './pocockCapstone'
import { playgroundTopic } from './pocockPlayground'
import { pocockRepoLab } from './pocockRepoLab'
import { pocockFieldGuide } from './pocockFieldGuide'

export const agentSkillSections: Section[] = [
  {
    id: 'skills-intro',
    title: 'Working with agent skills',
    lessons: [
      {
        id: 'skills-lesson',
        title: 'How an agent uses a skill',
        minutes: 4,
        screens: [
          {
            id: 'skill-and-tool', title: 'Give a recurring task a procedure',
            blocks: [
              { type: 'text', body: 'Suppose you review every Atlas quiz before publishing it. Each time, you ask the agent to find the passage that teaches each answer and flag questions that assume outside knowledge. Put that procedure in a skill and your next request can simply name the quiz.' },
              { type: 'example', title: 'Where MCP fits', body: 'A skill explains how to review the quiz. A file reader gives the agent access to the lesson text. An issue tracker exposed through MCP could let it file a finding. With only read access, the agent can still review the material and return findings in chat.' },
            ],
          },
          {
            id: 'skill-loading', title: 'What gets loaded, and when?',
            blocks: [
              { type: 'walkthrough', label: 'Follow one quiz review', frames: [
                { title: 'Discover', body: 'The agent sees the names and descriptions of available skills. “Check whether this quiz is fair” matches a description about checking questions against lesson text.' },
                { title: 'Read', body: 'When the skill is selected, the agent reads its SKILL.md instructions. You can also explicitly request a skill in a client that supports it.' },
                { title: 'Use a reference', body: 'A question has two plausible answers. The skill points to a rubric for ambiguous questions, so the agent reads that reference now. Keeping specialized examples separate saves context on simpler reviews.' },
              ] },
              { type: 'reading-link', title: 'Agent Skills specification · Format and progressive disclosure', href: 'https://agentskills.io/specification' },
            ],
          },
        ],
      },
      {
        id: 'write-a-quiz-review-skill', title: 'Write and test a quiz-review skill', minutes: 5,
        screens: [
          {
            id: 'quiz-review-file', title: 'Write the smallest useful SKILL.md',
            blocks: [
              { type: 'text', body: 'Create a directory called quiz-review with SKILL.md inside. The YAML header gives the skill a name matching its directory and describes when to use it. The Markdown body defines what a completed review looks like.' },
              { type: 'code', lang: 'markdown', body: `---
name: quiz-review
description: Check quiz answers against their lesson when reviewing course material.
---

Read the lesson and its quiz.
For each question, identify the passage that teaches the answer.
If the passage is missing, explain what the learner would have to guess.
Return one row per question with its ID, supporting passage, and verdict.` },
              { type: 'example', title: 'Expected finding', body: 'The lesson covers local saves. Q3 asks when progress syncs to the server. A useful row says “Q3 | No supporting passage | Teach the sync interval or revise the question.”' },
            ],
          },
          {
            id: 'test-skill-behavior', title: 'Check selection and results separately',
            blocks: [
              { type: 'steps', items: [
                { title: 'Try a matching request', body: 'In a fresh session with the skill available, ask “Can learners answer this quiz from the lesson?” Check whether the agent selects the skill from the description.' },
                { title: 'Try a nearby request', body: 'Ask “Summarize this lesson in two sentences.” A quiz audit here would suggest the description is too broad.' },
                { title: 'Grade the review', body: 'Supply one question the lesson answers and one about the missing sync interval. Look for an accurate passage for the first and an explicit gap for the second. If selection worked but a passage was invented, revise the instructions or examples and repeat.' },
              ] },
            ],
          },
        ],
      },
    ],
    quiz: {
      id: 'skills-quiz',
      questions: [
        { id: 'q1', type: 'mc', prompt: 'The agent can read lessons and has loaded quiz-review. What else does it need to file findings in an issue tracker?', options: ['A longer skill description', 'An available tracker tool with write access', 'A second copy of the rubric'], answer: 1, explanation: 'The skill supplies the review procedure. Filing an issue also requires a tool that can write to the tracker.', review: { lessonId: 'skills-lesson', screenId: 'skill-and-tool', title: 'Give a recurring task a procedure' } },
        { id: 'q2', type: 'mc', prompt: 'A long ambiguity rubric is relevant to only a few reviews. Where should it live?', options: ['In the skill name', 'In the discovery description', 'In a reference linked from SKILL.md'], answer: 2, explanation: 'A linked reference lets the agent read the rubric when a question actually needs it.', review: { lessonId: 'skills-lesson', screenId: 'skill-loading', title: 'What gets loaded, and when?' } },
        { id: 'q3', type: 'mc', prompt: 'The right skill was selected, but the review cites a passage that never mentions syncing. What should you test next?', options: ['Whether it flags a deliberately unsupported question', 'Whether renaming the directory changes discovery', 'Whether a longer lesson yields more rows'], answer: 0, explanation: 'A known missing answer tests the quality of the review after selection has succeeded.', review: { lessonId: 'write-a-quiz-review-skill', screenId: 'test-skill-behavior', title: 'Check selection and results separately' } },
      ],
    },
  },
]

const workflow: Section = {
  id: 'matt-pocock-skills', title: 'From an idea to a testable feature',
  lessons: [
    {
      id: 'pocock-idea-to-feature', title: 'Choose a skill for the question you have', minutes: 6,
      screens: [
        {
          id: 'idea-or-feature', title: 'An idea and a feature start in different places',
          blocks: [
            { type: 'text', body: 'Your first job is to decide what is still unknown. Work through one example here, trace a real note in the Atlas repo, then operate a simulated release in the playground. The final assignment gives you a different request and asks for a brief, a ticket, a failing test and a release decision. Use the individual skill guides when you need a prompt or a worked example.' },
            { type: 'text', body: 'Pocock publishes small skills for different engineering decisions. After installing the collection, run /setup-matt-pocock-skills once in the project to choose your tracker and where documents live. If you are unsure where to start, describe your situation to /ask-matt.' },
            { type: 'compare', left: { title: 'Idea: help learners resume', points: ['What do learners lose between sessions: their place, their notes, or their train of thought?', 'In a conversation without a project directory, use /grill-me to examine the problem and possible answers.'] }, right: { title: 'Feature: reopen the last screen', points: ['What happens after finishing a lesson or removing a saved screen?', 'In the Atlas repo, use /grill-with-docs to inspect existing behavior, agree on what “resume” means and record decisions worth keeping.'] } },
            { type: 'check', prompt: 'Try another request. “Give me a dashboard so I study more.” Before opening the repo, write one question that could change what you build.', answer: 'Ask what happened the last time they intended to study. “I could not find where I left off” suggests retrieval. “I opened the right lesson but had only five minutes” suggests a different experiment. The word dashboard tells you which solution they imagine, but gives little evidence about the obstacle.' },
            { type: 'reading-link', title: 'Matt Pocock · Installation and skill catalog', href: 'https://github.com/mattpocock/skills' },
          ],
        },
        {
          id: 'research-or-prototype', title: 'Choose evidence that can settle the question',
          blocks: [
            { type: 'example', title: 'Research an external fact', body: '“What does the browser guarantee about storage in private browsing?” Give /research that narrow question. Bring its cited findings back to the feature discussion before promising learners that their place will survive a restart.' },
            { type: 'example', title: 'Prototype an interaction', body: '“Does returning directly to page four feel disorienting?” Give /prototype one sample lesson and two starting states. Try resuming directly, then try a short recap. Record which version lets someone explain where they left off. Use /handoff to carry that finding back from the prototype session.' },
            { type: 'check', prompt: 'The progress record already contains a screen ID, yet reopening starts at the top. What evidence would you collect first?', answer: 'Follow one real route from the stored checkpoint to the lesson UI. Record the first place the observed screen differs from the saved ID. Once you have a reproducible failure of agreed behavior, /diagnosing-bugs fits. Trying two new layouts would answer a different question.' },
            { type: 'check', prompt: 'Who decides whether a finished lesson should reopen at the beginning?', answer: 'That is a product decision. Inspect what Atlas does today, then settle the intended behavior with the person defining the feature.' },
            { type: 'reading-link', title: 'Matt Pocock · Choosing a workflow with ask-matt', href: 'https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md' },
          ],
        },
      ],
    },
    {
      id: 'pocock-spec-to-implementation', title: 'Turn an agreed feature into working software', minutes: 5,
      screens: [
        {
          id: 'small-feature-or-spec', title: 'Decide what the next session must know',
          blocks: [
            { type: 'text', body: 'If the behavior is agreed and fits in one session, /implement can use the discussion directly. For a feature spanning sessions, /to-spec captures the agreement so another session can implement it. /to-tickets then breaks the work into testable pieces and identifies which ones depend on others.' },
            { type: 'check', prompt: 'A single-session patch is ready except that the team disagrees about which screen opens after a course edit. What do you give /to-spec?', answer: 'First give the maintainer a concrete case: we saved screen B yesterday and it was removed today. Ask which remaining screen should open. /to-spec records an agreed answer. Sending the disagreement straight to a ticket leaves the implementer to choose product behavior.' },
            { type: 'example', title: 'An Atlas acceptance criterion', body: '“Given I left lesson A on screen three, opening Resume returns me to screen three. If that screen was removed, I land on the first screen of lesson A.” A new session can test both outcomes using this wording.' },
          ],
        },
        {
          id: 'implement-a-slice', title: 'Follow one ticket through review',
          blocks: [
            { type: 'walkthrough', label: 'Ship lesson resume in slices', frames: [
              { title: 'Choose a first ticket', body: 'Save the current screen and reopen it on the same device. That one ticket crosses storage and navigation and ends with something a learner can try. A second ticket can cover a saved screen that disappears after a course edit.' },
              { title: 'Make the behavior observable', body: 'Use /implement on the first ticket. With /tdd, start with a failing test: visit screen three, leave, then resume. Make it pass through the actual navigation entry point.' },
              { title: 'Review against the agreement', body: 'Use /code-review to check the change against the ticket and project standards. A test that only reads back a stored ID leaves the navigation behavior unverified.' },
            ] },
            { type: 'check', prompt: 'Try it on a different feature: what would a first ticket for bookmarks let a learner do?', answer: 'One possible slice is to bookmark a lesson, leave it, and reopen it from a saved list. Renaming and sorting bookmarks can each follow once there is a working list.' },
          ],
        },
      ],
    },
  ],
  quiz: {
    id: 'matt-pocock-skills-quiz', version: 2,
    questions: [
      { id: 'diagnose', type: 'mc', prompt: 'A saved checkpoint shows screen 3. Reopening reproducibly shows screen 1, although the team agreed it should show 3. What should the agent bring back first?', options: ['A new layout for resuming', 'A trace showing where screen 3 turns into screen 1', 'A spec asking the team to define Resume again'], answer: 1, explanation: 'The intended behavior is settled. A reproducible trace narrows the implementation fault.', review: { lessonId: 'pocock-idea-to-feature', screenId: 'research-or-prototype', title: 'Choose the evidence for a known failure' } },
      { id: 'q1', type: 'mc', prompt: 'In the Atlas repo, the team disagrees on what “resume” means. Which skill fits?', options: ['/to-tickets', '/grill-with-docs', '/code-review'], answer: 1, explanation: 'The interview can use the existing code and preserve an agreed definition for later work.', review: { lessonId: 'pocock-idea-to-feature', screenId: 'idea-or-feature', title: 'An idea and a feature start in different places' } },
      { id: 'q2', type: 'mc', prompt: 'You need to experience two ways of reentering a lesson to choose between them. What would settle this?', options: ['A cited storage API summary', 'A ticket for each database column', 'A small /prototype with both interactions'], answer: 2, explanation: 'Trying both interactions gives the team direct evidence about how each feels.', review: { lessonId: 'pocock-idea-to-feature', screenId: 'research-or-prototype', title: 'Choose evidence that can settle the question' } },
      { id: 'q3', type: 'mc', prompt: 'The resume behavior is agreed, but the build spans several sessions. What should travel between them?', options: ['A spec with acceptance criteria and tickets with dependencies', 'Only the prototype screenshots', 'Only the original brainstorming prompt'], answer: 0, explanation: '/to-spec preserves the intended behavior. /to-tickets makes the work and its dependencies explicit.', review: { lessonId: 'pocock-spec-to-implementation', screenId: 'small-feature-or-spec', title: 'Decide what the next session must know' } },
      { id: 'q4', type: 'mc', prompt: 'Which first ticket proves the learner can resume?', options: ['Add a storage key', 'Save a screen, leave the lesson, and reopen that screen through Resume', 'Style the Resume button'], answer: 1, explanation: 'The end-to-end slice exercises persistence and navigation through the learner’s entry point.', review: { lessonId: 'pocock-spec-to-implementation', screenId: 'implement-a-slice', title: 'Follow one ticket through review' } },
    ],
  },
}

const pocockPathBase: Subject = {
  id: 'matt-pocock-skills',
  title: 'Matt Pocock’s Engineering Skills',
  description: 'Choose a skill for the decision in front of you. Build a notes filter in Atlas, rehearse its release, then take a bookmark request from interview to release review.',
  accent: '#6A5AE0',
  tint: 'rgba(106,90,224,0.12)',
  nodes: [
    { id: 'workflow', title: 'Choose your next engineering step', prereqs: [], sections: [workflow] },
    ...pocockFieldGuide,
    { ...pocockRepoLab, prereqs: ['maintenance'] },
    playgroundTopic,
    {
      id: 'practice', title: 'Practice decisions and ship a different feature', prereqs: ['playground'],
      sections: [{
        id: 'pocock-simulation', title: 'Run the simulator',
        lessons: [
          {
            id: 'pocock-workflow-simulator', title: 'Practice Matt Pocock’s workflow', minutes: 6,
            screens: [{
              id: 'simulate-a-feature', title: 'Take a notes feature from idea to pilot',
              blocks: [{ type: 'pocock-simulator' }],
            }],
          },
        ],
        quiz: { id: 'pocock-simulation-quiz', questions: [] },
      }, pocockCapstone],
    },
  ],
}

export function movedPocockLesson(path: string) {
  const oldBase = '/web-dev/skills/matt-pocock-skills/'
  if (!path.startsWith(oldBase)) return
  const lesson = path.slice(oldBase.length)
  if (lesson === 'pocock-workflow-simulator') return '/matt-pocock-skills/practice/pocock-simulation/' + lesson
  return '/matt-pocock-skills/workflow/matt-pocock-skills/' + lesson
}

export const pocockPath = introduce(withPractice(pocockPathBase, pocockPathCases), pocockPathOpening, pocockPathProject)
