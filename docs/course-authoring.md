# How to organize a course in an Atlas path

Design the final task first. Name what the learner will be able to produce, predict, diagnose, or decide. Work backwards to the lessons that teach those decisions. Keep the required route self-contained and give learners specific ways to explore a concept further.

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
