import type { CaseStudy } from './expand'

export const pocockPathCases = {
  "pocock-idea-to-feature": {
    "question": "Which question is blocking the next decision?",
    "mechanism": "A learner asks for folders. That is a proposed solution. Find out what they were trying to do when the current experience failed before deciding what to build.",
    "example": "The learner remembers the word latency but cannot recall the course. An interview can establish what clues they remember. A repository investigation can establish whether notes already store lesson titles. A prototype can test whether those clues are enough.",
    "prompt": "Which activity should come first when the complaint is still vague?",
    "feedback": "Ask for the last concrete failed attempt. Looking up the storage model cannot tell you what the learner remembers."
  },
  "pocock-spec-to-implementation": {
    "question": "What makes a feature ready to implement?",
    "mechanism": "Translate the agreed behavior into one observable success and one boundary case. Choose a small slice that a reviewer can use from beginning to end.",
    "example": "A learner types a phrase into path notes, sees matching entries and opens the original lesson. An empty search restores the complete list. This defines a usable search flow before adding ranking or saved filters.",
    "prompt": "What evidence should accompany implementation?",
    "feedback": "Show a failing example that now passes, a nonmatching query, clearing the input and a check that existing notes remain unchanged."
  },
  "pocock-open-the-repo": {
    "question": "Where would you look for a missing note?",
    "mechanism": "Trace one concrete note through the user action, state update, storage and list filter. At each step record the identifier used to retrieve it.",
    "example": "A note appears immediately after saving but disappears when reopening the panel. The saved record still exists under its path ID. The reopened view filters by a lesson ID. Comparing those values locates the mismatch without changing the editor.",
    "prompt": "What observation would point elsewhere?",
    "feedback": "If the record never reached storage, investigate the write and error handling before adjusting the display filter."
  },
  "pocock-plan-notes": {
    "question": "How do you turn a complaint into a bounded ticket?",
    "mechanism": "Describe the user’s situation, the failed behavior and the observable outcome. Keep implementation guesses separate from acceptance criteria.",
    "example": "A learner remembers a word from an old note. The ticket asks for case-insensitive matching inside the current path and an empty state for no matches. Cross-account sync and fuzzy matching remain separate decisions.",
    "prompt": "Which example would expose the scope boundary?",
    "feedback": "Create notes with the same word in two paths. Searching one path should return only its matching note."
  },
  "pocock-deliver-notes": {
    "question": "What should the next engineer be able to verify?",
    "mechanism": "A handoff identifies what changed, what evidence exists and which uncertainty remains. Include a short path through the product that someone else can repeat.",
    "example": "An engineer reports that filtering works in the notes panel and provides a test covering mixed case. They also record that a mobile keyboard check remains open. The next person can verify the outstanding interaction without rediscovering the feature.",
    "prompt": "Why avoid declaring mobile support complete?",
    "feedback": "A passing data transformation test cannot establish that the keyboard leaves the result visible on a small screen."
  },
  "pocock-play-brief": {
    "question": "What is the smallest useful product question?",
    "mechanism": "A brief should identify the person, the situation and the result that would improve their experience. Delay solution detail until those are understood.",
    "example": "A learner preparing for an interview wants to revisit an explanation saved last week. They can remember the topic but cannot find the note. Measure whether they can reopen the right passage without browsing unrelated lessons.",
    "prompt": "What would count as a misleading success?",
    "feedback": "Opening any note quickly. The task is successful only when the learner reaches the intended passage.",
    "assessment": {
      "prompt": "Opening any note proves the learner found the intended passage.",
      "answer": false
    }
  },
  "pocock-play-inspect": {
    "question": "How do you avoid changing the wrong layer?",
    "mechanism": "Inspect the point where the user sees the problem and follow the data backward until the expected and actual values first diverge.",
    "example": "A search view shows no results for a saved term. The records arrive correctly, but the display uses only the first page of notes. Adding a second search input would preserve the same incomplete data source.",
    "prompt": "What should a regression fixture include?",
    "feedback": "A match outside the initial page. A one-page fixture cannot demonstrate that the fix covers the original problem.",
    "assessment": {
      "prompt": "A result beyond the first page can reveal incomplete search coverage.",
      "answer": true
    }
  },
  "pocock-play-interview": {
    "question": "Which interview question produces usable evidence?",
    "mechanism": "Ask people to reconstruct a recent action. Specific details about what they saw, tried and remembered help distinguish several plausible solutions.",
    "example": "Instead of asking whether tags sound helpful, ask the learner to find yesterday’s note while describing what they remember. They search for a word copied from a diagram and ignore the lesson title.",
    "prompt": "What follow-up separates a habit from an isolated event?",
    "feedback": "Ask about a second retrieval attempt involving a different note and compare which clues the learner used.",
    "assessment": {
      "prompt": "Observing a recent retrieval attempt can reveal clues a preference question misses.",
      "answer": true
    }
  },
  "pocock-play-evidence": {
    "question": "How do two pieces of evidence disagree?",
    "mechanism": "Separate observed behavior from stated preference. Each can answer a different design question.",
    "example": "In a simulated study, four learners say they like folders. During a timed task three begin by typing a remembered phrase. Folders may still help organization while search supports retrieval. Record both outcomes without treating them as a single vote.",
    "prompt": "Which task would test organization specifically?",
    "feedback": "Ask learners to sort newly created notes and explain where they expect to find each one later.",
    "assessment": {
      "prompt": "Stated interest in folders proves they offer the fastest retrieval method.",
      "answer": false
    }
  },
  "pocock-play-prototype": {
    "question": "What does the prototype need to make real?",
    "mechanism": "Build the interaction that distinguishes the alternatives. Use fixtures for everything else that cannot change the decision.",
    "example": "A text filter and a lesson picker both search the same twelve fictional notes. Give learners one task where they remember a phrase and another where they remember only a lesson. Change the order across participants to reduce practice effects.",
    "prompt": "Why use the same notes in both versions?",
    "feedback": "Otherwise one interface might appear easier simply because its dataset contains more recognizable examples.",
    "assessment": {
      "prompt": "Comparing two controls requires using unrelated content for each prototype.",
      "answer": false
    }
  },
  "pocock-play-spec": {
    "question": "Can a reviewer decide whether the spec passed?",
    "mechanism": "Replace adjectives with inputs and observable results. Include what happens when the user reverses an action.",
    "example": "The spec says entering CACHE shows a note containing cache, preserves its original spelling and leaves unrelated notes hidden. Clearing the field restores the prior ordering. The reviewer can verify each clause with a small fixture.",
    "prompt": "Which ambiguity remains for a query containing only spaces?",
    "feedback": "Specify whether to trim the query and treat it as empty. Capture that decision with an example.",
    "assessment": {
      "prompt": "A concrete example of whitespace input can settle the expected empty state.",
      "answer": true
    }
  },
  "pocock-play-tickets": {
    "question": "Where should the first ticket end?",
    "mechanism": "A useful first slice reaches an outcome someone can try. Split later improvements along behavior boundaries so each change can be verified independently.",
    "example": "The first ticket searches loaded notes and opens a selected result. The next adds highlighting. A third expands retrieval to another agreed scope. Search already has a usable outcome before highlighting exists.",
    "prompt": "What is weak about a ticket that only creates an unused helper?",
    "feedback": "It can be a development task, but a user cannot yet demonstrate the requested behavior or validate the integration.",
    "assessment": {
      "prompt": "An isolated helper always gives users a working end-to-end feature.",
      "answer": false
    }
  },
  "pocock-play-build": {
    "question": "Which test should fail before you edit the code?",
    "mechanism": "Select a small example that fails for the same reason as the learner’s report. Confirm the failure is about behavior rather than setup.",
    "example": "A note says Cache policy. The input cache returns nothing. A test first verifies that the fixture is present with an empty query, then checks the lowercase match. Normalize both sides for comparison while preserving the displayed text.",
    "prompt": "Why keep the original casing in the assertion?",
    "feedback": "A fix that permanently rewrites the saved note would otherwise appear successful.",
    "assessment": {
      "prompt": "A case-insensitive search can preserve original spelling.",
      "answer": true
    }
  },
  "pocock-play-review": {
    "question": "What could pass the helper tests and fail in the product?",
    "mechanism": "A pure filter can produce the right list while the surrounding component opens the wrong item. Follow the selected identity through the complete interaction.",
    "example": "Filtering hides the first two notes. The new first result is the third original record. A click handler still using the original array index opens the wrong lesson. Use the selected record’s stable ID.",
    "prompt": "Which test would catch this?",
    "feedback": "Filter a three-note fixture to a single later item and verify the destination after activating it.",
    "assessment": {
      "prompt": "A filtered list can open the wrong note when its selection uses unfiltered positions.",
      "answer": true
    }
  },
  "pocock-play-preview": {
    "question": "What makes a preview useful to a reviewer?",
    "mechanism": "Provide a reproducible starting state, a short task and the expected result. Include a boundary case that requires genuine observation.",
    "example": "The preview contains two notes with the same title from different lessons. The reviewer searches by body text and opens the matching lesson. On a narrow screen they repeat the task with the keyboard visible.",
    "prompt": "Why include duplicate titles?",
    "feedback": "A lookup that accidentally uses display text as identity can pass with unique titles and fail in normal use.",
    "assessment": {
      "prompt": "Unique titles are enough to expose every bug caused by duplicate titles.",
      "answer": false
    }
  },
  "pocock-play-rollout": {
    "question": "When would you stop a rollout?",
    "mechanism": "Choose an observable failure and a response before the release begins. Distinguish feature adoption from harm to existing work.",
    "example": "In a simulated pilot, search usage rises but note saves begin failing for some accounts. Disable the new interaction, preserve existing records and verify saving recovers before increasing exposure.",
    "prompt": "Why avoid relying only on search usage?",
    "feedback": "A feature can be popular while breaking an essential neighboring workflow. Track save success and data integrity separately.",
    "assessment": {
      "prompt": "Rising usage justifies continuing a release that loses saved notes.",
      "answer": false
    }
  },
  "pocock-play-retro": {
    "question": "What decision should follow the pilot?",
    "mechanism": "Compare the result with the original user problem. Identify who benefited, who struggled and what evidence would change the next decision.",
    "example": "In a simulated trial, phrase searches become faster but learners who remember only a diagram still struggle. The team keeps text search and tests lesson grouping for the second group before adding more search syntax.",
    "prompt": "What should the retrospective preserve?",
    "feedback": "The original hypothesis, segmented results, unresolved question and one next experiment with an owner.",
    "assessment": {
      "prompt": "A pilot can justify different next steps for users who remember different clues.",
      "answer": true
    }
  },
  "pocock-workflow-simulator": {
    "question": "How should you replay a workflow decision?",
    "mechanism": "Choose a different path through the simulation and compare the evidence it produces. Focus on what became knowable after each choice.",
    "example": "Start once with a repository inspection and once with a learner interview. The first reveals available data. The second reveals remembered clues. A decision about whether to search lesson titles depends on both kinds of information.",
    "prompt": "When does more inspection stop helping?",
    "feedback": "When the remaining uncertainty concerns user behavior that the repository cannot show. Switch to observation or a trial.",
    "assessment": {
      "prompt": "Repository inspection and user interviews can resolve different uncertainties.",
      "answer": true
    }
  },
  "pocock-ship-bookmarks": {
    "question": "What could make a bookmark appear to work when it failed?",
    "mechanism": "Separate temporary display state from the saved record and the ability to recover it later.",
    "example": "A bookmark icon fills immediately on click. The simulated storage write fails. A reliable experience surfaces the error and allows another attempt. A successful test also reloads the page and opens the saved destination.",
    "prompt": "Which case tests removal?",
    "feedback": "Save two distinct bookmarks, remove one and reload. The remaining bookmark should still open its original lesson."
  },
  "pocock-setup-matt-pocock-skills": {
    "question": "How do you verify a skill is available in a project?",
    "mechanism": "Check what the active environment can discover and read the relevant instructions before relying on a skill name. Installation and successful invocation are separate observations.",
    "example": "A teammate has a repository-specific review procedure. Another checkout lacks it. Compare the skill locations available in each session, then try a harmless read-only task with a known expected result.",
    "prompt": "What should a setup note record?",
    "feedback": "The intended scope, source, verification result and any project-specific configuration needed to reproduce it.",
    "assessment": {
      "prompt": "Installing a procedure on one computer proves every project session can invoke it.",
      "answer": false
    }
  },
  "pocock-ask-matt": {
    "question": "What makes an advice request answerable?",
    "mechanism": "Present one decision, the constraints and the alternatives already considered. Ask which evidence would change the recommendation.",
    "example": "A team can store a selected lesson in the URL or local state. Shared links must open the lesson directly, while temporary filters need no sharing. The constraints make a URL useful for the lesson and local state plausible for the filters.",
    "prompt": "What would change the filter decision?",
    "feedback": "If teachers need to share a filtered view, the filter becomes part of the shareable state.",
    "assessment": {
      "prompt": "Shareable filters can change where filter state belongs.",
      "answer": true
    }
  },
  "pocock-grill-me": {
    "question": "Which assumption should an interview challenge first?",
    "mechanism": "Look for the unanswered question that would change the design most. Ask it before discussing secondary preferences.",
    "example": "A team debates colors for note folders. One question reveals that notes can belong to several lessons. A strict single-folder hierarchy would force an arbitrary choice or duplicate records.",
    "prompt": "What should the next question establish?",
    "feedback": "Ask whether learners expect one shared note that updates everywhere or independent copies. That choice determines identity and editing behavior.",
    "assessment": {
      "prompt": "Choosing folder colors resolves whether a note can belong to several lessons.",
      "answer": false
    }
  },
  "pocock-grill-with-docs": {
    "question": "How can documentation settle a disagreement?",
    "mechanism": "Look for a decision record addressing the exact disputed behavior. Check its date, scope and whether later work superseded it.",
    "example": "A proposal assumes notes are global. A current product decision scopes them to a learning path. A design sketch shows a global search box but never specifies results. Treat the explicit decision as stronger evidence and raise any desired scope change separately.",
    "prompt": "What if two current decisions conflict?",
    "feedback": "Identify the conflicting clauses and ask the responsible person which governs this feature. Avoid silently combining inconsistent rules.",
    "assessment": {
      "prompt": "A current written scope decision can clarify an ambiguous sketch.",
      "answer": true
    }
  },
  "pocock-grilling": {
    "question": "How do you know a question is worth asking?",
    "mechanism": "A good question changes the next action depending on the answer. Write the two possible branches before asking it.",
    "example": "If notes must work offline, the design needs local persistence and a reconciliation plan. If the feature is online-only, the first slice can use a server read. Both answers lead to visibly different work.",
    "prompt": "Which question could wait?",
    "feedback": "The exact empty-state illustration can wait while offline behavior determines the data model.",
    "assessment": {
      "prompt": "A question is especially valuable when its answers lead to different designs.",
      "answer": true
    }
  },
  "pocock-domain-modeling": {
    "question": "What is the difference between a note and a highlight?",
    "mechanism": "A domain model gives separate names to things with different identities, rules or lifetimes. Test the distinction against an edit or deletion.",
    "example": "A learner highlights a passage and attaches a note. A course revision removes the passage. The learner still wants the note. Store the note independently and treat its link to the original text as a reference that may become unresolved.",
    "prompt": "What happens when the learner removes the highlight?",
    "feedback": "Follow the separate deletion rule for the note. Removing a reference should not silently destroy independent writing.",
    "assessment": {
      "prompt": "Removing a highlight must always destroy an independent note linked to it.",
      "answer": false
    }
  },
  "pocock-research": {
    "question": "Which source can answer the research question?",
    "mechanism": "Match the evidence to the claim. Source code reveals current behavior, documentation describes intended contracts and observations reveal how people actually use the result.",
    "example": "A proposal assumes every note has a lesson ID. The type declaration permits missing IDs. Check existing records or fixtures to find whether path-only notes exist before requiring the field in search.",
    "prompt": "Why record a counterexample?",
    "feedback": "One valid path-only note disproves the universal assumption and gives the implementation a concrete compatibility test.",
    "assessment": {
      "prompt": "A valid path-only note supports the assumption that all notes have a lesson ID.",
      "answer": false
    }
  },
  "pocock-prototype": {
    "question": "What should you throw away after a prototype?",
    "mechanism": "Preserve the decision evidence and any reusable fixtures. Treat shortcuts taken to make the experiment cheap as unresolved engineering work.",
    "example": "A static prototype proves learners recognize grouped results. Its array contains only twelve notes and no account isolation. Keep the interaction findings, then evaluate the real query and permission boundaries before shipping.",
    "prompt": "Does a fast prototype establish production performance?",
    "feedback": "No. Measure the real data volume, retrieval path and rendering cost.",
    "assessment": {
      "prompt": "A successful interaction prototype can leave production performance unverified.",
      "answer": true
    }
  },
  "pocock-to-spec": {
    "question": "How does a decision become an acceptance criterion?",
    "mechanism": "Start with a concrete initial state, an action and an outcome someone can verify without knowing the implementation.",
    "example": "Two notes contain the word cache in different paths. A learner searches in path A. Only A’s note appears and opening it restores the original lesson. This captures both filtering and navigation.",
    "prompt": "What should the spec say about a missing lesson?",
    "feedback": "Define a recoverable fallback, such as opening the saved note with a clear message that the original lesson moved.",
    "assessment": {
      "prompt": "Acceptance criteria can describe outcomes without prescribing storage internals.",
      "answer": true
    }
  },
  "pocock-to-tickets": {
    "question": "How do you order work with dependencies?",
    "mechanism": "Identify the earliest slice that tests the riskiest assumption. Make later tasks depend only on capabilities they genuinely consume.",
    "example": "A team wants search, highlighting and keyboard navigation. The first slice returns matching note identities. Both later features consume those identities, but neither needs to wait for the other once selection behavior is stable.",
    "prompt": "When should keyboard behavior be in the first slice?",
    "feedback": "When the basic result list cannot be operated accessibly without it. Essential access belongs in the minimum usable flow.",
    "assessment": {
      "prompt": "Highlighting must be implemented before a plain list can display matches.",
      "answer": false
    }
  },
  "pocock-wayfinder": {
    "question": "How do you find the right entry point in unfamiliar code?",
    "mechanism": "Start from a visible label or route and follow a concrete event toward the state owner. Record where the direction of data changes.",
    "example": "A learner clicks Save. The button calls an editor callback, the callback updates a store and a persistence adapter writes the record. A defect after reload points toward the write or read boundary.",
    "prompt": "Why avoid beginning with a broad rewrite?",
    "feedback": "Tracing narrows the uncertainty. A rewrite can change several boundaries before you know which one failed.",
    "assessment": {
      "prompt": "Tracing a save through the storage boundary can narrow a reload defect.",
      "answer": true
    }
  },
  "pocock-triage": {
    "question": "How do you separate urgency from effort?",
    "mechanism": "Prioritize by consequence, affected users and available workarounds. Estimate implementation cost separately.",
    "example": "A slightly misaligned icon affects every visit. A rare save failure loses a learner’s writing permanently. The second issue can warrant earlier attention despite fewer reports because recovery is impossible.",
    "prompt": "What new evidence could change the ranking?",
    "feedback": "A reliable recovery mechanism would reduce the loss severity. Verify it before downgrading the incident.",
    "assessment": {
      "prompt": "Report count alone captures the cost of irreversible data loss.",
      "answer": false
    }
  },
  "pocock-to-questionnaire": {
    "question": "Which questions belong in a questionnaire?",
    "mechanism": "Ask about one behavior at a time and offer choices that lead to different decisions. Give people a way to describe a case you missed.",
    "example": "A question asking whether search is fast and easy mixes speed with understanding. Split it into time to locate a note and whether the learner recognized the right result. Record failed attempts as well as successes.",
    "prompt": "Why ask about the last real attempt?",
    "feedback": "A recent event provides context and concrete details that a general preference may omit.",
    "assessment": {
      "prompt": "Asking separately about speed and recognition can reveal different problems.",
      "answer": true
    }
  },
  "pocock-implement": {
    "question": "Where should implementation begin?",
    "mechanism": "Choose a small behavior that crosses the real boundaries and gives rapid feedback. Preserve unrelated behavior while changing it.",
    "example": "A note filter first handles an exact phrase on a real list. Opening a result still uses the existing navigation handler. After verifying that flow, add case handling and an empty result state.",
    "prompt": "Why keep the existing handler?",
    "feedback": "It already owns routing and history. Reusing it reduces the chance of introducing a second navigation rule.",
    "assessment": {
      "prompt": "Adding a search result always requires replacing the navigation handler.",
      "answer": false
    }
  },
  "pocock-implement-spec": {
    "question": "What if the code contradicts the spec?",
    "mechanism": "Identify whether the discrepancy concerns a settled product decision or an implementation assumption. Make the conflict visible before encoding it in multiple places.",
    "example": "A spec requires path-only notes to remain visible. Existing rendering assumes every result has a lesson. Keep path-only records and give them a path destination, then add an example exercising that case.",
    "prompt": "When would clarification be necessary?",
    "feedback": "If the spec requires a lesson destination for every result while also allowing records with no lesson, the desired fallback is genuinely unresolved.",
    "assessment": {
      "prompt": "Conflicting requirements for notes without a destination can require a product decision.",
      "answer": true
    }
  },
  "pocock-tdd": {
    "question": "How can a failing test guide the next edit?",
    "mechanism": "Make the failure specific enough to identify the missing behavior. Run it before writing the production change and again after the smallest correction.",
    "example": "A search for CACHE should find a note containing Cache. The failing assertion shows an empty result. Normalize only the comparison and rerun the test. Add a second assertion that the original spelling remains unchanged.",
    "prompt": "When is refactoring appropriate?",
    "feedback": "After the behavior passes. Keep the assertions running while simplifying duplicate comparison logic.",
    "assessment": {
      "prompt": "A test that never failed establishes that it would have detected the original bug.",
      "answer": false
    }
  },
  "pocock-diagnosing-bugs": {
    "question": "Which observation separates two possible causes?",
    "mechanism": "List competing explanations and design a check whose outcomes point in different directions.",
    "example": "A saved note disappears after reload. The write might have failed or the restored list might exclude it. Inspect the saved record before the view filter runs. Finding it there shifts attention to restoration and filtering.",
    "prompt": "What if the record exists under another account?",
    "feedback": "Investigate how account identity was chosen during saving and restoration. Avoid broadening the filter across accounts.",
    "assessment": {
      "prompt": "Finding a saved record before filtering helps distinguish a display issue from a failed write.",
      "answer": true
    }
  },
  "pocock-code-review": {
    "question": "What should a review finding explain?",
    "mechanism": "Connect a changed line to a specific user-visible consequence and the conditions that trigger it. Provide evidence the author can reproduce.",
    "example": "A new sort mutates the shared notes array. Opening search changes the order on the main notes page even after search closes. A fixture with three deliberately ordered notes exposes the side effect.",
    "prompt": "How could the author verify a fix?",
    "feedback": "Compare the original order before and after a search and check that the filtered view still sorts correctly.",
    "assessment": {
      "prompt": "A reproducible change in another view can justify a finding about in-place sorting.",
      "answer": true
    }
  },
  "pocock-pr": {
    "question": "What does a reviewer need in a pull request?",
    "mechanism": "Summarize the user-visible change, explain the important decision and list verification that actually occurred. Keep untested cases explicit.",
    "example": "A change preserves note order by sorting a copy. The description includes the original reproduction, the passing regression test and a short manual check across two paths. It also records that offline behavior was unchanged.",
    "prompt": "Why include the original reproduction?",
    "feedback": "A reviewer can compare the reported failure with the proposed outcome without reconstructing the issue from the diff.",
    "assessment": {
      "prompt": "A reviewer can infer all manual checks performed from the source diff alone.",
      "answer": false
    }
  },
  "pocock-improve-codebase-architecture": {
    "question": "Which repeated change suggests an architectural problem?",
    "mechanism": "Look for a decision that repeatedly forces coordinated edits across unrelated files. Identify who should own that decision.",
    "example": "Path visibility rules appear in the sidebar, search and export. A new private note type requires three changes. A shared visibility policy can express the rule once while each view keeps its rendering responsibilities.",
    "prompt": "What protects the extraction?",
    "feedback": "Run the same ownership and visibility cases through each entry point before and after consolidation.",
    "assessment": {
      "prompt": "Repeated edits to one rule in three places can signal a missing shared boundary.",
      "answer": true
    }
  },
  "pocock-codebase-design": {
    "question": "What should a module hide behind its interface?",
    "mechanism": "A useful boundary hides decisions likely to change while exposing operations callers actually need.",
    "example": "A note repository offers save and list operations scoped to a path. The caller does not need to know whether records live in browser storage or a remote service. The interface still needs to describe failed writes and pending synchronization.",
    "prompt": "What would leak the storage implementation?",
    "feedback": "Making every caller construct a storage key or interpret raw database rows would spread the decision outside the module.",
    "assessment": {
      "prompt": "A storage interface should require every caller to construct database keys.",
      "answer": false
    }
  },
  "pocock-wizard": {
    "question": "Which step deserves a separate decision screen?",
    "mechanism": "Use a guided flow when later choices depend on earlier answers. Keep reversible choices visible and preserve input when a person goes back.",
    "example": "A note import first asks for the source, then shows a preview and finally asks how to handle duplicates. Changing the source invalidates the preview because the records have changed.",
    "prompt": "What can survive a step backward?",
    "feedback": "Independent preferences can remain. Recompute any decision or preview that depends on the changed source.",
    "assessment": {
      "prompt": "A change of import source can invalidate a previously generated preview.",
      "answer": true
    }
  },
  "pocock-retro": {
    "question": "How do you turn a retrospective into a change?",
    "mechanism": "Identify a specific event, its consequence and one experiment the team can evaluate next time.",
    "example": "A release missed a keyboard issue because the preview checklist contained only visual comparisons. Add a keyboard-only completion task and assign responsibility for recording the result before the next release.",
    "prompt": "How will you know the experiment ran?",
    "feedback": "Look for the recorded task outcome and any issues it found. Updating the checklist alone shows only that the plan changed.",
    "assessment": {
      "prompt": "A checklist edit proves that the next release actually followed it.",
      "answer": false
    }
  },
  "pocock-writing-for-agents": {
    "question": "What makes instructions usable by another agent?",
    "mechanism": "Name the trigger, the relevant evidence, the expected output and the stopping condition. Remove assumptions that depend on your current conversation.",
    "example": "An instruction to check quizzes becomes a procedure to locate each question’s teaching screen, identify the passage supporting the answer and list missing explanations by lesson ID.",
    "prompt": "How could you test the instruction?",
    "feedback": "Give it to a fresh session with one intentionally unsupported question. Verify that the output locates the gap without extra hints.",
    "assessment": {
      "prompt": "A fresh session can reveal assumptions missing from written instructions.",
      "answer": true
    }
  },
  "pocock-handoff": {
    "question": "Which details prevent duplicate work during handoff?",
    "mechanism": "Separate completed work from attempted work and identify the next unresolved decision. A useful handoff lets another person resume at the right point.",
    "example": "Search behavior is implemented and unit tests passed. A mobile preview could not load because the server was unavailable. The handoff records the exact pending task and expected keyboard behavior.",
    "prompt": "Why avoid saying all checks passed?",
    "feedback": "The unobserved mobile interaction remains unknown. Reporting it clearly saves the next person from assuming it was verified.",
    "assessment": {
      "prompt": "A blocked mobile check can be reported as passed if desktop checks succeeded.",
      "answer": false
    }
  },
  "pocock-teach": {
    "question": "How do you tell whether someone learned the idea?",
    "mechanism": "Ask for a prediction on a fresh case after explaining one worked example. The learner’s reasoning reveals which step needs another explanation.",
    "example": "After demonstrating a path-scoped note search, ask why a global bookmark list might need a different key. A learner who can explain the difference between account and path scope can transfer the concept.",
    "prompt": "What if they repeat the original path rule everywhere?",
    "feedback": "Contrast an account-wide bookmark with two path-specific notes and ask which records should appear after switching paths.",
    "assessment": {
      "prompt": "Applying a concept to a new situation can reveal understanding beyond repetition.",
      "answer": true
    }
  },
  "pocock-wait-what": {
    "question": "When should you interrupt an explanation?",
    "mechanism": "Pause at the first step whose cause you cannot explain. Name the known starting state and the surprising result so the answer can focus on the missing transition.",
    "example": "A learner understands that a note is saved locally but cannot explain how another device sees it. Ask which operation moves the data, when it runs and what happens without a connection. Trace one record through the synchronization boundary.",
    "prompt": "How do you check that the gap is closed?",
    "feedback": "Predict what the second device displays before synchronization, after acknowledgement and during a failed upload.",
    "assessment": {
      "prompt": "A local save proves that a second device has already received the record.",
      "answer": false
    }
  }
} satisfies Record<string, CaseStudy>
