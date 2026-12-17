# Writing a course for Atlas

Start with a promise a learner can verify. In Critical Thinking, the first chapter promises that the reader can take a persuasive recommendation, separate what happened from what someone thinks it means, and make a decision they can defend. Reading six definitions would give us no evidence that the learner can do this.

## What the research changes about our writing

| Evidence | How to use it in a draft | Where the evidence stops |
| --- | --- | --- |
| [Abrami et al., 2015](https://doi.org/10.3102/0034654314551063) synthesized 341 critical-thinking effect sizes. The weighted mean was modest (Hedges’ g of 0.30). Realistic problems, dialogue and mentoring were associated with gains. | Give the learner a consequential choice. Let someone make a reasonable objection. Ask the learner to respond and reconsider. Where possible, have two people compare their reasoning. | An imagined conversation in a self-paced lesson gives the learner an objection to consider. It does not reproduce live dialogue or mentoring. |
| The [Institute of Education Sciences practice guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1) rates alternating worked solutions and attempts as supported by moderate evidence and asking deep explanatory questions by strong evidence. | Demonstrate the first inference. Leave the next for the reader. Ask why it follows and what would make it fail. | The guide spans subjects. It gives no universal number of steps or examples. |
| [How People Learn, chapter 3](https://www.nationalacademies.org/read/9853/chapter/6) explains how multiple contexts and contrasting cases support transfer. | Stay with a familiar example until the reasoning is clear. Change one condition. Then move to a new setting and ask which feature carries over. | Repeating one scenario with new names gives weak evidence of transfer. |
| [Agarwal, Nunes and Blunt, 2021](https://doi.org/10.1007/s10648-021-09595-9) reviewed 50 classroom experiments involving 5,374 learners. Retrieval practice generally helped learning. | Ask readers to recall an idea before showing the answer. Return to it in a later chapter after other material intervenes. | Classroom evidence cannot establish the best review interval for an individual Atlas learner. A correct recognition question alone cannot establish independent reasoning. |
| [Carnegie Mellon’s Eberly Center](https://www.cmu.edu/teaching/assessment/basics/alignment.html) offers practical guidance on aligning objectives, practice and assessment. | If the goal says “evaluate”, require a judgment and justification. Use a multiple-choice question to check a component of the judgment. | This is instructional design guidance. It supplies no effect estimate. |

These sources inform the design. The sequence, length, topic boundaries and interface choices below are Atlas editorial decisions. Verify them with actual readers.

## Plan the path before drafting lessons

1. **Identify the beginner.** Write what the learner already knows and what you cannot assume. Start with an experience they can recognize without a glossary.
2. **Draft the destination.** Write the final task and a sample successful response. Underline each decision it requires. Work backwards to the ideas and practice the learner needs.
3. **Order the prerequisites.** Put the discipline before its tools. Explain why a subject exists before introducing its parts. Define ordinary words with technical meanings, such as argument, before asking learners to analyze one.
4. **Give each chapter a question.** Write a sentence connecting the last answer to the next question. If the order can be shuffled freely, check whether you have built a reference collection instead of a course.
5. **Choose a recurring case and a transfer case.** The first reduces the amount of background a reader must relearn. The second tests whether the idea travels. Label invented numbers and scenarios.
6. **Draft one complete chapter.** Have a beginner attempt the final task. Revise the first point of confusion before repeating the format across a path.

## Give a lesson a beginning, middle and end

Open with a decision, a puzzle or an experience. State what the concept means early, in language the learner knows. Explain why it matters by showing what could go wrong without it. A path introduction should also tell the reader where the path goes and what they will eventually be able to do.

In the middle, follow a single example long enough to make the reasoning visible. Explain where each fact came from, what it licenses and what remains uncertain. Give the tempting mistake its strongest fair reading. Show the condition under which that answer would have worked. Use a diagram when relationships matter, a walkthrough when order matters and a comparison when two similar ideas keep getting confused.

At the end, ask the learner to make the next move before revealing yours. Explain what a good answer must contain, what other answers can work and why a tempting answer fails. End with the unresolved question that motivates the next lesson. Use natural headings specific to the subject. The reader should never have to wade through a fixed list of headings to find an explanation.

### Choose the lesson shape

| Purpose | Reader experience | Evidence the lesson worked |
| --- | --- | --- |
| Orientation | Recognize the problem, learn the central idea, see the path ahead | Explain what the discipline helps them do and name a situation where it matters |
| Foundation | Define a concept, contrast it with its nearest neighbor and unpack the mechanism | Explain a new example and a counterexample in their own words |
| Tutorial | Follow a demonstration, predict an intermediate result and finish a variation | Produce and inspect an outcome without copying the entire solution |
| Deep dive | Examine assumptions, alternative explanations, limits and edge cases | Explain when an earlier rule would fail |
| Workshop or case study | Make a decision on unfamiliar material, meet an objection and revise | Defend a decision using evidence and describe what would change it |

Word and screen targets in the content audit are prompts for editorial review. Never stretch an example, split a paragraph or lower a depth classification to satisfy a count. Read consecutive screens aloud. Remove repeated introductions and unexplained switches of setting.

## Reference chapter for Critical Thinking

The [opening chapter](../src/data/criticalFoundations.ts) uses a fictional decision about a library. The [full path](../src/data/criticalThinking.ts) moves from arguments to fallacies and biases, then evidence, numbers and decisions. Learners review a software proposal before returning to the library for a board vote.

| Lesson | What the learner practices | How the next lesson builds on it |
| --- | --- | --- |
| What is critical thinking? | Distinguish a deliberate judgment from automatic agreement or suspicion | The learner needs a way to examine the first impression |
| How do we get from a fact to a decision? | Separate observation, interpretation and recommendation. Revise a judgment after new evidence | The learner now has a method to try on a different decision |
| What would change your mind? | Write and revise a recommendation about a school breakfast program | Compare the reasons you wrote with your first impression |
| When should you trust your first impression? | Separate an initial belief from the evidence that might change it | The learner brings two competing positions to the argument lesson |
| What is an argument? | Distinguish a supported claim from a disagreement or explanation | The learner is ready to identify premises and conclusions in less tidy examples |

The opening workshop asks for a written recommendation. The built-in quiz checks supporting distinctions and links each miss to its teaching screen. Ask a learner to revisit their recommendation a few days later, without looking at the model answer. The final project asks learners to reconstruct the method, defend a choice between two shifts and revise their memo when new evidence arrives.

### Editorial review before publishing

- Can a beginner find the definition and explain its purpose before the first technical exercise?
- Does the worked example show the hardest step? Ask a reviewer to point to the sentence that explains it.
- Does the final task change the context or conditions enough to require reasoning?
- Does each distractor reflect a recognizable error? Does feedback explain the error and link to the relevant screen?
- Are uncertain claims, fictional scenarios and real sources distinguishable?
- Can an existing learner still open an old note or quiz review link? Preserve stable identifiers when revising published lessons.

For a reader trial, give someone only the stated prerequisites and the lesson. Record the first point at which they ask for help. Ask for an explanation in a new setting and record the reason behind the answer. Revise the teaching where they guessed, then try another case. Automated checks validate structure and links. They cannot tell us whether a learner understands.

## Implementation notes and earlier examples

## What DataCamp does

| Where to look | What happens | What Atlas can borrow |
| --- | --- | --- |
| A track | SQL Fundamentals moves from initial queries toward joins, analysis, and database design. It also lists an applied project. [Track syllabus](https://www.datacamp.com/tracks/sql-fundamentals) | Give the path a destination. Show how the result of one course prepares the learner for a later task. |
| A course blueprint | DataCamp’s BI instructor guide asks authors to identify the audience, likely mistakes, datasets, lesson objectives, and chapter-ending exercises. Authors build one complete lesson and then revisit the outline. [BI course design process](https://instructor-support.datacamp.com/en/articles/5442510-the-bi-course-spec-process-and-readme-template) | Draft the final challenge and one representative lesson before writing the whole course. Use that lesson to find prerequisites the outline assumed. |
| Two consecutive activities | A SQL demonstration uses employee hiring years to explain how duplicate values disappear, then shows what happens when the query selects two fields. In the next activity the learner fills in a partial query to find distinct authors in a library. [Demonstration](https://campus.datacamp.com/courses/introduction-to-sql/querying?ex=5) · [Practice](https://campus.datacamp.com/courses/introduction-to-sql/querying?ex=6) | Pair a demonstration with a learner action. Change the data or context while keeping the underlying reasoning recognizable. Give the learner a chance to act before revealing the result. |

DataCamp’s BI guide specifies two lessons per chapter and explicitly distinguishes its BI format from its programming courses. Atlas should choose chapter boundaries by the task a learner can complete. A chapter count, video length, or word budget would be a local editorial choice. [BI outline guidance](https://instructor-support.datacamp.com/en/articles/5445465-the-course-outline-for-bi-courses)

## Why include both explanation and practice?

In a study of learners working through mechanics examples, Chi and colleagues observed that more successful problem solvers connected individual steps to underlying principles as they explained the examples to themselves. In a separate experiment with science texts, Karpicke and Blunt found that retrieval practice improved later performance, including on inference questions. For Atlas, this suggests two distinct prompts. During the example, ask “Why did that particular step change the result?” Later, give a fresh case without the worked answer in view. These studies examined other subjects, so the specific course design below is a proposal for Atlas. [Chi et al.](https://onlinelibrary.wiley.com/doi/10.1207/s15516709cog1302_1) · [Karpicke and Blunt](https://learninglab.psych.purdue.edu/downloads/2011/2011_Karpicke_Blunt_Science.pdf)

## Course structure for Atlas

Atlas stores a path as a subject with topics, sections, lessons, screens, and content blocks. A section qualifies as published when it contains lessons, every lesson contains screens, and every screen has content. The authorship mapping below uses an existing topic node as a course-sized unit. [Content types](../src/data/content.ts) · [Publication check](../src/data/learningFlow.ts)

| Unit | What the author decides | Example |
| --- | --- | --- |
| Path / subject | Who is this for? What larger task will the learner ultimately handle? What capabilities build on one another? | System Design prepares a developer to design and defend a reporting service under a stated workload. |
| Course / topic node | Give the entry skills, a recurring scenario, the final deliverable, and criteria for a good answer. | For a course on serving report reads, assume the learner can follow an HTTP request. Finish with a data-flow sketch and a prediction about a restart or a rename. |
| Chapter / section | Group lessons around one milestone. End with a fresh case that combines their decisions. | Trace a request across two API instances, identify shared state, then decide where a cached read can help. |
| Lesson | Teach one capability the learner can demonstrate. Include the mechanism, a worked case, an independent attempt, and explanatory feedback. | Given a sequence of reads and writes, predict which report title a visitor sees and explain which operation determines it. |
| Screen | Answer one question. Give it a title a learner can use to find the explanation again. | “How can yesterday’s title return after we cleared the cache?” |
| Block | Choose the format that makes the reasoning visible. | Use a walkthrough for event order, code plus expected output for implementation, and a revealable check for a prediction. |

### Write the explanation a beginner needs

Open with something the learner can picture. Give them a question worth answering before introducing the technical term. Use the same example as you explain each step so the reader can follow what changed and why.

**Too brief**

> A cache hit reduces database load. A higher hit rate improves performance.

**Worked explanation**

> Ten people open the same report. How many times does the app need to fetch its title from the database?
>
> Suppose the app starts with an empty cache, a place where it keeps a copy of the title. The first visitor finds no copy. The app reads the title from the database and saves it in the cache. That unsuccessful lookup is a *cache miss*.
>
> The other nine visitors arrive after the copy is ready and before it expires. Each time, the app finds the title in the cache. That’s a *cache hit*. Nine of the ten lookups were hits, so the hit rate was 90%. The database handled just one title read.
>
> What if all ten visitors arrive before the first copy is ready? If each request checks the empty cache and starts its own database read, the database can receive ten reads. The timing of the requests explains why the same number of visitors can produce very different workloads.

When revising, look for the sentence where the learner is most likely to ask “How did you get that?” Show the calculation, trace the change, or describe what they should hear or see. If a common wrong answer sounds reasonable, explain which assumption would make it true. End by connecting the result to the next decision the learner will make.

### Give learners a choice about depth

Write the simplest complete explanation first. Define the term in language the learner already knows. Show where the inputs came from, how each consequential step changes the state, what comes out, and under which assumptions. When a sentence hides a second mechanism, give that mechanism its own example or screen.

Then offer specific questions a learner might actually ask. Someone who wants to see the mechanics can open a walkthrough. Someone who understands the mechanism can try a harder case. Someone implementing it can inspect a short snippet with inputs and expected outputs. A source link should say what question it helps answer. Keep concepts needed for the quiz on the required route.

Atlas already renders step-through frames, static code, comparisons, links, and checks whose answers open on demand. An author can offer several independent challenge prompts on one screen today. Authors can also attach a JavaScript exercise with editable starter code, test inputs, expected return values, and a hint. The Matt Pocock notes project shows how a learner’s choice can lead to different implementation exercises and release decisions. [Coding exercises](../src/data/codeExercises.ts) · [Branching notes project](../src/data/notesWorkflow.ts) [Block renderer](../src/components/BlockRenderer.tsx) · [Lesson navigation](../src/pages/LessonPage.tsx)

### Turn an example into a simulation

Give the learner a decision with at least two defensible answers. Write down what each choice changes in the next scene: the evidence available, the task, the acceptance test, or the outcome. In the notes project, choosing text search helps someone who remembers a word. Choosing a group picker helps someone who remembers the lesson. Each leads to a different prototype trial, function to implement, and pilot population. Let learners revisit the fork and compare the consequences.

For a coding task, give the learner a function signature, inputs they can inspect, and a behavioral contract. Start with a plausible incomplete implementation. Show expected and received values after each run so the learner can explain a failure and fix it. Carry the passing implementation into the decision record. Label fictional user trials and release metrics as simulated evidence.

## Worked outline: caching report titles

The System Design pilot teaches cache reads, invalidation after a rename, and database load in three lessons. Its section quiz links each answer to the screen that teaches the underlying mechanism. [Lessons and quiz](../src/data/systemDesign.ts)

The outline below illustrates the three teaching goals. Start with a database containing report 17, titled *Q1 sales*, and an empty cache. Assume all requests in the example are already authorized for the same workspace.

| Lesson | Worked example | Learner turn and feedback |
| --- | --- | --- |
| **1. Follow two reads** | The first lookup misses, so the API reads *Q1 sales* from the database, copies the title into the cache, then returns it. The next lookup finds that copy. Trace the database and cache side by side. | Ask which store handles the third read if the entry has expired. Reveal that the API checks the cache, then reads the database on the miss. An expired entry makes a future read do work again. |
| **2. Explain how an old title returns** | Rename the report to *Q2 sales*. Show why a cached copy survives a database change until it is removed or expires. Then walk through the paused reader case below. | Move the reader’s database read to after the writer commits. Ask which title it puts in the cache. It reads *Q2 sales* and stores that value. The order of the read matters. |
| **3. Estimate how many reads reach the database** | Of 100 requests, 95 hits leave five misses. With one database read per miss, 1,000 requests per second at the same hit rate produce 50 database reads per second. | Try 400 requests per second at 75% hits. Reveal 100 database reads per second and the assumption behind it. Then ask what happens during a cold start, when the previous hit rate no longer describes the workload. |

**Inside lesson 2.** A reader misses the cache and reads *Q1 sales* from the database, then pauses before storing the result. A writer commits *Q2 sales* and clears the cached entry. Now pause the walkthrough and ask, “When the reader resumes, what will the next visitor see?” The reader still holds *Q1 sales* and writes it into the cache. A visitor arriving before that entry expires or is cleared can see the old title. Clearing an entry removes the copy present at that moment. An already-running request can still put its own copy there afterward.

**Optional exploration.** Offer “Move the pause” to trace another event order, “Follow one request in pseudocode” to connect each cache operation to its caller, and “Try a colder cache” to vary the hit rate. The first two explore correctness and implementation. The last explores capacity.

**Section challenge.** Give the learner a fresh case with a renamed dashboard and a rise in database reads after a cache restart. Ask for a timeline explaining how an old title could reappear and an estimate of the steady-state database load at 600 reads per second and an 80% hit rate. A good answer separates the stale-value sequence from the load calculation, identifies the delayed write, predicts 120 database reads per second under the stated assumptions, and explains why the estimate changes immediately after the restart. Put the timeline in a self-check and map each quiz item to the screen that taught its reasoning.

## Copyable author brief

| Fill this in before drafting | What to write |
| --- | --- |
| Learner and entry skills | “This is for ___, who can already ___.” Link an earlier lesson if a concrete prerequisite is needed. |
| Outcome and assessment | “Given ___, the learner can ___.” Specify the final prompt and what counts as a defensible answer. |
| Course sequence | For each section, name the milestone. For each lesson, name the decision it teaches and where the learner will use it next. |
| Opening question | Describe a situation the learner recognizes. What would they want to predict or explain? |
| Teaching example | Supply the initial state, intermediate changes, expected result, and the reason for the least obvious step. |
| Independent attempt | Change a meaningful condition. Write the prompt, likely mistake, feedback, and teaching screen to revisit. |
| Exploration | Give each optional case, implementation, experiment, or reading a descriptive question. Put essential reasoning in the lesson itself. |

Before publishing, have a fresh reader try the final task using only the stated prerequisites and the required lessons. Where they guess, identify the missing explanation. Where they simply repeat a worked answer, change a condition. Where two sections teach the same decision, combine them or give the later one a genuinely harder job.
