import type { CaseStudy } from './expand'

export const webDevelopmentCases = {
  "packets-and-routers": {
    "question": "Why can a page load slowly on a fast connection?",
    "mechanism": "Bandwidth describes how much data can move per second. Latency measures how long a trip takes. A chain of round trips can dominate a small download.",
    "example": "A page requests a configuration file, then waits for it before requesting a menu. With 100 ms per round trip and negligible transfer time the two dependent requests cost about 200 ms.",
    "prompt": "What changes if both URLs are known in advance?",
    "feedback": "Starting both together can bring the wait close to one round trip, subject to connection and scheduling overhead."
  },
  "requests-and-responses": {
    "question": "Which part of an HTTP response tells you what happened?",
    "mechanism": "Read the status before interpreting the body. The same JSON format can carry a resource or an explanation of a failure.",
    "example": "A client requests an invoice and receives 404 with a JSON message. Parsing succeeds, but the result describes a missing resource. An invoice renderer expecting line items would fail next.",
    "prompt": "What should the client display?",
    "feedback": "Choose a missing-invoice state from the status and handle the response body as error information."
  },
  "names-for-numbers": {
    "question": "Why keep a name when an address changes?",
    "mechanism": "A domain name provides a stable reference while its DNS records can point to changing infrastructure.",
    "example": "A blog moves servers. Existing bookmarks still name the blog. Updating the address record directs fresh lookups toward the replacement, while cached answers can continue to send readers to the previous server.",
    "prompt": "Why keep both servers available briefly?",
    "feedback": "Different resolvers refresh at different times. During the transition both addresses may receive legitimate traffic."
  },
  "where-sites-live": {
    "question": "What exactly do you deploy?",
    "mechanism": "Hosting means making the files or running process behind a URL available to visitors. Static assets can be served from storage. Request-time computation needs an execution environment.",
    "example": "A portfolio build produces HTML, CSS and images. Those files can be served directly. A contact form that stores messages needs a separate endpoint or managed form service.",
    "prompt": "Will uploading a server source file automatically run it?",
    "feedback": "Only a host configured for the appropriate runtime and entry point can execute it. Static hosting ordinarily returns files."
  },
  "name-to-address": {
    "question": "Why do two devices resolve the same name differently?",
    "mechanism": "A resolver can reuse an earlier answer until its cache lifetime expires. Devices using different resolvers can therefore observe a change at different times.",
    "example": "A resolver stores an address at noon with a lifetime of 300 seconds. The owner changes the record at 12:01. At 12:03 that resolver may still have two minutes of cached life left.",
    "prompt": "Does refreshing a browser force the resolver to forget?",
    "feedback": "No. A browser reload and a recursive resolver’s cache are separate layers."
  },
  "url-to-pixels": {
    "question": "Why did text move when a picture arrived?",
    "mechanism": "The browser computes positions using information available during layout. A late resource that changes dimensions can force it to position nearby elements again.",
    "example": "An article initially reserves no height for a photo. When the image loads at 600 by 400, the next paragraph moves down. Supplying the aspect ratio lets the browser reserve matching space earlier.",
    "prompt": "How tall is that space at 300 pixels wide?",
    "feedback": "The ratio is three to two, so reserve 200 pixels before the image arrives."
  },
  "elements-and-documents": {
    "question": "How does a browser turn a list into a tree?",
    "mechanism": "An element contains attributes and children. Nesting tells the browser which items belong together and where a later update should go.",
    "example": "A shopping list has one ul containing three li elements. Adding a strong element inside the second item changes that item’s content while the list still has three direct children.",
    "prompt": "Where should a fourth purchase go?",
    "feedback": "Append another li to the ul. Appending it inside the third item changes the hierarchy."
  },
  "meaning-over-appearance": {
    "question": "Why choose a button for an action?",
    "mechanism": "Native elements communicate a role and provide keyboard behavior. Styling can change their appearance while keeping that interaction contract.",
    "example": "A toolbar has a Save action and a link to help. Save changes application state. Help navigates to a destination. A button and an anchor with a real destination express those separate jobs.",
    "prompt": "Which element should open an inline preferences dialog?",
    "feedback": "A button performs the action. Manage focus when the dialog opens and restore it when it closes."
  },
  "collecting-input": {
    "question": "Why is a visible field missing from the submitted data?",
    "mechanism": "A form associates a label through the control ID, while the name supplies the submitted key. Disabled controls are generally omitted from form data.",
    "example": "An email input has an ID matching its label but lacks a name. Clicking the label focuses the input correctly. The submitted form contains no email entry until the name is supplied.",
    "prompt": "Can two controls have the same name?",
    "feedback": "Yes. A checkbox group can submit multiple values under one key. Read them as a collection."
  },
  "building-for-everyone": {
    "question": "Can a keyboard user recover from a form error?",
    "mechanism": "A useful error explains what happened, identifies the affected control and gives a way to correct it. Visual color alone cannot provide all three.",
    "example": "After submission, a date field shows an error describing the required format. The field references that message and an error summary links back to the field. A keyboard user can return directly to the problem.",
    "prompt": "Why retain the other entered values?",
    "feedback": "Requiring a complete restart increases effort and can introduce new mistakes unrelated to the original error."
  },
  "helping-search-engines": {
    "question": "Which page should a search result describe?",
    "mechanism": "A specific title and heading help readers distinguish a page from neighboring results. Stable links let people and crawlers reach the actual content.",
    "example": "A documentation site labels every tab Documentation. Replacing that with Reset your password followed by the site name gives a person returning through history a meaningful choice.",
    "prompt": "Will a descriptive title guarantee ranking?",
    "feedback": "No. It improves the description of the page. Discovery, relevance and indexing involve other signals."
  },
  "selectors-cascade-box": {
    "question": "Why does a 300-pixel card overflow?",
    "mechanism": "The box model separates content, padding and border. Decide which parts the declared width includes before adding them.",
    "example": "A content-box card has width 300, padding 16 on each side and a one-pixel border on each side. Its outer width is 334. With border-box sizing the outer width is 300 and content gets 266.",
    "prompt": "Does that include horizontal margins?",
    "feedback": "No. Margins add space outside the border box."
  },
  "flexbox-and-grid": {
    "question": "When does a row become a grid problem?",
    "mechanism": "Flexbox distributes space along a main axis. Grid lets separate rows share column boundaries, useful when items vary in length.",
    "example": "Three product cards have different title lengths. Independent flex rows can place their price columns at different positions. A shared grid defines a common price track so readers can compare amounts vertically.",
    "prompt": "Which layout fits a toolbar with a variable group of actions?",
    "feedback": "A flex row with wrapping is often sufficient when the important relationship is the order along one axis."
  },
  "layouts-that-adapt": {
    "question": "Where should a layout switch to one column?",
    "mechanism": "Find the width at which the content loses usability. Device names alone cannot predict translated labels, enlarged text or a narrow split-screen window.",
    "example": "Two panels each need 280 pixels, with a 24-pixel gap. Together they require 584 pixels of available content width. A 600-pixel viewport with 16 pixels of padding on both sides leaves only 568.",
    "prompt": "Should the panels stay side by side?",
    "feedback": "No. Stack them or change their minimum widths. Compare against available container space."
  },
  "values-functions-scope": {
    "question": "Why do two counters keep different values?",
    "mechanism": "A function can retain access to variables in the scope where it was created. Calling a factory twice creates two independent local bindings.",
    "example": "Each call to a counter factory initializes count to zero and returns a function that increments it. Calling the first function twice yields one and two. Calling the second for the first time yields one.",
    "prompt": "What if count is declared once outside the factory?",
    "feedback": "Both functions update the shared binding and the third call returns three."
  },
  "changing-the-page": {
    "question": "Why does a click on the icon select the wrong element?",
    "mechanism": "A click starts at its target and can bubble through ancestors. A listener attached to a row may receive an event whose target is an icon inside a button.",
    "example": "A list handles clicks on a parent. It finds the closest action button from the original target and verifies that button belongs to the list. A click on empty space produces no action.",
    "prompt": "What does currentTarget identify?",
    "feedback": "The element whose listener is running. With delegation that is the list itself."
  },
  "talking-to-servers": {
    "question": "Why did older results replace the latest search?",
    "mechanism": "Network responses can arrive in a different order from their requests. The interface needs a way to associate a response with the current search.",
    "example": "A request for ca takes 800 ms. A request for cat starts 100 ms later and takes 200 ms. The second answer appears at 300 ms, then the first arrives at 800 ms. A request sequence number lets the UI ignore the older response.",
    "prompt": "Does debouncing guarantee correct ordering?",
    "feedback": "No. Requests can still overlap. Keep an ordering check or cancel obsolete work and handle cancellation."
  },
  "snapshots-and-branches": {
    "question": "Why did a commit miss the last edit?",
    "mechanism": "Git commits the staged snapshot. The working file can change again after staging, leaving a later edit available for a future commit.",
    "example": "You stage a new button, then correct its label in the editor. A staged diff still shows the old label. The ordinary diff shows the correction. Stage the correction before committing if both belong together.",
    "prompt": "Which comparison shows what the next commit contains?",
    "feedback": "Compare the index with the current commit using the staged diff."
  },
  "vcs-hosting-github-lesson": {
    "question": "What is a GitHub pull request comparing?",
    "mechanism": "A pull request asks maintainers to integrate changes from a head branch into a base branch. The file comparison gives reviewers the proposed change while checks supply separate evidence.",
    "example": "A developer fixes a date label on a short branch. The comparison also shows an unrelated settings rewrite because the branch started from experimental work. Inspect the base and commit ancestry before asking for review.",
    "prompt": "Do green checks establish that the scope is right?",
    "feedback": "No. Checks can pass for unrelated changes. Review the diff and intended behavior separately.",
    "assessment": {
      "prompt": "Passing CI guarantees that every file in a pull request belongs to the requested feature.",
      "answer": false
    },
    "lab": {
      "title": "Inspect a review before merging",
      "body": "Compare a branch that changes only the label on a date filter with one that also changes default date ranges. The first needs a copy check. The second needs an example showing exactly which records appear at midnight. Review the diff from the perspective of someone who uses the filter every morning.",
      "prompt": "The PR title mentions only copy. Should the second diff pass on that basis?",
      "answer": "The default range changes behavior. Ask the author to explain it or separate it and include the relevant test."
    }
  },
  "vcs-hosting-gitlab-lesson": {
    "question": "Why can a GitLab merge request pass tests and still wait?",
    "mechanism": "A merge request brings a branch, discussion, approvals and pipeline evidence together. A project can make several of these conditions necessary for merging.",
    "example": "A translation update passes its build and unit tests. The project requires a localization reviewer and one thread still asks about a missing plural form. Resolve the language issue and check the current revision’s pipeline.",
    "prompt": "What should a reviewer revisit after another commit?",
    "feedback": "Check the new diff and whether previous approvals and test results still apply to the updated revision.",
    "assessment": {
      "prompt": "A project can require reviewer approval even when the pipeline succeeds.",
      "answer": true
    },
    "lab": {
      "title": "Follow one revision through review",
      "body": "Imagine a merge request that passed its pipeline at revision A. A teammate then commits revision B to fix a spelling issue but also changes a shared translation key. Compare the tested revision with the revision someone would merge. A pipeline result belongs to particular inputs.",
      "prompt": "Which page would you open before approving?",
      "answer": "Inspect the new revision’s changes and current pipeline. Verify the old and new consumers of the renamed key."
    }
  },
  "package-managers-npm-lesson": {
    "question": "Why did npm install different dependencies on another machine?",
    "mechanism": "A manifest expresses acceptable dependency ranges. A lockfile records a concrete resolution so a team can reconstruct the same graph.",
    "example": "A package range accepts several minor versions. A developer installs one, then a newer compatible version appears. A clean install using the committed lockfile keeps the recorded resolution. In CI, npm ci checks consistency with the manifest.",
    "prompt": "The manifest changed but the lockfile did not. What should happen?",
    "feedback": "Reconcile them with the project’s normal install workflow and review the resulting lockfile. A clean CI install should expose the mismatch.",
    "assessment": {
      "prompt": "A clean npm CI install can expose disagreement between the manifest and lockfile.",
      "answer": true
    },
    "lab": {
      "title": "Read the installation graph",
      "body": "In a small project, compare the dependencies named directly in the manifest with the installed tree. Look for a package you never imported. Trace it upward until you reach the direct dependency that brought it in. This explains why a small edit to one requirement can change many lockfile entries.",
      "prompt": "Will removing an unused direct package always remove its transitive utility?",
      "answer": "Another dependency might still require that utility. Follow every incoming edge before predicting the result.",
      "code": {
        "lang": "bash",
        "body": "npm ls --depth=0\nnpm ls --all"
      }
    }
  },
  "package-managers-yarn-lesson": {
    "question": "How do Yarn workspaces connect two packages?",
    "mechanism": "A workspace groups related packages in one project while each package declares its own dependencies. Local packages can then be developed together.",
    "example": "A UI package exports a button. A dashboard consumes it through its package name. Declaring the dependency in the dashboard documents the relationship and lets the workspace connect the packages without copying the source.",
    "prompt": "Why can an undeclared import appear to work locally?",
    "feedback": "A particular installation layout can make another package visible by accident. Declare direct dependencies where they are imported.",
    "assessment": {
      "prompt": "A workspace package can safely rely on every dependency installed by its siblings.",
      "answer": false
    },
    "lab": {
      "title": "Predict the workspace build order",
      "body": "A design token package exports colors. A button package consumes the colors and a dashboard consumes the button. For a clean build where each package reads compiled output, draw the order in which those outputs must become available.",
      "prompt": "Which packages should you recheck after changing the exported token names?",
      "answer": "Start with the token package, then the button package and finally the dashboard. A dashboard build that reuses old button output can hide the break."
    }
  },
  "package-managers-pnpm-lesson": {
    "question": "Why does pnpm keep a shared content store?",
    "mechanism": "Different projects often need identical package files. A content-addressed store identifies reusable content while project-specific links express the dependency graph.",
    "example": "Two projects request the same library version. Their dependency layouts can refer to common stored content. Upgrading only one project changes its resolution while the other retains its recorded version.",
    "prompt": "Does shared storage require matching dependency versions everywhere?",
    "feedback": "No. Multiple versions can coexist. Each project still controls its manifest and lockfile.",
    "assessment": {
      "prompt": "Sharing pnpm’s content store forces all projects to upgrade a library together.",
      "answer": false
    },
    "lab": {
      "title": "Trace a missing dependency",
      "body": "A report package imports a date helper that appears only in the dashboard manifest. Ask the package manager which package brought it into the project. Compare that answer with the source file that directly imports it. Those can be different packages.",
      "prompt": "If the dashboard removes the helper, should reports stop working?",
      "answer": "No. Give reports its own declared dependency. That keeps its requirements independent of an unrelated package’s installation.",
      "code": {
        "lang": "bash",
        "body": "pnpm why date-fns"
      }
    }
  },
  "package-managers-bun-lesson": {
    "question": "What changes when a team adopts Bun?",
    "mechanism": "A package manager resolves dependencies. A runtime executes programs. Bun provides both capabilities, and a team can evaluate them as separate decisions.",
    "example": "A team installs a project with Bun but runs its server in Node. Passing installation establishes that packages resolved. Running the server and tests in the deployment runtime checks whether the application actually works there.",
    "prompt": "Why record both tool versions?",
    "feedback": "Installation and execution can fail for different reasons. The pair makes a result easier to reproduce.",
    "assessment": {
      "prompt": "A successful package installation leaves runtime compatibility to be tested separately.",
      "answer": true
    },
    "lab": {
      "title": "Compare execution environments",
      "body": "A test script uses a runtime-specific file API. Imagine installing all packages successfully and copying the application to a host with a different runtime. Ask where that API comes from. A global supplied by the first runtime does not travel in the dependency folder.",
      "prompt": "What is a useful compatibility check?",
      "answer": "Run a small file read using the production runtime. Prefer a supported portable API when both environments must work."
    }
  },
  "css-frameworks-tailwind-lesson": {
    "question": "How does Tailwind turn a design decision into a class?",
    "mechanism": "A utility class applies a small styling rule. Combining utilities near the markup makes spacing, color and layout choices visible together.",
    "example": "A card uses p-4 for internal space and gap-4 on its grid for distance between children. Increasing padding moves everything away from the edges. Increasing gap separates the children without changing the outer inset.",
    "prompt": "Which should change if only the title and description are too close?",
    "feedback": "Adjust the gap on their layout container. Confirm the container uses a layout mode that supports gap.",
    "assessment": {
      "prompt": "Increasing card padding changes only the distance between its children.",
      "answer": false
    },
    "lab": {
      "title": "Measure the edge and the gap",
      "body": "Inspect the container in the browser. Toggle the padding utility and watch the outer inset. Restore it and toggle the gap utility instead. In a two-child grid there is one gap between rows but two vertical edges with padding.",
      "prompt": "Add a third child. How many row gaps appear?",
      "answer": "There are two gaps and still only two outer edges. A gap appears between adjacent rows.",
      "code": {
        "lang": "html",
        "body": "<div class=\"grid gap-4 p-4\">\n  <h2>Saved notes</h2>\n  <p>Two matches</p>\n</div>"
      }
    }
  },
  "framework-react-lesson": {
    "question": "Why does React show the old count inside a click handler?",
    "mechanism": "A render supplies a snapshot of state. A setter queues work for a future render. An event handler still sees the snapshot captured when it was created.",
    "example": "With count at zero, two calls setting count to count plus one both request one. Two functional updates that each add one to the pending value instead produce two.",
    "prompt": "Which approach fits adding three queued increments?",
    "feedback": "Use three updater functions or a single updater adding three. Both compute from the pending state.",
    "assessment": {
      "prompt": "Two consecutive React setters using the same captured count always increment it twice.",
      "answer": false
    },
    "lab": {
      "title": "Trace the pending state",
      "body": "Assume count starts at four. Read the two updater functions from top to bottom. The first receives four and passes five onward. The second receives five and doubles it. Changing the order changes the outcome because each operation consumes the previous result.",
      "prompt": "What happens if you double first?",
      "answer": "Four becomes eight and then nine. In the original order it becomes ten. This is why updater order matters.",
      "code": {
        "lang": "tsx",
        "body": "setCount(n => n + 1)\nsetCount(n => n * 2)"
      }
    }
  },
  "framework-vue-lesson": {
    "question": "When should a Vue value be computed?",
    "mechanism": "A computed value expresses a result derived from reactive inputs. Keeping a second editable copy creates another place that can get out of sync.",
    "example": "A cart stores item quantities and prices. Its computed total sums price times quantity. Editing one quantity changes the input and the next read gives the corresponding total without a separate synchronization step.",
    "prompt": "Where should a discount code live?",
    "feedback": "Store the entered code or validated discount as an input. Derive the payable total from it and the line items.",
    "assessment": {
      "prompt": "A cart total can be derived from reactive line items without maintaining a second editable total.",
      "answer": true
    },
    "lab": {
      "title": "Recalculate a basket",
      "body": "Read the quantity through its reactive reference inside the computed function. The initial total comes from two items priced at thirty. Updating the quantity invalidates that calculation. The next read uses the new quantity and the same price.",
      "prompt": "What would break if you copied the quantity into a plain number before computing?",
      "answer": "The calculation would keep using that copy. Reading the reactive input inside the computation lets the framework track it.",
      "code": {
        "lang": "ts",
        "body": "const quantity = ref(2)\nconst total = computed(() => quantity.value * 30)\nquantity.value = 3\nconsole.log(total.value) // 90"
      }
    }
  },
  "framework-angular-lesson": {
    "question": "Why inject an Angular service?",
    "mechanism": "Dependency injection lets a component request a collaborator through a configured provider. The component can focus on displaying state while another object handles retrieval.",
    "example": "A timetable component receives a schedule service. In a test the provider returns a fixed empty schedule. The component can now demonstrate its empty state without waiting for a network or changing the production service.",
    "prompt": "What if two screens must share a selection?",
    "feedback": "Provide the stateful service at a scope shared by both screens. Separate component-level instances would hold separate selections.",
    "assessment": {
      "prompt": "A test provider can supply a predictable empty schedule to an Angular component.",
      "answer": true
    },
    "lab": {
      "title": "Choose where state lives",
      "body": "A school dashboard contains two timetable panels. Each injects the same service type. First imagine each panel providing its own instance, then imagine the dashboard providing one instance to both. A selection made in the first panel changes only the state held by its instance.",
      "prompt": "Which arrangement makes independent previews possible?",
      "answer": "Provide separate instances when the panels must vary independently. A shared ancestor provider suits synchronized views."
    }
  },
  "framework-svelte-lesson": {
    "question": "What work does the Svelte compiler do?",
    "mechanism": "Svelte compiles component markup and reactive declarations into JavaScript that can update the rendered interface when inputs change.",
    "example": "A search component stores the typed query and derives a filtered list. Typing one letter changes the query. Rendering the derived list keeps visible results consistent even when the original data changes later.",
    "prompt": "Why avoid storing a separate manually updated count?",
    "feedback": "The filtered list already determines its length. A separate count can drift if a different action changes the list.",
    "assessment": {
      "prompt": "Keeping an independent result count is necessary even when the current filtered list is available.",
      "answer": false
    },
    "lab": {
      "title": "Check the derived value",
      "body": "In Svelte’s rune syntax, a state variable can feed several derived expressions. Read the item count as the input and the price as a rule. Increment the count once and follow which expressions should change together.",
      "prompt": "What should the interface display after the click?",
      "answer": "The count becomes three and the total becomes 45. Neither value needs a second event handler to keep it synchronized.",
      "code": {
        "lang": "svelte",
        "body": "<script>\n  let count = $state(2)\n  let total = $derived(count * 15)\n</script>\n<button onclick={() => count++}>{count} items · {total}</button>"
      }
    }
  },
  "framework-solid-lesson": {
    "question": "Why does Solid track where a value is read?",
    "mechanism": "A signal exposes a getter and a setter. Reading the getter inside a reactive computation records a dependency so later writes can update that computation.",
    "example": "A temperature display derives Fahrenheit from a Celsius signal. Reading the getter inside the formula keeps the output connected. Copying its numeric result once into an ordinary variable captures only that moment.",
    "prompt": "What should update when Celsius changes from zero to ten?",
    "feedback": "The reactive conversion should move from 32 to 50 degrees Fahrenheit. A one-time copy would still show 32.",
    "assessment": {
      "prompt": "A reactive computation needs to read the signal to track its changes.",
      "answer": true
    },
    "lab": {
      "title": "Compare two reads",
      "body": "Both initial values below come from the same signal. One is a number stored immediately and the other is a function that reads the latest value. After the update, compare what the two names actually refer to.",
      "prompt": "Which value would you display in a reactive temperature label?",
      "answer": "Read the getter through the live expression. The saved number still represents the initial reading.",
      "code": {
        "lang": "ts",
        "body": "const [degrees, setDegrees] = createSignal(0)\nconst initial = degrees()\nconst current = () => degrees()\nsetDegrees(10)\nconsole.log(initial, current()) // 0 10"
      }
    }
  },
  "ai-how-llms-work-lesson": {
    "question": "Why can a coding model invent a plausible method?",
    "mechanism": "A language model generates likely continuations from the supplied context. Naming conventions can make a nonexistent method look entirely ordinary.",
    "example": "An assistant sees loadUser and loadTeam and suggests loadWorkspace. The project actually exposes fetchWorkspace. Searching the exported interface and running the type checker catches the mismatch before review.",
    "prompt": "What context would improve the next request?",
    "feedback": "Supply the actual exported type and one call site. Still verify the resulting code against the project.",
    "assessment": {
      "prompt": "A method that follows the project’s naming conventions must exist.",
      "answer": false
    },
    "lab": {
      "title": "Find the unsupported assumption",
      "body": "A generated code example calls a search method and reads result.items. The local type says the method returns an array directly. Write a tiny example with two records and mark the point where the suggested property lookup stops matching the real data.",
      "prompt": "What should change in the generated code?",
      "answer": "Use the returned array according to its declared contract. Avoid adding a second wrapper solely to make a guessed example compile."
    }
  },
  "ai-vs-traditional-lesson": {
    "question": "When should a rule stay ordinary code?",
    "mechanism": "A deterministic rule is useful when the same inputs must always produce a specified result. A model is useful when interpreting variable language requires judgment.",
    "example": "A customer writes a long message about a damaged parcel. A model suggests a support category. Ordinary code calculates whether the recorded delivery date falls within the stated return window.",
    "prompt": "Who should compute the refund total?",
    "feedback": "Use validated amounts and deterministic business rules. The classifier may help route the request but cannot establish the amount owed.",
    "assessment": {
      "prompt": "A fixed arithmetic rule can be evaluated independently of a model’s interpretation of a message.",
      "answer": true
    },
    "lab": {
      "title": "Draw the boundary around the calculation",
      "body": "Design an invoice reader with three stages. Extract printed values into a draft, validate field types and recompute the total using ordinary arithmetic. If the total differs, show the source and require review. Keeping the original evidence lets a person distinguish transcription from arithmetic errors.",
      "prompt": "A line item is unreadable. Should the model invent the price that makes the sum work?",
      "answer": "Keep the field unresolved. Several combinations may yield the same total and arithmetic agreement cannot identify the missing item."
    }
  },
  "ai-applications-lesson": {
    "question": "Where does AI add value in a form?",
    "mechanism": "Start with a user task that involves interpretation. Keep suggestions editable and measure whether they reduce effort without hiding errors.",
    "example": "A support form suggests a short title from a paragraph. The user can edit it before saving. Compare how often users rewrite the suggestion and how quickly another person can locate the resulting ticket.",
    "prompt": "Why track more than acceptance rate?",
    "feedback": "People may accept weak titles to finish quickly. Later retrieval and correction rates reveal whether the suggestion helped.",
    "assessment": {
      "prompt": "A high suggestion acceptance rate alone proves ticket titles became easier to find.",
      "answer": false
    },
    "lab": {
      "title": "Estimate correction cost",
      "body": "A title assistant saves ten seconds on eight accepted suggestions. Two other suggestions take a minute each to correct. Compare the saved time with the additional correction time before deciding whether to expand the feature.",
      "prompt": "What is the net time change in this trial?",
      "answer": "Eighty seconds saved and 120 spent correcting gives forty extra seconds overall. A high acceptance rate can hide expensive failures."
    }
  },
  "ai-code-reviews-lesson": {
    "question": "How do you evaluate an AI code review comment?",
    "mechanism": "A useful finding connects a specific change to a reproducible behavior and an affected user. Treat the model’s statement as a hypothesis.",
    "example": "An assistant claims a list loses selection after sorting. Start with two named rows, select the second and reverse the order. If selection follows the position instead of the identifier, the review has identified a concrete failure.",
    "prompt": "What if selection stays with the right record?",
    "feedback": "Check the conditions in the claim and avoid reporting a confirmed defect without supporting evidence.",
    "assessment": {
      "prompt": "An AI reviewer’s claim establishes a defect even if no supporting condition can be identified.",
      "answer": false
    },
    "lab": {
      "title": "Write a falsifiable review note",
      "body": "A reviewer claims that sorting by label loses selection. Prepare two records with different identifiers and reverse their visible order. Record which identifier was selected before sorting and which receives the next edit. A screenshot of the order alone cannot establish the destination of that edit.",
      "prompt": "What result contradicts the claim?",
      "answer": "If the same selected identifier is edited after the sort, the claimed failure has not appeared in that case."
    }
  },
  "ai-refactoring-lesson": {
    "question": "How can you prove an AI refactor preserved behavior?",
    "mechanism": "Record observable inputs and outputs before changing structure. Run the same examples afterward, including cases that look unimportant to a code generator.",
    "example": "A helper formats discounts. The original displays zero as 0%, but a generated simplification treats every falsy value as missing. A test for zero distinguishes a real discount from absent data.",
    "prompt": "What cases should accompany zero?",
    "feedback": "Include a positive value, missing input and the boundary values allowed by the product contract.",
    "assessment": {
      "prompt": "A fixture containing zero can expose a refactor that confuses a free product with missing data.",
      "answer": true
    },
    "lab": {
      "title": "Check the boundary values",
      "body": "A view shows a price whenever one exists. Test the helper with zero, a positive amount and missing input. A truthiness check collapses zero and missing data into one branch. A nullish fallback preserves zero.",
      "prompt": "What should the three outputs be?",
      "answer": "The values should be 0, 12 and the fallback label. The numeric zero carries real meaning here.",
      "code": {
        "lang": "js",
        "body": "const display = value => value ?? 'Missing'\nconsole.log([0, 12, null].map(display))"
      }
    }
  },
  "ai-docs-generation-lesson": {
    "question": "Why does generated documentation need an executable example?",
    "mechanism": "A description can sound precise while silently assuming defaults or options the implementation lacks. A small runnable example exposes those assumptions.",
    "example": "A generated README claims a date formatter accepts an options object. The exported function actually takes a locale string. Running the proposed example against the package catches the discrepancy before publication.",
    "prompt": "Which behavior should the example demonstrate?",
    "feedback": "Choose a visible change such as contrasting two locales using the supported argument and document the expected difference.",
    "assessment": {
      "prompt": "Running a generated example can reveal a mismatch with a documented function signature.",
      "answer": true
    },
    "lab": {
      "title": "Test the quick start",
      "body": "Read generated instructions as though you had a clean checkout. List every implied prerequisite, relative path and environment setting. Try the smallest documented operation using a disposable fixture. Record its expected output so readers can recognize success.",
      "prompt": "The example succeeds only with an existing configuration file. What is missing?",
      "answer": "Document how to obtain or create the required configuration without including private credentials."
    }
  },
  "ai-tool-claude-code-lesson": {
    "question": "How would you scope a Claude Code task?",
    "mechanism": "A repository assistant works best with an observable target, relevant files and a verification command. State which behavior must remain unchanged.",
    "example": "Ask for a fix to empty search results. Require a reproduction with an empty array, preserve the loading state and review the proposed diff alongside the focused test output. This keeps the request small enough to inspect.",
    "prompt": "Why distinguish loading from empty?",
    "feedback": "Both can have zero rows. Only a completed request establishes that there are no results.",
    "assessment": {
      "prompt": "An empty list always means a search completed without matches.",
      "answer": false
    },
    "lab": {
      "title": "Limit the edit to the symptom",
      "body": "Give the coding assistant a reproduction where the search box is empty during loading, followed by a completed response with no items. Require different visible states. Ask it to identify the component owning that distinction before changing any code.",
      "prompt": "How would you detect a fix that hides the spinner entirely?",
      "answer": "Check the intermediate loading state as well as the final empty message. A screenshot of only the final state cannot answer both questions."
    }
  },
  "ai-tool-cursor-lesson": {
    "question": "Which context should you give Cursor?",
    "mechanism": "Editor context should include the definition that owns a behavior and the callers that depend on it. An isolated line often omits the contract.",
    "example": "A button prop changes from a string to a typed variant. Include the component, its stories and representative consumers. After editing, inspect other uses and run type checking to find callers outside the initial selection.",
    "prompt": "Why inspect a story as well as types?",
    "feedback": "Types catch unsupported values. A story can reveal a valid variant with unintended spacing or contrast.",
    "assessment": {
      "prompt": "A typed component migration still benefits from checking rendered examples.",
      "answer": true
    },
    "lab": {
      "title": "Follow a prop across files",
      "body": "A component migration changes tone from a free string into a small union. Look at callers that supply constants, values coming from a server and wrappers forwarding arbitrary props. A direct replacement works for literals but external strings still need validation.",
      "prompt": "What should happen to an unknown external tone?",
      "answer": "Map it through a documented fallback or reject it at the boundary. An assertion does not convert the runtime string."
    }
  },
  "ai-tool-copilot-lesson": {
    "question": "When should you reject a Copilot completion?",
    "mechanism": "An inline completion predicts code that fits the surrounding text. Compare it against the actual business rule before accepting it.",
    "example": "A suggestion filters records with a truthiness check on price. The catalog includes free items with price zero. The completion removes them alongside missing values, changing the visible catalog.",
    "prompt": "What should the predicate distinguish?",
    "feedback": "Separate absent prices from legitimate numeric zero. Add a fixture containing both and verify the expected list.",
    "assessment": {
      "prompt": "Filtering out all falsy prices preserves products priced at zero.",
      "answer": false
    },
    "lab": {
      "title": "Test an accepted completion",
      "body": "An inline suggestion removes empty values from a list. Run it on a set containing zero, null and twelve. Explain which items each predicate keeps before choosing the implementation. A predicate should express the actual meaning of an absent price.",
      "prompt": "Which output includes free items?",
      "answer": "The explicit null check keeps zero and twelve. Boolean conversion keeps only twelve.",
      "code": {
        "lang": "js",
        "body": "const prices = [0, null, 12]\nconsole.log(prices.filter(Boolean))\nconsole.log(prices.filter(p => p !== null))"
      }
    }
  },
  "ai-tool-antigravity-lesson": {
    "question": "How do you review an agent-generated implementation plan?",
    "mechanism": "When using an agent environment such as Antigravity, separate the proposed outcome, file changes and evidence of completion. Review each against the original task.",
    "example": "An agent plans a navigation fix and a complete menu redesign. The reported defect concerns a keyboard focus jump. Narrow the plan to restoring focus and verify it using the keyboard sequence that exposed the problem.",
    "prompt": "Would a screenshot prove the defect is fixed?",
    "feedback": "A still image can show appearance. A sequence of focus positions before and after dismissal establishes the behavior.",
    "assessment": {
      "prompt": "A screenshot alone establishes that focus returns correctly after a dialog closes.",
      "answer": false
    },
    "lab": {
      "title": "Read the evidence behind a plan",
      "body": "A proposed fix claims focus returns to the launcher after dismissal. Specify the sequence a reviewer should observe. Focus the launcher, open the dialog, move through its controls, dismiss it and inspect the active element. Repeat after submitting successfully.",
      "prompt": "What if cancel works but successful submission does not?",
      "answer": "Record the two branches separately. The submit path may replace the launcher or navigate before focus is restored."
    }
  },
  "prompting-techniques-lesson": {
    "question": "What makes a prompt testable?",
    "mechanism": "Describe the input, requested transformation, constraints and examples of correct behavior. Specify what should happen when information is missing.",
    "example": "Instead of asking for cleaner dates, provide two input formats, the required output and a case that must remain unchanged. Ask for tests covering those cases before broadening the conversion.",
    "prompt": "Why include an invalid date?",
    "feedback": "It exposes whether the helper should preserve, reject or replace an unrecognized input. Otherwise the implementation must guess.",
    "assessment": {
      "prompt": "An invalid input example can clarify whether a transformation should reject or preserve data.",
      "answer": true
    },
    "lab": {
      "title": "Write a counterexample into the request",
      "body": "A request to clean names might remove spaces from names that need them. State that outer whitespace should disappear while internal spacing and spelling are preserved. Give one short expected input and output and ask for a second independent test.",
      "prompt": "How should the name Mary Ann be handled?",
      "answer": "Keep the internal space. A blanket removal of all whitespace would violate the example."
    }
  },
  "agents-lesson": {
    "question": "What separates an agent from one response?",
    "mechanism": "An agent uses observations from actions to decide what to do next. A stopping condition keeps a bounded task from turning into ongoing edits.",
    "example": "A documentation agent finds a broken reference, identifies the renamed file, updates the link and reruns the link check. A clean result ends the task. Two possible destinations require a decision about intended meaning.",
    "prompt": "What if the same failure repeats unchanged?",
    "feedback": "Report the unresolved evidence and reconsider the hypothesis. Repeating an identical edit gives no new information.",
    "assessment": {
      "prompt": "A task can end when its specified verification condition is satisfied.",
      "answer": true
    },
    "lab": {
      "title": "Define a stopping rule",
      "body": "Imagine a link checker that repairs references to renamed lessons. A missing target with one unambiguous successor is easy. Two similarly named successors require evidence about intended meaning. Record uncertain cases instead of selecting whichever appears first.",
      "prompt": "What should the completion report distinguish?",
      "answer": "Separate corrected links with successful checks from unresolved references and explain what information each uncertain case needs."
    }
  },
  "mcp-lesson": {
    "question": "What crosses an MCP boundary?",
    "mechanism": "A client discovers tools exposed by a server and sends structured arguments for a selected operation. The server owns access to the underlying resource.",
    "example": "A study client asks a notes server for lessons matching a term. The server checks the active account and returns permitted note titles. The client can display these without receiving database credentials.",
    "prompt": "Does seeing a tool name establish permission to use every account?",
    "feedback": "No. Discovery describes an available interface. Each operation still needs authorization for the selected records.",
    "assessment": {
      "prompt": "Discovering a tool grants permission to read every record it can access.",
      "answer": false
    },
    "lab": {
      "title": "Read a tool contract",
      "body": "A search tool takes a phrase and a maximum result count. The caller supplies the query but the server derives account identity from the authenticated session. Separate the user’s desired search from the permissions that limit where it can run.",
      "prompt": "What if a client asks for more records than the limit?",
      "answer": "Apply a bounded server-side limit or return a validation error. A caller’s preference cannot override the service budget."
    }
  },
  "skills-lesson": {
    "question": "When is a repeated instruction worth turning into a skill?",
    "mechanism": "A skill captures a reusable procedure, including what evidence to inspect and when the work is complete. It works best when the same judgment recurs across tasks.",
    "example": "A course editor repeatedly checks whether a quiz tests material explained in its lesson. A skill can ask for the relevant passage, the expected reasoning and any missing prerequisite.",
    "prompt": "What should change from one invocation to another?",
    "feedback": "The lesson and quiz are inputs. The review criteria can remain stable."
  },
  "write-a-quiz-review-skill": {
    "question": "How do you test a quiz-review skill?",
    "mechanism": "Choose examples where you already know the right verdict. Include a clear success, a subtle gap and a case where vocabulary differs but reasoning matches.",
    "example": "A lesson demonstrates doubling a recipe. One quiz doubles a different recipe and another asks about compound interest. The first transfers the demonstrated operation. The second requires a new idea about repeated growth.",
    "prompt": "Why include a paraphrased success case?",
    "feedback": "It checks whether the reviewer recognizes equivalent reasoning instead of relying on matching words."
  },
  "implementing-ai-gemini-lesson": {
    "question": "Where should a Gemini integration live?",
    "mechanism": "Separate the interface collecting input from the service responsible for provider credentials, quotas and result validation.",
    "example": "A browser submits a product description to your application. The server limits its size, sends the necessary text to Gemini and validates the suggested category against the catalog before returning a preview.",
    "prompt": "What should happen to an unknown category?",
    "feedback": "Offer manual selection. Preserve the original description so a failed suggestion costs the user no work.",
    "assessment": {
      "prompt": "A generated category should be saved even when it is absent from the approved catalog.",
      "answer": false
    },
    "lab": {
      "title": "Design the fallback before the prompt",
      "body": "Give the category assistant three examples. A clear shoe description, a product spanning two categories and a blank input. Record what the user can do when the suggested label is unreliable. A suggestion should never destroy the original text.",
      "prompt": "Which input can you handle without a provider call?",
      "answer": "A blank description has no meaningful evidence. Ask for information locally before making a request."
    }
  },
  "implementing-ai-openai-lesson": {
    "question": "How should an OpenAI response become UI state?",
    "mechanism": "A generation request can be pending, complete, interrupted or rejected. Represent those outcomes explicitly so partial text cannot be mistaken for a finished record.",
    "example": "A writing assistant streams a draft into a preview. The connection ends mid-sentence. Keep the partial draft labeled incomplete and preserve the last saved document until the user accepts a complete revision.",
    "prompt": "Why attach a request ID to the preview?",
    "feedback": "A late response from an earlier draft should never replace the result of a newer request.",
    "assessment": {
      "prompt": "A partial generation should remain distinguishable from a completed document.",
      "answer": true
    },
    "lab": {
      "title": "Simulate an interrupted draft",
      "body": "Two edits start generations A and B. B starts later and finishes first. The final fragment from A then arrives. Attach a generation identifier to every update so the interface knows which draft it belongs to.",
      "prompt": "Does canceling the first request remove the need to check identity?",
      "answer": "A late event may already be queued. Keep the identity check when applying fragments and final results."
    }
  },
  "implementing-ai-anthropic-lesson": {
    "question": "Who performs a requested tool action in an Anthropic integration?",
    "mechanism": "A model can propose a tool name and arguments. Application code decides whether the operation is available, authorized and appropriate before executing it.",
    "example": "A scheduling assistant proposes a calendar lookup. The server checks the calendar belongs to the current account, performs the read and provides the result for a reply. Booking a meeting is a separate operation.",
    "prompt": "What if two people share the same name?",
    "feedback": "Ask which person the user intended before sending invitations. The model’s proposed selection cannot resolve ambiguous identity.",
    "assessment": {
      "prompt": "A model’s proposed tool arguments automatically authorize an external action.",
      "answer": false
    },
    "lab": {
      "title": "Separate preview from action",
      "body": "A calendar assistant receives a request to arrange lunch. It can look up open slots and show a draft invitation. A subsequent operation would notify other people. Display recipients, timezone and exact time before committing that action.",
      "prompt": "A person changes the time after preview. What must be rechecked?",
      "answer": "Confirm availability at the new time and obtain approval for the changed invitation before sending."
    }
  },
  "auth-strategies-lesson": {
    "question": "Which authentication strategy fits a shared browser?",
    "mechanism": "Authentication establishes identity. Session management determines how long that identity remains active and how it ends on a shared device.",
    "example": "A library kiosk signs a visitor in through an identity provider. The application creates a limited session and clears private state on sign-out. The next visitor should start with an empty account view even if the kiosk stays open.",
    "prompt": "Does removing the displayed name complete logout?",
    "feedback": "No. End the server session and clear private browser state. Consider the identity provider’s separate session as well.",
    "assessment": {
      "prompt": "Ending a shared-device session requires more than clearing the visible profile.",
      "answer": true
    },
    "lab": {
      "title": "Trace sign-out across tabs",
      "body": "A user opens two tabs and signs out in one. The other tab can still contain an older rendered page. Check that the server rejects further private operations and that the second tab removes private content when it learns about the change.",
      "prompt": "Would clearing only a shared display preference be sufficient?",
      "answer": "No. Authentication state must end at the authority that accepts requests, and the interface should stop showing previous private data."
    }
  },
  "bundlers-vite-lesson": {
    "question": "Why test a Vite production build locally?",
    "mechanism": "Development serves source modules through a development server. A production build creates deployable assets with resolved paths and optimized dependencies.",
    "example": "A dashboard runs at the site root during development but ships under a project prefix. An image path beginning at the site root can miss that prefix. Preview the built output using the intended deployment path.",
    "prompt": "What would you inspect for a missing icon?",
    "feedback": "Compare its requested URL with the emitted asset location and configured base path.",
    "assessment": {
      "prompt": "A deployment path prefix can affect asset resolution even when development works at the root.",
      "answer": true
    },
    "lab": {
      "title": "Follow one emitted image",
      "body": "A development URL can point at source files directly. In a build, importing an image lets the build process associate it with the emitted asset and produce a URL. Inspect the final request under the deployment prefix and compare its status with the source path.",
      "prompt": "Why might a local absolute filesystem path fail after deployment?",
      "answer": "The deployed browser can only fetch public URLs. A developer machine’s directory is not a deployed asset.",
      "code": {
        "lang": "js",
        "body": "import coverUrl from './cover.png'\nimage.src = coverUrl"
      }
    }
  },
  "bundlers-swc-lesson": {
    "question": "What does SWC do to a TypeScript file?",
    "mechanism": "A compiler transforms syntax into code suitable for the target environment. Removing type annotations does not by itself prove the program respects them.",
    "example": "A function expects a number, but a caller passes a string. A transform can emit executable JavaScript because both values exist at runtime. A separate type check reports the mismatch before deployment.",
    "prompt": "Which check belongs in CI if transformation succeeds?",
    "feedback": "Run the project type checker and behavior tests. Successful emission answers only the compilation question.",
    "assessment": {
      "prompt": "Successfully transforming TypeScript guarantees all function arguments match their declared types.",
      "answer": false
    },
    "lab": {
      "title": "Predict the JavaScript result",
      "body": "Strip the type annotations mentally before evaluating the last line. The caller supplies a string. JavaScript can concatenate strings using the plus operator, so the output can be a valid runtime value while representing a broken numeric contract.",
      "prompt": "What should type checking report?",
      "answer": "The string argument does not satisfy the numeric parameter. Without a type check the emitted code can produce 41 as a string.",
      "code": {
        "lang": "ts",
        "body": "function next(n: number) { return n + 1 }\nnext('4') // intentional type error"
      }
    }
  },
  "bundlers-esbuild-lesson": {
    "question": "What changes when esbuild bundles a module?",
    "mechanism": "Transformation rewrites an individual file. Bundling follows imports from an entry point and assembles dependencies into output files.",
    "example": "A browser entry imports a local currency helper. Transforming the entry alone can leave the import for another loader to resolve. Bundling can include the helper in the output so the browser receives the implementation.",
    "prompt": "What if the helper is marked external?",
    "feedback": "The runtime or another loader must supply it. Verify the deployed environment can resolve that dependency.",
    "assessment": {
      "prompt": "An externalized dependency needs a way to resolve outside the bundle.",
      "answer": true
    },
    "lab": {
      "title": "Read the build entry",
      "body": "Assume main imports a formatter and a chart. Trace the reachable modules when bundling is enabled. Then mark the chart external. The bundle may shrink, but the chart still needs to be provided when the application runs.",
      "prompt": "Which test can reveal a missing external?",
      "answer": "Load the actual built application in a clean browser and open the feature that first uses the chart."
    }
  },
  "bundlers-rollup-lesson": {
    "question": "Why does an unused import sometimes remain in Rollup output?",
    "mechanism": "Tree shaking removes code whose absence cannot change observable behavior. Top-level effects complicate that decision.",
    "example": "A file exports a calculation but also registers a custom element when evaluated. Even when nobody calls the calculation, dropping the entire file can remove registration. Separate pure helpers from deliberate initialization.",
    "prompt": "What evidence would confirm a safe reduction?",
    "feedback": "Compare build output and test that the element still registers before it is used.",
    "assessment": {
      "prompt": "An unused export proves that its entire module has no observable effects.",
      "answer": false
    },
    "lab": {
      "title": "Separate setup from arithmetic",
      "body": "Imagine a package exporting a sum function and registering UI elements as soon as it loads. A consumer needs only the arithmetic. Moving registration into an explicit initialization module lets the consumer depend on an entry with fewer observable side effects.",
      "prompt": "Why keep a registration test?",
      "answer": "An entry used by existing callers might still be responsible for initialization. Reducing bundle size should not silently remove that contract."
    }
  },
  "bundlers-rolldown-lesson": {
    "question": "How do you compare a Rolldown build with an existing build?",
    "mechanism": "A bundler migration changes module processing, plugin behavior and emitted chunks. Choose observable requirements before comparing speed.",
    "example": "Build the same application with each pipeline. Open the initial route, trigger a lazy route and load a stylesheet and a worker. Compare network failures, output sizes and execution order on the same input revision.",
    "prompt": "Is a shorter build sufficient evidence to switch?",
    "feedback": "No. A fast build that drops a worker or changes initialization order fails the application contract.",
    "assessment": {
      "prompt": "A faster build alone establishes that a bundler replacement is compatible.",
      "answer": false
    },
    "lab": {
      "title": "Build a migration scoreboard",
      "body": "Record the same commit, machine, cold build time, repeated build time and size transferred for the first page. Include a lazy route that relies on a plugin transformation. One comparison now exposes both integration compatibility and the performance difference.",
      "prompt": "Which metric captures whether the first page became heavier?",
      "answer": "Measure the actual transferred entry assets for a fresh visit. Total output size also includes chunks the page might never load."
    }
  },
  "bundlers-parcel-lesson": {
    "question": "Why can Parcel start from an HTML file?",
    "mechanism": "An HTML entry references scripts, styles and images. A bundler can follow those references into a graph of assets and rewrite paths for deployment.",
    "example": "A page links a stylesheet that references a font. The font is part of the graph even though the HTML never names it. Moving the built HTML alone leaves the rewritten font URL without its file.",
    "prompt": "What should you deploy together?",
    "feedback": "Publish the complete output directory with its expected path structure and verify a fresh page load.",
    "assessment": {
      "prompt": "A font referenced through CSS can be part of the asset graph.",
      "answer": true
    },
    "lab": {
      "title": "Trace an indirect asset",
      "body": "Start at the HTML document, follow the stylesheet link and then the font URL inside that stylesheet. Draw three files and two references. After building, inspect the generated names and check the same chain using the deployed base path.",
      "prompt": "Why can correct HTML still produce the wrong typography?",
      "answer": "The stylesheet may load while its font request fails. The browser then uses a fallback face."
    }
  },
  "linters-biome-lesson": {
    "question": "Which problems should Biome fix automatically?",
    "mechanism": "Formatting changes representation. Linting identifies patterns that may affect correctness or maintainability. Review fixes according to whether they can change behavior.",
    "example": "A project has inconsistent indentation and an unused expression that calls a function. Normalizing indentation is straightforward. Removing a call requires knowing whether it performs a side effect.",
    "prompt": "How would you review a large cleanup?",
    "feedback": "Separate mechanical formatting from behavior changes. Run tests and inspect semantic edits in a smaller diff.",
    "assessment": {
      "prompt": "Removing a function call is always a formatting-only change.",
      "answer": false
    },
    "lab": {
      "title": "Separate diagnostics by consequence",
      "body": "A formatter changes spacing. A linter reports a discarded call result. Before removing the call, inspect whether it emits an event or writes state. A value can be unused while the operation producing it is essential.",
      "prompt": "Which change can usually be reviewed mechanically?",
      "answer": "Whitespace-only changes made by the agreed formatter are easier to review separately from edits that alter execution."
    }
  },
  "linters-prettier-lesson": {
    "question": "Why does Prettier reflow a line you just edited?",
    "mechanism": "A formatter reads syntax and prints it under consistent layout rules. Small changes can make an entire expression wrap differently.",
    "example": "A function call fits on one line until a descriptive argument is added. The formatter spreads arguments vertically. Comparing the actual argument order and values helps distinguish the functional edit from the layout changes.",
    "prompt": "What keeps editor and CI output consistent?",
    "feedback": "Use the same project formatter version and configuration in both environments.",
    "assessment": {
      "prompt": "A formatter can wrap an expression across lines without changing the arguments.",
      "answer": true
    },
    "lab": {
      "title": "Compare the syntax before and after",
      "body": "Take a short function call and add a descriptive final argument. Formatting may change line breaks and trailing punctuation. Compare the parsed argument list and order, then review the meaningful addition separately from the formatting.",
      "prompt": "Will formatting a function verify its return value?",
      "answer": "No. Formatting preserves a syntactic representation. Behavior still needs an appropriate check."
    }
  },
  "linters-eslint-lesson": {
    "question": "What decision does an ESLint rule encode?",
    "mechanism": "A lint rule examines code structure for a specified pattern. Its value depends on the failure it prevents and the context in which it runs.",
    "example": "A project checks for accidental assignment in conditions. A developer intended to compare two values but wrote an assignment. A rule can flag that shape before the affected branch runs.",
    "prompt": "Can linting establish that the correct business threshold was chosen?",
    "feedback": "No. A syntactically valid threshold can still be wrong. Test values around the threshold.",
    "assessment": {
      "prompt": "Boundary tests can catch an incorrect threshold that follows all lint rules.",
      "answer": true
    },
    "lab": {
      "title": "Find a valid but wrong condition",
      "body": "A product promises free shipping from 500. Both expressions below are legal and plausible. Run them at 499, 500 and 501. Only one input distinguishes the implementations.",
      "prompt": "Which expression implements the stated threshold?",
      "answer": "The inclusive comparison accepts exactly 500. A style rule cannot infer this business promise without an explicit requirement.",
      "code": {
        "lang": "js",
        "body": "const strict = total => total > 500\nconst inclusive = total => total >= 500"
      }
    }
  },
  "web-security-cors-lesson": {
    "question": "Why can a server call succeed while browser JavaScript cannot read it?",
    "mechanism": "Browsers apply cross-origin response rules to scripts. A server-side client does not operate under the page’s origin policy.",
    "example": "A dashboard and its API run on different origins. The API returns a valid report but the browser cannot expose it to the dashboard without suitable response permission. Configure the API for the intended origin while preserving user checks.",
    "prompt": "Would allowing an origin make every report public?",
    "feedback": "It governs browser sharing with that origin. The service must independently authenticate users and authorize each report.",
    "assessment": {
      "prompt": "An allowed browser origin replaces per-user authorization.",
      "answer": false
    },
    "lab": {
      "title": "Identify which component denied the read",
      "body": "Imagine the API log shows a completed request. The dashboard still reports a browser policy error. Compare the calling origin with the intended response policy and inspect the actual request outcome. Separately verify the application’s membership rule with a controlled test account.",
      "prompt": "Could the API have completed work despite an unreadable result?",
      "answer": "Yes. Browser response visibility and server execution are separate decisions. Do not assume a cross-origin error reversed server work."
    }
  },
  "web-security-https-lesson": {
    "question": "What does HTTPS protect on the way to a site?",
    "mechanism": "TLS establishes an authenticated encrypted connection to the requested host when certificate validation succeeds. It protects the data crossing that connection.",
    "example": "A browser submits an address to a store over HTTPS. The connection protects it in transit. The store still receives the address and must control access to stored orders and logs.",
    "prompt": "Can the browser infer a store’s refund policy from its certificate?",
    "feedback": "No. Connection identity and encryption say nothing about the merchant’s business practices.",
    "assessment": {
      "prompt": "A valid HTTPS certificate guarantees that the merchant follows its refund policy.",
      "answer": false
    },
    "lab": {
      "title": "Draw the endpoints",
      "body": "A browser submits a shipping address to a gateway over TLS. The gateway opens another connection to a warehouse service. Label which system sees plaintext at each end and what protects the second connection. Add a separate box for database storage.",
      "prompt": "Does encrypting the database repair an unprotected internal connection?",
      "answer": "No. Protection in storage and protection during transport apply to different stages of the data journey."
    }
  },
  "web-security-csp-lesson": {
    "question": "How can a page restrict script loading?",
    "mechanism": "A Content Security Policy describes allowed sources and behaviors for the document. The browser evaluates resource requests against those directives.",
    "example": "A course page loads its own scripts and embeds an approved video. Its policy can treat scripts and frames separately. Adding permission to frame a video provider need not permit arbitrary scripts from that provider.",
    "prompt": "Why examine policy reports during rollout?",
    "feedback": "They help identify legitimate dependencies the proposed policy would block before enforcement affects learners.",
    "assessment": {
      "prompt": "Allowing a video frame and allowing a script are separate policy decisions.",
      "answer": true
    },
    "lab": {
      "title": "Separate different resource types",
      "body": "A page needs local scripts and images from a media host. Describe a policy in words that keeps executable scripts local while allowing those images. Test a legitimate image and a required local script during rollout.",
      "prompt": "Does adding an image source also let scripts run from that source?",
      "answer": "An image permission governs images. Script loading is governed by the applicable script directive and its fallback."
    }
  },
  "web-security-owasp-lesson": {
    "question": "How do you use an OWASP category in a feature review?",
    "mechanism": "A category names a recurring class of risk. Translate it into a rule specific to the data and operations in your feature.",
    "example": "For a private notes page, access control means the note owner may read, edit and export. A classroom peer may do none of those. Verify all three actions with fictional accounts in an isolated test.",
    "prompt": "Why include export if the page is already protected?",
    "feedback": "An export may use a separate service. Apply the same ownership rule to every delivery path.",
    "assessment": {
      "prompt": "A private record’s export route needs an ownership check even when its page already has one.",
      "answer": true
    },
    "lab": {
      "title": "Write an authorization matrix",
      "body": "In a fictional classroom, enumerate a note owner, a read-only reviewer and a classmate. Assign read and edit outcomes before testing. The owner can do both. The reviewer can read. The classmate can do neither.",
      "prompt": "How many permitted outcomes should six checks contain?",
      "answer": "Three. Two belong to the owner and one to the reviewer. A service denying every action would fail the positive cases."
    }
  },
  "testing-vitest-lesson": {
    "question": "What makes a Vitest example worth keeping?",
    "mechanism": "A unit test should capture an observable behavior with a small input that would expose a plausible mistake.",
    "example": "A checkout helper grants free shipping at 500. Test totals of 499, 500 and 501. A strict greater-than comparison fails only the middle case, even though most ordinary orders look correct.",
    "prompt": "Why name the middle test explicitly?",
    "feedback": "It documents whether the threshold is inclusive and makes a future rule change easy to find.",
    "assessment": {
      "prompt": "Testing only orders above a threshold distinguishes greater-than from greater-than-or-equal.",
      "answer": false
    },
    "lab": {
      "title": "Write the smallest failing example",
      "body": "A shipping rule charges five below 500 and zero from 500 onward. Import the real function in a Vitest test file. Use fixed amounts so the expected result comes directly from the policy. The exact threshold is the important case.",
      "prompt": "How could a one-character change break only the middle row?",
      "answer": "Changing an inclusive comparison to a strict one leaves lower and higher values unchanged while changing exactly 500.",
      "code": {
        "lang": "ts",
        "body": "import { expect, test } from 'vitest'\nimport { shipping } from './shipping'\ntest.each([[499, 5], [500, 0], [501, 0]])('shipping at %i', (total, fee) => {\n  expect(shipping(total)).toBe(fee)\n})"
      }
    }
  },
  "testing-playwright-lesson": {
    "question": "Why does a Playwright test wait for a visible result?",
    "mechanism": "A browser test observes an application whose network, rendering and event timing vary. Express the condition that establishes success.",
    "example": "After saving a note, expect the new title to appear in the list. Reload and check the title again to distinguish a temporary optimistic update from a persisted save.",
    "prompt": "Would a fixed one-second pause prove persistence?",
    "feedback": "No. A pause measures elapsed time. A fresh read checks the saved result.",
    "assessment": {
      "prompt": "Reloading a page can reveal a save that only updated local UI state.",
      "answer": true
    },
    "lab": {
      "title": "Check a save after reload",
      "body": "Start with a fixture containing a draft titled Orbit. The first assertion waits for confirmation before requesting a new page. The second reads the persisted result. An immediate reload before confirmation could interrupt a valid save.",
      "prompt": "What would a passing confirmation and missing title suggest?",
      "answer": "The interface may have reported success before persistence or the reload may read a different record. Inspect both operations.",
      "code": {
        "lang": "ts",
        "body": "await page.getByRole('button', { name: 'Save' }).click()\nawait expect(page.getByRole('status')).toHaveText('Saved')\nawait page.reload()\nawait expect(page.getByText('Orbit', { exact: true })).toBeVisible()"
      }
    }
  },
  "testing-cypress-lesson": {
    "question": "How do you make a Cypress test independent?",
    "mechanism": "Give each test a known starting state and identify the outcome a user can observe. Avoid relying on another test to create required data.",
    "example": "A rename test creates a fixture note, opens it, changes its title and checks the list. Running this test alone now exercises the same sequence as running it in the suite.",
    "prompt": "What if two tests edit one shared fixture simultaneously?",
    "feedback": "Use separate records or reset state between runs so one test cannot change the other’s starting condition.",
    "assessment": {
      "prompt": "A rename test should depend on an earlier test leaving the expected record behind.",
      "answer": false
    },
    "lab": {
      "title": "Observe the request and the result",
      "body": "Set up a known lesson response before visiting the page. Waiting on the named request tells you when the network phase completes. The visible title assertion then checks the result of rendering. A stub makes the fixture deterministic while leaving the real server outside this test.",
      "prompt": "What does a passing stubbed test leave unverified?",
      "answer": "The real endpoint still needs a contract or integration check. The stub proves how the client handles the supplied response.",
      "code": {
        "lang": "js",
        "body": "cy.intercept('GET', '/api/lesson/7', { title: 'Cache' }).as('lesson')\ncy.visit('/lesson/7')\ncy.wait('@lesson')\ncy.contains('Cache').should('be.visible')"
      }
    }
  },
  "testing-jest-lesson": {
    "question": "When should a Jest test use a fake clock?",
    "mechanism": "Time-based behavior is easier to verify when the test controls when time advances. This separates the timing rule from the speed of the test machine.",
    "example": "A search waits 300 ms after typing. Advance a fake clock by 299 ms and expect no request. Advance one more millisecond and expect one request. Restore real timers afterward.",
    "prompt": "What if another character arrives at 250 ms?",
    "feedback": "Restart the delay from that input. The original deadline should produce no request.",
    "assessment": {
      "prompt": "A controlled clock can verify both sides of a debounce deadline.",
      "answer": true
    },
    "lab": {
      "title": "Check both sides of a timer",
      "body": "Imagine a Jest test configured with fake timers and a mocked save function. Schedule a delayed call. Inspect the mock immediately before and at the deadline to distinguish the intended delay from an immediate call.",
      "prompt": "Why restore the real clock at the end of the test?",
      "answer": "A later test may rely on ordinary time. Restoring timers prevents one test’s control of time from leaking into another.",
      "code": {
        "lang": "js",
        "body": "jest.useFakeTimers()\nconst save = jest.fn()\nsetTimeout(save, 300)\njest.advanceTimersByTime(299)\nexpect(save).not.toHaveBeenCalled()\njest.advanceTimersByTime(1)\nexpect(save).toHaveBeenCalledTimes(1)\njest.useRealTimers()"
      }
    }
  },
  "web-apis-lesson": {
    "question": "How should you design around a browser API that may be unavailable?",
    "mechanism": "Browser features can depend on context, permission and user action. Check availability and handle rejection as part of the ordinary interface.",
    "example": "A Copy button tries the clipboard API after a click. If permission is declined, the page leaves the text selected and explains how to copy manually. A success message appears only after the operation completes.",
    "prompt": "Why check both availability and completion?",
    "feedback": "An available method can still reject a particular request. The user needs the actual outcome.",
    "assessment": {
      "prompt": "A browser exposing a clipboard method guarantees permission for the next write.",
      "answer": false
    },
    "lab": {
      "title": "Preserve a manual route",
      "body": "Imagine a copy control beside an order reference. Show the visible reference even when copying is unavailable. The example returns a success flag so the caller can choose a message after it knows the result.",
      "prompt": "Which message fits a failed write?",
      "answer": "Offer to select the visible text manually. Avoid announcing that the reference was copied.",
      "code": {
        "lang": "js",
        "body": "async function copy(text) {\n  if (!navigator.clipboard) return false\n  try {\n    await navigator.clipboard.writeText(text)\n    return true\n  } catch { return false }\n}"
      }
    }
  },
  "ssr-nextjs-lesson": {
    "question": "What belongs on the server in a Next.js product page?",
    "mechanism": "Separate work needed to prepare the initial page from interactions requiring browser state. The server can load product data while a small interactive control manages quantity.",
    "example": "The server renders a product name and price. A quantity picker responds immediately to clicks. At checkout the service recalculates the order using the current price, because the displayed value can be stale.",
    "prompt": "Which data should cross into the picker?",
    "feedback": "Only the public product identifier and display values it needs. Keep internal pricing credentials on the server.",
    "assessment": {
      "prompt": "The browser’s displayed price is sufficient authority for a final charge.",
      "answer": false
    },
    "lab": {
      "title": "Draw a component boundary",
      "body": "Imagine the product page contains a description, a quantity selector and a staff-only cost field. The server reads the product and chooses public values. The selector needs the current quantity and displayed unit price. The cost field belongs to a separate authorized workflow.",
      "prompt": "Which calculation must happen again when the order is submitted?",
      "answer": "Recalculate the payable total using authoritative prices, inventory and applicable discounts before accepting the order."
    }
  },
  "ssr-tanstack-start-lesson": {
    "question": "Why load route data before rendering in TanStack Start?",
    "mechanism": "A route loader can associate data requirements with the route and its parameters. Server rendering can then produce meaningful initial HTML.",
    "example": "Opening the URL for lesson seven loads lesson seven’s title and body. Navigating to lesson eight changes the route parameter. A cache keyed only by the word lesson would incorrectly reuse seven.",
    "prompt": "What belongs in the data identity?",
    "feedback": "Include the lesson identifier and any locale or authorized scope that changes the returned content.",
    "assessment": {
      "prompt": "A lesson cache should distinguish different lesson identifiers.",
      "answer": true
    },
    "lab": {
      "title": "Predict the result of a route change",
      "body": "A tutor moves between two lesson routes and then changes language. Write the three identities on paper. A key containing the lesson number distinguishes different lessons, but the language change can still reuse the previous translation. Include both dimensions when they affect the result.",
      "prompt": "Can two learners share the same cached progress under that key?",
      "answer": "Progress additionally depends on the account. Keep that private data scoped separately from public translations."
    }
  },
  "ssr-react-router-lesson": {
    "question": "How does a React Router loader help a direct visit?",
    "mechanism": "On a server-rendered route, matching a URL determines which data must be loaded before the response is produced. A direct visit has no prior client navigation state.",
    "example": "A reader opens a shared article link in a new tab. The loader reads the slug and requests the article. An unknown slug can produce a proper missing-page response instead of an empty article shell.",
    "prompt": "Why test with a fresh tab?",
    "feedback": "Navigation from a list may accidentally depend on data already held in memory. A direct visit exposes that dependency.",
    "assessment": {
      "prompt": "A direct visit tests whether a route depends on earlier in-memory navigation state.",
      "answer": true
    },
    "lab": {
      "title": "Reconstruct a direct navigation",
      "body": "Open a lesson URL in a fresh browser context with no list data. Read the path parameter as a string and ask the repository for the corresponding public lesson. When the lookup fails, distinguish an unknown lesson from a failed connection to the service.",
      "prompt": "Why should an unavailable database avoid producing a permanent missing-page response?",
      "answer": "A temporary outage tells you nothing about whether the record exists. A missing-page response can send the learner in the wrong direction.",
      "code": {
        "lang": "ts",
        "body": "export async function loader({ params }) {\n  const lesson = await findPublicLesson(params.slug)\n  if (!lesson) throw new Response('Missing', { status: 404 })\n  return lesson\n}"
      }
    }
  },
  "ssr-astro-lesson": {
    "question": "Which parts of an Astro page need browser JavaScript?",
    "mechanism": "A page can send rendered HTML for most content and attach browser behavior to selected interactive regions, often called islands.",
    "example": "An article includes a heading, paragraphs and an audio player. The article remains readable without activating a client framework. The player needs behavior for its interactive controls.",
    "prompt": "What happens if the player initializes late?",
    "feedback": "Readers should still see the article and a meaningful player placeholder. Reserve space to avoid shifting the text.",
    "assessment": {
      "prompt": "A static article must hydrate all paragraphs before its audio player can be interactive.",
      "answer": false
    },
    "lab": {
      "title": "Decide when interactivity matters",
      "body": "An episode page includes a play control above the fold and a waveform editor below a long transcript. Compare the cost of activating everything on page load with delaying the editor until it approaches the viewport. Keep the text available independently.",
      "prompt": "Which feature deserves earlier activation?",
      "answer": "The play control serves the immediate task. A below-the-fold editor can often wait if its loading state and keyboard access remain clear."
    }
  },
  "ssr-nuxt-lesson": {
    "question": "Why can a Nuxt page show the wrong first frame?",
    "mechanism": "Hydration attaches browser behavior to server-rendered markup. The initial browser render should agree with what the server produced.",
    "example": "A server formats a date in UTC while a browser immediately formats it in the visitor’s local time. Near midnight the calendar dates can differ. Start with the same labeled value and localize after the client knows the user’s timezone.",
    "prompt": "Would refreshing always fix this?",
    "feedback": "No. Both environments can repeat the same disagreement. Align the initial formatting inputs.",
    "assessment": {
      "prompt": "Different timezone assumptions can cause disagreement during hydration.",
      "answer": true
    },
    "lab": {
      "title": "Reproduce a timezone disagreement",
      "body": "Take an event recorded at 23:30 UTC on Monday. A reader three hours ahead sees Tuesday at 02:30. If server and browser each render a local weekday from the same instant, both computations can be internally correct and still disagree on the page.",
      "prompt": "How could the initial render stay predictable?",
      "answer": "Send one explicitly labeled timezone representation for both initial renders. Offer local formatting when the browser has the needed context."
    }
  },
  "ssr-sveltekit-lesson": {
    "question": "What should stay inside a SvelteKit server load function?",
    "mechanism": "Server-only loading can use protected resources. The values returned for rendering may still reach the browser, so choose them explicitly.",
    "example": "A subscription page checks billing status with an internal credential. The loader returns a plan name and renewal date. It leaves the credential and provider response metadata in the service layer.",
    "prompt": "Can the browser decide whether to renew a subscription by changing the label?",
    "feedback": "No. A renewal action needs independent authentication and validation against the actual account.",
    "assessment": {
      "prompt": "Every field retrieved by a server load function should be returned to the browser.",
      "answer": false
    },
    "lab": {
      "title": "Audit the return value",
      "body": "A server fetches a billing account containing plan name, internal notes and a payment reference. List the fields the page displays. Construct the response using that list and inspect what is actually serialized for the browser.",
      "prompt": "Which property would you return for a plan badge?",
      "answer": "Return the public plan label. Keep operational notes and unneeded payment identifiers inside the service boundary.",
      "code": {
        "lang": "ts",
        "body": "const account = await readAuthorizedAccount()\nreturn { plan: account.publicPlanName }"
      }
    }
  },
  "ssr-angular-lesson": {
    "question": "Why does an Angular server render fail on a browser-only feature?",
    "mechanism": "Server rendering runs before a visitor’s browser document exists. Code that needs a physical viewport must wait for an appropriate browser phase.",
    "example": "A chart measures its container during initialization. The server can render a title, accessible data summary and reserved chart area. The browser measures the actual width and draws the chart after rendering.",
    "prompt": "Why keep the summary after the chart appears?",
    "feedback": "The summary provides a text alternative and useful information even when drawing fails.",
    "assessment": {
      "prompt": "A server-rendered summary can be useful before a chart measures its container.",
      "answer": true
    },
    "lab": {
      "title": "Plan a viewport-independent fallback",
      "body": "A server cannot measure the user’s current chart width. Start with the chart title, a short textual conclusion and a reserved region. Once the browser has measured the region, render the detailed chart. Resize the container and observe what must be recomputed.",
      "prompt": "Which values should stay stable across sizes?",
      "answer": "The underlying numbers and meaning of the summary remain the same. Tick density and label placement can adapt to the measured width."
    }
  },
  "deployment-github-pages-lesson": {
    "question": "Which routes can GitHub Pages serve directly?",
    "mechanism": "A static host looks for files corresponding to requested paths. Client-side navigation can display routes that have no matching file on the host.",
    "example": "A portfolio links to a project using a path handled only in JavaScript. Clicking from home works. Refreshing asks the host for that path directly. Generating an HTML file for each project makes direct visits possible.",
    "prompt": "Why verify the repository prefix too?",
    "feedback": "A project site may live below a path prefix. Root-relative assets can point outside the deployed site.",
    "assessment": {
      "prompt": "A path that works through client navigation always has a matching static file.",
      "answer": false
    },
    "lab": {
      "title": "Check a nested project route",
      "body": "Imagine a site published below /portfolio/. The build emits index.html and work/index.html. Write the public URL of each file and the stylesheet it references. A leading slash in a stylesheet path starts at the domain root, even when the page lives two directories deeper.",
      "prompt": "Which URL should be tested in a clean tab?",
      "answer": "Open /portfolio/work/ directly and verify the requested asset path includes the correct project location."
    }
  },
  "deployment-vercel-lesson": {
    "question": "Why does a Vercel SPA work until you refresh?",
    "mechanism": "In a client-rendered application, internal navigation changes the browser URL while the app stays loaded. Refreshing sends the full path to the host.",
    "example": "A learning app has a real index file and a client route for lessons. Configure a fallback for intended client routes so the app can load and interpret the URL. Preserve real files and API endpoints.",
    "prompt": "What should a missing API route return?",
    "feedback": "An appropriate API error. Returning the HTML shell can cause a confusing JSON parsing failure.",
    "assessment": {
      "prompt": "Every missing API request should receive the SPA HTML document.",
      "answer": false
    },
    "lab": {
      "title": "Build a refresh checklist",
      "body": "Choose a real client route, a real asset, an unknown client route and a missing API route. Test them by pasting their URLs directly into a fresh browser. Record the expected content type for each. A fallback that answers all four with identical HTML is too broad.",
      "prompt": "What should an unknown application route show?",
      "answer": "If the application owns that path, its router can display an application-specific missing-page state. Preserve the server’s distinct behavior for missing assets and APIs."
    }
  },
  "deployment-netlify-lesson": {
    "question": "How do you verify a Netlify publish directory?",
    "mechanism": "The build command creates output. The publish directory tells the host which part of that output becomes the website.",
    "example": "A project emits its index and assets under dist. Publishing the repository root instead can expose source paths and leave the intended entry unavailable. Inspect the output tree and preview the published site.",
    "prompt": "Which two requests should you check first?",
    "feedback": "Load the root HTML and one asset referenced by it. Both should return the expected content types.",
    "assessment": {
      "prompt": "A build can succeed while an incorrect publish directory produces a broken site.",
      "answer": true
    },
    "lab": {
      "title": "Trace the deployed artifact",
      "body": "An application generates dist/index.html and dist/assets/main.js. If dist is the public root, the browser should request /assets/main.js. If the outer directory is published, the same URL points to a different location. Compare actual URLs instead of guessing from the local directory tree.",
      "prompt": "What does a JavaScript request returning HTML suggest?",
      "answer": "Check for a missing asset routed into the page fallback and verify the selected publish directory."
    }
  },
  "deployment-cloudflare-lesson": {
    "question": "When does a Cloudflare deployment need request-time logic?",
    "mechanism": "Static assets can be reused across visitors. A request requiring current identity or personalized data needs a trusted service to compute the result.",
    "example": "A public syllabus is identical for everyone. A progress badge depends on the signed-in learner. Serve the syllabus as a shared asset and fetch the badge from an authorized endpoint with a private cache policy.",
    "prompt": "Why avoid sharing the entire rendered page?",
    "feedback": "The page may contain a previous learner’s progress. Separate reuse rules for public and private data.",
    "assessment": {
      "prompt": "Public descriptions and private progress can use different reuse policies.",
      "answer": true
    },
    "lab": {
      "title": "Compare two responses for the same page",
      "body": "Imagine two learners load a public syllabus. The heading and module descriptions match, but the completion badge differs. Keep the shared response limited to identical public information and fetch each learner’s badge separately after authentication.",
      "prompt": "How would you verify the split?",
      "answer": "Use two fictional accounts with different progress. Confirm identical syllabus content and distinct authorized badge results after alternating visits."
    }
  },
  "deployment-railway-lesson": {
    "question": "What does a Railway service need after its build succeeds?",
    "mechanism": "A running web service needs a start command, runtime configuration and a listener reachable by the platform. A successful compile does not open a network port.",
    "example": "A server starts on a development-only address while the platform routes traffic to its assigned port. The process appears alive but the health check cannot reach it. Read the deployment port from configuration and bind the intended interface.",
    "prompt": "What should a readiness check establish?",
    "feedback": "The service can handle its essential requests. Keep the check bounded so a slow dependency cannot consume unlimited resources.",
    "assessment": {
      "prompt": "A successful compile proves the service is listening on the platform’s expected port.",
      "answer": false
    },
    "lab": {
      "title": "Follow a startup failure",
      "body": "An application prints that configuration loaded but never logs that it began listening. Review initialization in order. A database migration, missing environment variable or unavailable dependency can prevent the process from reaching its listening step. Verify that step before diagnosing the public URL.",
      "prompt": "What does a successful process start leave unknown?",
      "answer": "It establishes that execution began. The application still needs to reach readiness, bind the intended port and answer requests."
    }
  },
  "deployment-render-lesson": {
    "question": "Which Render service should host background work?",
    "mechanism": "A web service receives requests. A background worker consumes queued jobs without requiring a visitor to keep a connection open.",
    "example": "An export takes two minutes. The web service records a job and returns its identifier. A worker generates the file and updates its status. A later page visit reads that status even if the browser closed.",
    "prompt": "Where should the completed report live?",
    "feedback": "Use durable storage available to the authorized download service. A temporary file inside one worker is insufficient.",
    "assessment": {
      "prompt": "A durable job lets an export continue after the requesting tab closes.",
      "answer": true
    },
    "lab": {
      "title": "Follow a job past a restart",
      "body": "A user requests a report and gets a durable job reference. The worker finishes the data query and then restarts before uploading the report. Plan how a replacement worker can find the incomplete job, repeat safe steps and mark it complete only when the output exists.",
      "prompt": "Why avoid keeping the only job record in memory?",
      "answer": "The process that owns that memory may disappear. Durable state lets the replacement recover the work and status."
    }
  },
  "type-checkers-lesson": {
    "question": "Why does TypeScript accept data that later fails?",
    "mechanism": "Static types describe what the compiler can establish from the program. A remote response is external data and needs runtime validation.",
    "example": "A profile endpoint returns a nullable nickname. A type assertion claiming a string changes no bytes. Calling a string method on null fails. Check the value first and model the missing case explicitly.",
    "prompt": "When is a default display name appropriate?",
    "feedback": "Use one when the product allows a missing nickname. Keep validation failures distinct from deliberately absent values.",
    "assessment": {
      "prompt": "A TypeScript assertion converts a null response into a valid string at runtime.",
      "answer": false
    },
    "lab": {
      "title": "Check the response at runtime",
      "body": "Treat the nickname as an unknown value. Narrow it before using string methods, then decide what an empty string means. Type checking can follow the branch because the runtime condition proves the type for that branch.",
      "prompt": "What would the helper return for null and for a name with outer spaces?",
      "answer": "Null produces the fallback. A supplied string is trimmed first, so a name surrounded by spaces becomes the visible name.",
      "code": {
        "lang": "ts",
        "body": "function label(value: unknown) {\n  return typeof value === 'string' && value.trim()\n    ? value.trim() : 'Guest'\n}"
      }
    }
  },
  "ssg-astro-lesson": {
    "question": "How does Astro generate a page per article?",
    "mechanism": "Static generation runs rendering during a build. A dynamic route needs a list of paths and the data for each page.",
    "example": "A blog contains three published posts and one draft. Generate paths from published slugs and inspect the three output pages. A new post added tomorrow needs another build or a separate request-time strategy.",
    "prompt": "Why filter drafts before generating paths?",
    "feedback": "Removing a navigation link does not remove a generated file. A direct URL could still reach it.",
    "assessment": {
      "prompt": "A generated draft file may be accessible even if navigation omits it.",
      "answer": true
    },
    "lab": {
      "title": "Count generated pages",
      "body": "Suppose a collection has twelve posts, three drafts and one published index. Generating a detail page for every published post gives nine detail pages. The index is an additional route. Compare the set of generated detail paths with the list of eligible records.",
      "prompt": "A draft appears in the output but is absent from the index. Is it private?",
      "answer": "No. Anyone who can access its static file may read it. Exclude the draft from generation and verify the published output."
    }
  },
  "ssg-nextjs-lesson": {
    "question": "How fresh is a statically generated Next.js page?",
    "mechanism": "A static page reflects data available when it was generated. Decide what event should refresh it and how much delay the product can tolerate.",
    "example": "A course description changes once a month and can wait for a rebuild. Seat availability changes each minute. Keep the descriptive page reusable and verify capacity against a current service when a student enrolls.",
    "prompt": "What if the page shows one seat and two learners enroll?",
    "feedback": "The authoritative enrollment operation must enforce capacity. A freshly rendered count alone cannot reserve the seat.",
    "assessment": {
      "prompt": "A static seat count can enforce capacity when two people enroll simultaneously.",
      "answer": false
    },
    "lab": {
      "title": "Estimate the age of a static result",
      "body": "A scheduled build begins every thirty minutes and takes five minutes. Content published just after a build reads its inputs may wait nearly thirty minutes for the next start and five more for publication. Additional caching can extend that wait.",
      "prompt": "Would this meet a requirement to publish within ten minutes?",
      "answer": "No. Choose a different refresh mechanism or publish time-sensitive information through a current data source."
    }
  },
  "ssg-vuepress-lesson": {
    "question": "Why can a VuePress link work locally and break after publishing?",
    "mechanism": "A documentation generator turns source files into routes and resolves links relative to a configured site base. The public path may include an extra directory.",
    "example": "A guide is deployed under a product documentation prefix. An absolute image URL beginning at the domain root bypasses that prefix. Check generated HTML against the actual deployment location.",
    "prompt": "How would you verify the fix?",
    "feedback": "Open the nested guide directly in the built site and load its image without first visiting the home page.",
    "assessment": {
      "prompt": "A nested deployment can require a different asset base than a root deployment.",
      "answer": true
    },
    "lab": {
      "title": "Review a documentation move",
      "body": "A guide moves from the domain root to /manual/. Search its rendered links for absolute paths to images, downloads and neighboring pages. Test a nested chapter through a direct visit. A working home page can conceal broken nested references.",
      "prompt": "Which reference is sensitive to the deployment base?",
      "answer": "A path beginning with a slash targets the domain root. Use the generator’s base-aware asset handling where the asset belongs under the manual."
    }
  },
  "ssg-eleventy-lesson": {
    "question": "How does Eleventy reuse a layout across pages?",
    "mechanism": "A template combines page data with a shared layout at build time. A collection groups related input files for indexes and navigation.",
    "example": "Three recipes supply different titles and ingredients. One layout supplies the header and article structure. A collection produces an index linking all published recipes. Changing the shared heading affects every regenerated recipe.",
    "prompt": "Why might a new recipe be absent from the index?",
    "feedback": "Check collection membership, publication filters and whether the build ran after the file was added.",
    "assessment": {
      "prompt": "A shared layout automatically publishes every draft in the collection.",
      "answer": false
    },
    "lab": {
      "title": "Follow one front-matter change",
      "body": "A tutorial appears in a collection selected by tag. Changing its tag can remove it from the index while its individual page continues to build. Verify the source metadata, collection filter and generated file independently.",
      "prompt": "Does absence from the index establish deletion?",
      "answer": "No. The collection controls listing membership. The output path can remain accessible until generation or deployment removes it."
    }
  },
  "ssg-nuxt-lesson": {
    "question": "Which Nuxt routes can a static build discover?",
    "mechanism": "Prerendering needs a concrete URL for every output page. A parameterized route describes a pattern but does not by itself list every valid identifier.",
    "example": "A catalog links nine products from its listing. A tenth is reachable only through a search form. A link-based crawl can miss it. Include the known public product paths in the generation input.",
    "prompt": "How should you verify completeness?",
    "feedback": "Compare expected published slugs with generated routes and open a sample that lacks a navigation link.",
    "assessment": {
      "prompt": "A crawler following links will always find a product reachable only through a search form.",
      "answer": false
    },
    "lab": {
      "title": "Check expected routes against actual output",
      "body": "Collect the public product slugs from the catalog and compare them with the prerendered paths. A product discovered only by submitting a search form can be absent even though it has a valid slug. A simple set comparison isolates missing outputs.",
      "prompt": "Which other difference deserves review?",
      "answer": "Unexpected generated paths can expose stale or withdrawn products. Compare both directions.",
      "code": {
        "lang": "js",
        "body": "const expected = ['tea', 'coffee', 'cocoa']\nconst built = new Set(['coffee', 'tea'])\nconsole.log(expected.filter(slug => !built.has(slug))) // cocoa"
      }
    }
  },
  "more-than-a-library": {
    "question": "When does a component library become a design system?",
    "mechanism": "A reusable component handles implementation. A system also records when to use it, who maintains it and how changes reach consumers.",
    "example": "Two teams use the same modal but disagree on where focus returns. A shared interaction rule, keyboard example and regression test make the decision portable across screens.",
    "prompt": "What should a change proposal include?",
    "feedback": "Show the user problem, affected consumers, intended behavior and migration evidence for existing uses."
  },
  "decisions-as-data": {
    "question": "Why give a color two names?",
    "mechanism": "A primitive token records a value. A semantic token describes the job that value performs in a particular theme.",
    "example": "A blue value appears in both links and informational banners. Mapping separate semantic roles to that value allows dark mode to lighten links while leaving the banner unchanged.",
    "prompt": "Which token should a link component consume?",
    "feedback": "Use the link role so a theme can change its meaning consistently across all link instances."
  },
  "components-people-adopt": {
    "question": "Why do teams bypass a shared component?",
    "mechanism": "A reusable component has to support real content and interaction states. A missing state can make each consumer rebuild the same behavior.",
    "example": "Three teams add loading indicators around a shared Save button. The component can own the pending state, prevent duplicate activation and retain an accessible name. Stories should include long translations and keyboard use.",
    "prompt": "What would you measure after release?",
    "feedback": "Check whether callers remove their duplicate wrappers and whether the same pending behavior holds across screens."
  },
  "performance-lighthouse-lesson": {
    "question": "Why can two Lighthouse scores differ?",
    "mechanism": "A lab run measures a page under particular device, network and execution conditions. Other tasks and cache state can change the observed timing.",
    "example": "Run a page several times with the same settings. A slow run coincides with a large hero image download. Examine the timing breakdown and repeat after resizing the image to distinguish the change from normal variation.",
    "prompt": "Why compare field data as well?",
    "feedback": "A controlled lab isolates causes. Real visitors experience different devices, locations and navigation patterns.",
    "assessment": {
      "prompt": "Repeated runs with consistent settings help distinguish a performance change from run-to-run variation.",
      "answer": true
    },
    "lab": {
      "title": "Compare a set of runs",
      "body": "A page records loading times of 1.8, 1.9 and 4.7 seconds before a change. Afterward it records 1.7, 1.8 and 1.9. The fastest runs improved only slightly. The long outlier deserves separate investigation because it could be a recurring slow experience or environmental noise.",
      "prompt": "What are the two medians?",
      "answer": "Sort each set and take the middle value. The medians are 1.9 and 1.8 seconds. More runs and comparable conditions help interpret that small difference."
    }
  },
  "performance-devtools-lesson": {
    "question": "How do DevTools help separate network delay from rendering delay?",
    "mechanism": "The Network panel shows when bytes arrive. A performance recording shows what the main thread does before the page responds.",
    "example": "Search data arrives in 150 ms but rows appear after 900 ms. The trace shows a long synchronous sort and repeated layout work. Optimizing the server alone cannot remove most of this wait.",
    "prompt": "Which experiment would isolate the list cost?",
    "feedback": "Render a small fixed subset from the same response and compare the main-thread time while keeping the request unchanged.",
    "assessment": {
      "prompt": "An early network response proves that the user saw the result immediately.",
      "answer": false
    },
    "lab": {
      "title": "Read a small performance trace",
      "body": "Data arrives at 200 ms. A script begins processing at 220 ms and finishes at 700 ms. The next paint appears at 760 ms. Divide the time after data arrival into scheduling delay, processing and time until paint.",
      "prompt": "How much could removing half the script work save?",
      "answer": "Processing takes 480 ms. Halving it saves about 240 ms if the remaining work and scheduling stay the same."
    }
  },
  "performance-service-workers-lesson": {
    "question": "Why does an old app appear after deployment?",
    "mechanism": "A service worker can intercept requests and return stored responses. A new deployment does not immediately replace every active client or cache.",
    "example": "A learner keeps a tab open through a release. The active worker still serves an older shell. Version the assets, coordinate activation and keep the files required by existing tabs until they can transition safely.",
    "prompt": "What should an update test include?",
    "feedback": "Keep one tab open across two builds and try a lazy route before and after refresh. Check both online and offline behavior.",
    "assessment": {
      "prompt": "An existing client can remain under an older service worker during a release.",
      "answer": true
    },
    "lab": {
      "title": "Test two app versions together",
      "body": "Open version A, keep the tab alive and release version B in a test environment. From the old tab open a lazy route that has never been loaded. The old runtime may request a chunk that the new build renamed. Observe which files the active worker and host can still provide.",
      "prompt": "Why keep an update prompt or recovery flow?",
      "answer": "A learner may have unsaved work. Offer a way to transition to compatible assets without discarding their current draft."
    }
  },
  "performance-cache-control-lesson": {
    "question": "When should a browser revalidate a response?",
    "mechanism": "Freshness determines how long a cached response can be reused directly. A validator lets the server confirm whether an older response is still current.",
    "example": "A syllabus has max-age of sixty seconds. A repeat view at thirty seconds may reuse it. At ninety seconds a conditional request with its ETag can receive 304, allowing reuse of the stored body.",
    "prompt": "Does no-cache always forbid storage?",
    "feedback": "No. It requires validation before reuse. Use no-store when the representation should not be retained by caches.",
    "assessment": {
      "prompt": "The no-cache directive always prevents a response from being stored.",
      "answer": false
    },
    "lab": {
      "title": "Calculate a reuse window",
      "body": "An eligible public response is stored at noon with a maximum age of 120 seconds. Ignore transport age for this example. At 12:01:30 the response has thirty seconds of freshness left. At 12:02:10 a normal reuse needs validation or a new response.",
      "prompt": "If the origin answers 304, where does the visible body come from?",
      "answer": "The browser reuses the stored body. The response confirms that the selected representation remains valid.",
      "code": {
        "lang": "http",
        "body": "Cache-Control: public, max-age=120\nETag: \"lesson-12\""
      }
    }
  },
  "performance-streamed-responses-lesson": {
    "question": "Why stream a response in pieces?",
    "mechanism": "A stream can deliver usable content before the entire result is ready. The client must handle partial data and a possible interruption.",
    "example": "An export sends a header and batches of records. A network chunk ends halfway through a record. The parser keeps the incomplete portion and combines it with the next chunk before decoding a full record.",
    "prompt": "How should the UI treat a disconnected stream?",
    "feedback": "Mark the result incomplete unless the expected completion condition was reached. Show what can be retried safely.",
    "assessment": {
      "prompt": "A network chunk can end in the middle of an application record.",
      "answer": true
    },
    "lab": {
      "title": "Reassemble a split record",
      "body": "Imagine a newline-delimited stream carrying the records red, blue and green. The first network chunk ends after the letters bl. Only red is complete. Keep bl until the next chunk provides ue and a newline, then deliver blue exactly once.",
      "prompt": "Can counting chunks tell you how many records arrived?",
      "answer": "No. One chunk can contain several records or part of one. Count completed records according to the application format."
    }
  },
  "web-components-templates-lesson": {
    "question": "Why clone a template before inserting it?",
    "mechanism": "An HTML template holds inert content that can be copied to create independent document fragments.",
    "example": "A results list needs three cards. Clone the template content for each result, fill its text fields and append the fragment. Reusing one live node three times would move that same node between positions.",
    "prompt": "Why avoid a fixed ID inside every copy?",
    "feedback": "Duplicate IDs make label associations and document lookups ambiguous. Generate unique IDs where needed.",
    "assessment": {
      "prompt": "Appending the same live element three times creates three independent copies.",
      "answer": false
    },
    "lab": {
      "title": "Create two independent list items",
      "body": "Assume a template contains one li and the page has an empty ul. Each iteration deep-clones the template content, writes one label and appends the new fragment. The original template remains available for the next iteration.",
      "prompt": "What happens if you change the second item afterward?",
      "answer": "The first item stays unchanged because each clone has a separate node identity.",
      "code": {
        "lang": "js",
        "body": "for (const label of ['Tea', 'Coffee']) {\n  const copy = template.content.cloneNode(true)\n  copy.querySelector('li').textContent = label\n  list.append(copy)\n}"
      }
    }
  },
  "web-components-custom-elements-lesson": {
    "question": "When should a custom element attach a listener?",
    "mechanism": "Custom elements can be connected, removed and reconnected. Pair setup with cleanup so repeated attachment preserves a single active subscription.",
    "example": "A clock element starts a timer when connected. It clears the timer on disconnection and starts a new one when reattached. Without cleanup, detached clocks could keep running.",
    "prompt": "How would you test the lifecycle?",
    "feedback": "Attach, remove and reattach the same element. Verify that each interval produces one update and removal stops updates.",
    "assessment": {
      "prompt": "Disconnecting an element is an opportunity to release its timer.",
      "answer": true
    },
    "lab": {
      "title": "Pair setup with cleanup",
      "body": "A custom element starts a timer every time it connects. Imagine removing and reinserting the same element three times. If the old timer survives each removal, several callbacks now run per interval. Keep the handle on the instance and clear it during disconnection.",
      "prompt": "When should a removed clock update next?",
      "answer": "It should stop until connected again. After reconnection only one active interval should remain.",
      "code": {
        "lang": "js",
        "body": "class AppClock extends HTMLElement {\n  connectedCallback() {\n    this.timer = setInterval(() => { this.textContent = new Date().toLocaleTimeString() }, 1000)\n  }\n  disconnectedCallback() { clearInterval(this.timer) }\n}\ncustomElements.define('app-clock', AppClock)"
      }
    }
  },
  "web-components-shadow-dom-lesson": {
    "question": "What does a shadow root isolate?",
    "mechanism": "Shadow DOM gives a component a local document tree and scopes many styling rules. Inherited properties and explicit styling hooks can still cross that boundary.",
    "example": "A global rule targets every button in the outer document. A button inside a shadow root has its own local styles. The component can expose a CSS custom property for the theme color.",
    "prompt": "Should private customer data be protected by putting it inside a shadow root?",
    "feedback": "No. Styling encapsulation is not an authorization boundary. Keep inaccessible data out of the browser.",
    "assessment": {
      "prompt": "A shadow root provides a secure place to store private data sent to the browser.",
      "answer": false
    },
    "lab": {
      "title": "Expose one styling decision",
      "body": "An internal button uses a custom property for its foreground and supplies a fallback. The host can set that property without selecting the internal button or depending on how it is nested. Rename the internal class and confirm the documented property still works.",
      "prompt": "Which contract should a theme rely on?",
      "answer": "The documented custom property is the stable interface. A private class can change when the component is reorganized.",
      "code": {
        "lang": "css",
        "body": "button { color: var(--action-color, navy); }"
      }
    }
  },
  "graphql-apollo-lesson": {
    "question": "Why can Apollo update two screens from one mutation?",
    "mechanism": "A normalized cache stores identifiable objects under shared keys. Multiple query results can refer to one entity rather than independent copies.",
    "example": "The list and detail view both contain a Book with ID seven. A mutation returns its identity and updated title. With matching cache identity the new title can appear in both views. A newly created book may still need list membership updated.",
    "prompt": "Why might a list stay unchanged after creation?",
    "feedback": "Knowing a new entity exists does not specify which filtered lists should include it. Update the relevant connection or refetch it.",
    "assessment": {
      "prompt": "Updating an entity and deciding membership of a filtered list are separate cache operations.",
      "answer": true
    },
    "lab": {
      "title": "Trace an update through identity",
      "body": "A list contains references to Book 7 and Book 8. A detail panel reads Book 7. A mutation changes the title of Book 7 and returns the fields needed to identify it. Both consumers can observe the updated entity. A title-sorted list may still need to change order.",
      "prompt": "Why might a renamed book stay in the wrong position?",
      "answer": "Updating entity fields does not determine the sorting rule for every cached list. Reorder or refresh lists with affected ordering."
    }
  },
  "graphql-relay-lesson": {
    "question": "Why put a Relay fragment beside a component?",
    "mechanism": "A fragment declares the fields a component needs on a particular graph type. Larger operations compose those declarations into a request.",
    "example": "A profile card needs a display name. An avatar child needs a photo URL. Composing the avatar fragment lets the child evolve its data needs without duplicating its field list across parents.",
    "prompt": "Who should declare an extra image description used only by the avatar?",
    "feedback": "The avatar fragment should own it. Regenerate artifacts and check the resulting operation.",
    "assessment": {
      "prompt": "A child component can declare its own data requirements in a fragment.",
      "answer": true
    },
    "lab": {
      "title": "Follow a fragment through a tree",
      "body": "A search page and an author page both render a profile card. The card renders an avatar. If the avatar starts showing a descriptive label, its fragment can declare the added field. Both parent operations then compose the updated requirement.",
      "prompt": "What should you inspect after generating artifacts?",
      "answer": "Check both operations request the field and that the component handles absent descriptions according to the schema."
    }
  },
  "accessibility-lesson": {
    "question": "Can someone complete the task without seeing the screen?",
    "mechanism": "Accessibility includes perceiving the current state, reaching controls and understanding the result. Check a complete task with the keyboard and assistive technology.",
    "example": "A learner opens a dialog, chooses a lesson and returns to the page. Focus enters the dialog, stays within its controls while modal and returns to the opener on dismissal. A clear name identifies the dialog.",
    "prompt": "What if the opener was removed after a successful action?",
    "feedback": "Move focus to a sensible next location such as the newly created lesson or its list heading.",
    "assessment": {
      "prompt": "Returning focus to a removed element is a dependable way to complete a dialog interaction.",
      "answer": false
    },
    "lab": {
      "title": "Walk the focus order",
      "body": "Use a keyboard to open a dialog from the third item in a results list. Close it without saving and note where focus lands. Repeat after deleting that third item. The second path needs a surviving destination near the previous position.",
      "prompt": "Why avoid returning to the top of the page?",
      "answer": "It makes the learner traverse unrelated controls again and loses their position in the list. A neighboring result or heading gives a more useful continuation."
    }
  },
  "pwas-lesson": {
    "question": "Which promise does an offline app make?",
    "mechanism": "A progressive web app can combine installable metadata, cached resources and local storage. Decide exactly which actions remain available without a connection.",
    "example": "A learner opens a previously saved lesson on a train. The app reads cached content and stores a completion event locally. It shows pending sync until the server acknowledges that event after reconnection.",
    "prompt": "Why give the event a stable identifier?",
    "feedback": "A retry after a lost acknowledgement should record the completion once. The identifier connects multiple attempts to one action.",
    "assessment": {
      "prompt": "A locally recorded event may still be waiting for server acknowledgement.",
      "answer": true
    },
    "lab": {
      "title": "Reconcile two offline edits",
      "body": "A learner completes a lesson offline on a phone and also completes it from a laptop. When the phone reconnects, the service receives another completion for the same account and lesson. A rule about one completion per lesson can keep the final total correct.",
      "prompt": "What if the product also tracks separate attempts?",
      "answer": "Store attempt events with their own identities and derive completion separately. One completion and several attempts can both be true."
    }
  },
  "desktop-apps-electron-lesson": {
    "question": "Why split an Electron app into processes?",
    "mechanism": "A desktop interface renders web content while privileged operations can access local resources. Keep the interface between them narrow and explicit.",
    "example": "A notes editor asks a privileged process to save the currently selected document. The receiver validates the caller and destination and exposes only the operation needed for that document.",
    "prompt": "Why avoid exposing a general filesystem interface to the page?",
    "feedback": "The editor needs a bounded save operation. General file access grants capabilities unrelated to that action.",
    "assessment": {
      "prompt": "A scoped save operation requires granting the page unrestricted access to the filesystem.",
      "answer": false
    },
    "lab": {
      "title": "Design a minimal desktop action",
      "body": "A notes window needs to export its current document. Let the privileged process own the save dialog and validate the destination. The renderer requests the named operation and receives success, cancellation or failure. This arrangement limits where platform details spread.",
      "prompt": "How should the UI respond to cancellation?",
      "answer": "Keep the document and report no export. Cancellation is an ordinary choice and does not imply the document was saved."
    }
  },
  "desktop-apps-tauri-lesson": {
    "question": "How does a Tauri command connect the UI to native work?",
    "mechanism": "A frontend can request a named operation implemented in native code. Treat the arguments as input to validate at the native boundary.",
    "example": "A timer UI requests a notification after a chosen interval. The command accepts a bounded duration and returns a clear result. Missing platform permission becomes a visible state in the UI.",
    "prompt": "What if the operating system denies notifications?",
    "feedback": "Keep the timer usable and offer an in-app completion indication. Do not claim a system notification was scheduled successfully.",
    "assessment": {
      "prompt": "Permission denial should be represented as a possible native operation outcome.",
      "answer": true
    },
    "lab": {
      "title": "Handle a rejected native request",
      "body": "A user enables reminders, but the operating system declines notification access. Track the requested preference and actual capability separately. Keep the timer available and show a clear indication of which notification methods remain active.",
      "prompt": "Why avoid silently retrying permission requests?",
      "answer": "The user has already made a choice. Explain the limitation and let them deliberately revisit it if desired."
    }
  },
  "desktop-apps-flutter-lesson": {
    "question": "Why does a Flutter desktop layout need more than a wider canvas?",
    "mechanism": "Desktop users resize windows, navigate by keyboard and expect pointer interactions. Layout decisions should respond to available constraints.",
    "example": "A notes view shows a sidebar and editor in a wide window. When space narrows, the sidebar becomes a separate view. Keep the selected note and cursor position in state that survives the layout change.",
    "prompt": "Which sequence exposes a state-loss bug?",
    "feedback": "Type an unsaved line, narrow the window and widen it again. Check the text, selection and keyboard focus.",
    "assessment": {
      "prompt": "Resizing a window should discard an unfinished document.",
      "answer": false
    },
    "lab": {
      "title": "Preserve state through a layout transition",
      "body": "At a wide size, the note tree and editor share one view. In a narrow window the editor becomes a separate pane. Store the selected note ID and draft outside the temporary layout widgets so a rebuild can reconstruct either view from the same values.",
      "prompt": "What else matters besides the text?",
      "answer": "Check the selection, cursor and keyboard focus. A draft can survive while editing still becomes frustrating."
    }
  },
  "mobile-apps-react-native-lesson": {
    "question": "Why does React Native use different UI elements from browser React?",
    "mechanism": "React describes the component tree. The target renderer determines what those components become. React Native uses platform views and text controls.",
    "example": "A web button uses DOM markup and CSS. A mobile version can reuse the save handler and validation but expresses the interaction with a native press control, accessible label and touch feedback.",
    "prompt": "Which behavior deserves device testing?",
    "feedback": "Check keyboard dismissal, touch target size, screen-reader announcements and response to slow saves.",
    "assessment": {
      "prompt": "Sharing validation logic can coexist with platform-specific controls.",
      "answer": true
    },
    "lab": {
      "title": "Compare a tap and a click",
      "body": "A desktop save control can use hover to reveal a hint. Touch users may never see it. Keep the action label visible, give the control an accessible role and represent pending work so a second tap cannot accidentally repeat a submission.",
      "prompt": "Which physical-device check matters after entering text?",
      "answer": "Open the keyboard and try to reach and activate Save. The keyboard may cover a control that looked fine in a desktop preview."
    }
  },
  "mobile-apps-flutter-lesson": {
    "question": "Where should Flutter keep an unsaved form value?",
    "mechanism": "Widgets describe UI that can be rebuilt frequently. State needed across rebuilds must live in an appropriate state object or shared model.",
    "example": "An expense form rebuilds when the keyboard opens and the window size changes. Recreating the draft inside the build method would discard entered values. Keep the draft for the lifetime of the editing session.",
    "prompt": "Will in-memory state survive the process being terminated?",
    "feedback": "No. Persist a recoverable draft when the product promises restoration after termination.",
    "assessment": {
      "prompt": "Keeping a draft in process memory guarantees recovery after the process exits.",
      "answer": false
    },
    "lab": {
      "title": "Choose what to restore",
      "body": "A user leaves an expense draft while selecting a receipt. The operating system may terminate the application before the user returns. Keep the recoverable draft under the correct account and remove it after a confirmed submission. Decide separately whether sensitive fields should be persisted.",
      "prompt": "How would you distinguish restoration from an accidental duplicate?",
      "answer": "Give the draft a durable identity and reconcile it with the submitted record before offering to send it again."
    }
  },
  "mobile-apps-ionic-lesson": {
    "question": "What changes when an Ionic web app needs the camera?",
    "mechanism": "Ionic supplies interface components while a native bridge such as Capacitor can expose device capabilities. Treat platform availability and permission as explicit states.",
    "example": "A receipt form works in a browser using file selection. On a phone it offers camera capture through a plugin. If the user cancels, keep the existing receipt and let them choose again.",
    "prompt": "How should you test the fallback?",
    "feedback": "Try a browser without native access, a denied permission and a canceled capture. Each should preserve the rest of the form.",
    "assessment": {
      "prompt": "Canceling camera capture should preserve unrelated form fields.",
      "answer": true
    },
    "lab": {
      "title": "Compare cancellation with permission denial",
      "body": "A camera operation can finish with an image, an explicit cancellation, an unavailable device or a refused permission. Keep the current receipt until a replacement has been accepted. Offer file selection when capture is unavailable and avoid treating cancellation as a failed submission.",
      "prompt": "What should happen if the user opens the camera and immediately backs out?",
      "answer": "Restore the form with its previous image and values. No replacement was selected, so there is no reason to clear the previous attachment."
    }
  }
} satisfies Record<string, CaseStudy>
