import type { CaseStudy } from './expand'

export const backendEngineeringCases = {
  "how-the-internet-works": {
    "question": "Where did the request spend its time?",
    "mechanism": "Separate the journey to the service from work inside it. A server timer starts only after the request reaches the measured component.",
    "example": "A client records 700 ms while the application records 120 ms. The other 580 ms can include connection setup, intermediary queues and transfer. Compare a second request on a reused connection before blaming the handler.",
    "prompt": "Does the difference measure network latency alone?",
    "feedback": "No. Client scheduling and uninstrumented proxies also contribute. Compare timestamps at adjacent boundaries.",
    "assessment": {
      "prompt": "The difference between client and handler timing measures only network latency.",
      "answer": false
    }
  },
  "dns": {
    "question": "Why does failover take longer than a DNS update?",
    "mechanism": "A changed record affects future answers. Previously cached addresses and open connections can keep traffic on the old destination.",
    "example": "A resolver caches a record for ten minutes. The service changes the address two minutes later. That resolver can still use the earlier answer for eight minutes. Existing connection pools may persist even longer.",
    "prompt": "When should a planned migration reduce the lifetime?",
    "feedback": "Before the move, allowing time for earlier long-lived records to expire. Verify traffic at both destinations.",
    "assessment": {
      "prompt": "A resolver may return an earlier answer within its cache lifetime.",
      "answer": true
    }
  },
  "hosting-and-browsers": {
    "question": "Why does an API request return the homepage?",
    "mechanism": "A host maps incoming paths to files or running services. A broad frontend fallback can intercept paths the API was meant to own.",
    "example": "The browser requests a list of courses and receives status 200 with a document beginning in HTML. The JSON parser fails. Check the response content type and routing rules before debugging the database.",
    "prompt": "Which route should take precedence?",
    "feedback": "Send API paths to their service before applying the fallback for client-side navigation.",
    "assessment": {
      "prompt": "A 200 status establishes that a response contains JSON.",
      "answer": false
    }
  },
  "http-messages": {
    "question": "Can a successful response have no JSON?",
    "mechanism": "The status and method define how to interpret an HTTP message. Some successful operations return no representation.",
    "example": "A delete operation responds with 204. The record is gone, but a client attempts to parse an empty body as JSON and reports failure. Handle the status first and update the list without parsing.",
    "prompt": "Should the client retry the delete because parsing failed?",
    "feedback": "No. It received confirmation. Correct the client’s response handling and verify the displayed result.",
    "assessment": {
      "prompt": "A successful deletion can have an empty response body.",
      "answer": true
    }
  },
  "https-tls": {
    "question": "Where does a certificate check happen?",
    "mechanism": "Each TLS client validates the peer it connects to. A gateway can act as a server on one connection and as a client on another.",
    "example": "The public certificate is valid, yet the gateway cannot connect to its internal upstream after a hostname change. The upstream certificate still identifies the previous internal name.",
    "prompt": "Which connection needs repair?",
    "feedback": "Correct the upstream identity or routing configuration. Changing the public certificate would leave the second handshake unchanged.",
    "assessment": {
      "prompt": "A gateway’s upstream TLS connection needs its own identity checks.",
      "answer": true
    }
  },
  "asyncio": {
    "question": "When does asyncio reduce waiting?",
    "mechanism": "Cooperative tasks make progress when another task yields during a wait. CPU-heavy synchronous work keeps the event loop occupied.",
    "example": "Two independent I/O operations take 200 and 300 ms. Sequential awaits take about 500 ms. Scheduling both concurrently can approach 300 ms plus overhead. A synchronous 200 ms calculation before either starts adds that delay to both.",
    "prompt": "Can you overlap a second request that requires the first result?",
    "feedback": "Only the independent portions. A true data dependency still determines the earliest start time."
  },
  "fastapi-app": {
    "question": "Where should FastAPI reject a bad order?",
    "mechanism": "Validate the shape of incoming data at the HTTP boundary. Apply business rules that depend on current records inside the operation handling the order.",
    "example": "A quantity must be a positive integer. The request model can reject minus two. A valid quantity of five may still exceed stock of three, so the order transaction must verify availability when it reserves inventory.",
    "prompt": "Why avoid checking stock only in the request model?",
    "feedback": "Stock can change after validation. The final reservation must enforce the rule against concurrent orders."
  },
  "dependency-management": {
    "question": "Why can a fresh Python environment fail?",
    "mechanism": "Direct requirements describe the libraries you chose. Transitive requirements describe the libraries they need. Resolving them can change even when your source stays still.",
    "example": "Two services use the same HTTP client range. One resolves a newer supporting library and behaves differently. Compare interpreter versions and resolved dependency graphs before changing application logic.",
    "prompt": "What belongs in a reproducibility check?",
    "feedback": "Create a clean environment using the recorded interpreter and dependency lock, then run the same focused test."
  },
  "git-model": {
    "question": "How can two branches share most of their history?",
    "mechanism": "A branch names a commit. Commits refer to parent history and a saved project tree, so creating another branch does not require duplicating every earlier file.",
    "example": "Both branches begin at commit A. A change on the feature branch creates B with parent A. Main still names A until another operation moves it.",
    "prompt": "What happens if main also receives a commit C based on A?",
    "feedback": "The branches share A and have diverged. Integration must account for both B and C."
  },
  "collaboration": {
    "question": "What makes a change easy to review?",
    "mechanism": "Organize a change around a behavior that someone else can reproduce. Keep unrelated mechanical changes separate so the decision is visible.",
    "example": "A pagination fix changes the cursor comparison and adds a failing-then-passing boundary test. A repository-wide formatting pass in the same change would bury those lines among unrelated edits.",
    "prompt": "What evidence helps the reviewer most?",
    "feedback": "Show the first and second page before and after the fix, including the record previously skipped or repeated."
  },
  "relational-model": {
    "question": "Why give an enrollment its own table?",
    "mechanism": "A student may join many courses and each course may have many students. The relationship itself can have facts such as enrollment date and completion state.",
    "example": "One learner joins two courses on different days. Storing one enrollment date on the learner loses a date. Putting the date on each enrollment row preserves both. A unique pair can prevent accidental duplicate active enrollments.",
    "prompt": "What if the learner can retake a course?",
    "feedback": "Model an attempt or enrollment occurrence explicitly. A permanent uniqueness rule on the pair alone would prevent a legitimate retake."
  },
  "querying": {
    "question": "Why does a join change the count?",
    "mechanism": "A join produces a row for each matching pair. Count the entity your question asks about after considering how often it appears.",
    "example": "Order A contains three items and order B contains one. Joining orders to items produces four rows. Counting rows gives four items, while counting distinct order identifiers gives two orders.",
    "prompt": "How do you include an order with no items?",
    "feedback": "Start from orders with a left join and count the nullable item identifier to give an empty order zero items."
  },
  "normalization": {
    "question": "Which fact would you have to edit twice?",
    "mechanism": "Normalization separates facts according to what determines them. A duplicated current address creates several places that can disagree after an update.",
    "example": "A customer moves. Their current profile should change once. Last year’s invoice should keep the address used when it was issued. That historical snapshot is a different fact with a different lifetime.",
    "prompt": "Should every invoice fetch the current address at display time?",
    "feedback": "No. Preserve the issued address when historical accuracy matters. Reference the current profile for future transactions.",
    "assessment": {
      "prompt": "A customer’s new address should automatically overwrite every historical billing address.",
      "answer": false
    }
  },
  "acid-transactions": {
    "question": "What must survive a failed transfer?",
    "mechanism": "A transaction groups changes that must become visible together. Constraints and concurrency rules protect the balances when transfers overlap.",
    "example": "Debit 40 from an account holding 100 and credit a second holding 20. Successful balances are 60 and 60. If the credit fails, rolling back restores 100 and 20. Either completed state totals 120.",
    "prompt": "Does a transaction alone prevent all overdrafts?",
    "feedback": "No. Enforce available funds with an appropriate conditional update or locking strategy and handle concurrent failures.",
    "assessment": {
      "prompt": "A failed credit should leave the first half of a bank transfer committed.",
      "answer": false
    }
  },
  "indexes": {
    "question": "Why can the database prefer a scan?",
    "mechanism": "An index helps locate matching rows, but retrieving many scattered rows can cost more than reading a table sequentially.",
    "example": "A status filter matches 98,000 of 100,000 orders. An index on status provides little narrowing. A query for one customer’s newest ten orders may benefit much more from an index ordered by customer and time.",
    "prompt": "What should you compare before adding it?",
    "feedback": "Inspect the plan and measured reads on representative data, then consider storage and extra write cost."
  },
  "orms-n-plus-one": {
    "question": "How can a short ORM loop issue 51 queries?",
    "mechanism": "A relationship may load on first access. Iterating over fifty parents can silently trigger one separate query per parent after the initial list query.",
    "example": "A course page loads fifty lessons, then reads each author. The query log shows one list query and fifty lookups. Batch the distinct author IDs and map the results back to lessons, reducing this example to two queries.",
    "prompt": "Why inspect returned row counts too?",
    "feedback": "A large join can reduce calls while multiplying rows. Compare transferred data and latency as well as query count.",
    "assessment": {
      "prompt": "A relationship lookup inside a loop can issue one additional query per parent.",
      "answer": true
    }
  },
  "migrations": {
    "question": "How do you rename a column while old servers run?",
    "mechanism": "During a rolling release two versions may read the same database. Introduce a compatible representation before removing the old one.",
    "example": "Add a display name field while older code still reads name. Keep writes consistent, backfill existing rows and compare values. Switch readers after the data is ready. Remove the old field only when old writers and rollback versions no longer need it.",
    "prompt": "Why can a one-time backfill miss changes?",
    "feedback": "An older process can write the old field afterward. Account for ongoing writes during the transition."
  },
  "rest": {
    "question": "How should a client locate a newly created resource?",
    "mechanism": "An API contract describes what a successful operation created and how to retrieve it. Returning the durable identity avoids ambiguous follow-up searches.",
    "example": "A client creates a course called Introduction. Two courses can share that title. The service returns a created status and the specific resource location, allowing the client to open the right record.",
    "prompt": "What should change for a long-running import?",
    "feedback": "Return an accepted job reference and expose its state until the imported resource exists.",
    "assessment": {
      "prompt": "Two created resources can have different addresses even when their titles match.",
      "answer": true
    }
  },
  "errors": {
    "question": "Which error information belongs in the response?",
    "mechanism": "A client needs a stable category to decide what to do and a clear message for the user. Internal diagnostics need a separate correlation reference.",
    "example": "An enrollment fails because the class is full. A capacity conflict lets the UI offer a waitlist. A generic server failure would encourage pointless retries and a raw database exception would expose irrelevant internals.",
    "prompt": "Why avoid branching on the translated sentence?",
    "feedback": "Copy and locale can change. A stable machine-readable code keeps behavior independent of presentation.",
    "assessment": {
      "prompt": "A translated error message is a reliable machine-readable identifier across languages.",
      "answer": false
    }
  },
  "graphql-grpc": {
    "question": "How do you choose between a graph and a service operation?",
    "mechanism": "Start from the consumer’s access pattern. A changing collection of related fields and a fixed internal operation have different contract needs.",
    "example": "A course dashboard selects authors, progress and recent lessons. A GraphQL operation can express that shape. An internal conversion service takes a file reference and returns a typed result, which fits an RPC method.",
    "prompt": "Does one graph request guarantee one database call?",
    "feedback": "No. Each field may trigger work. Trace resolver behavior and batch related reads when appropriate.",
    "assessment": {
      "prompt": "One GraphQL request guarantees a single database query.",
      "answer": false
    }
  },
  "openapi": {
    "question": "What can an OpenAPI contract catch before release?",
    "mechanism": "An API description records methods, parameters, expected bodies and responses. Comparing versions can reveal changes that older callers cannot handle.",
    "example": "A service changes an optional course slug into a required field. Existing clients omit it and begin receiving validation errors. A schema comparison can flag the new requirement before deployment.",
    "prompt": "What behavior still needs an integration test?",
    "feedback": "Check that the running service follows the schema and applies business rules such as uniqueness and permissions.",
    "assessment": {
      "prompt": "Requiring a previously optional field can break older clients.",
      "answer": true
    }
  },
  "be-sign-in-methods": {
    "question": "How do two sign-in methods reach one account?",
    "mechanism": "Separate application identity from the credentials used to prove it. Link a new method only after establishing control of the relevant identities.",
    "example": "A learner signs in with a password and later adds an external identity. Both verified methods point to the same internal user ID, preserving lesson progress across devices.",
    "prompt": "Why avoid merging solely on a matching display name?",
    "feedback": "Names are not unique or reliable proof of ownership. Require a verified account-linking process.",
    "assessment": {
      "prompt": "Matching display names justify merging two accounts.",
      "answer": false
    }
  },
  "credentials": {
    "question": "What should survive a password change?",
    "mechanism": "Keep credential verification separate from durable user data. Changing a credential should preserve ownership while following an explicit session revocation policy.",
    "example": "A user resets a forgotten password. The service records a fresh password verifier, consumes the recovery grant and ends sessions required by policy. Lessons remain tied to the same user ID.",
    "prompt": "Why avoid storing the password in diagnostic events?",
    "feedback": "Diagnostics often have wider access and longer retention. Record the outcome and account reference without the credential."
  },
  "jwt": {
    "question": "Why can an expired token still have a valid signature?",
    "mechanism": "A signature concerns message integrity under a key. Time restrictions, issuer and audience require additional validation.",
    "example": "An API receives a correctly signed token whose expiry was ten minutes ago. The token bytes are unchanged, but the allowed interval has ended. Reject it through the standard authentication flow.",
    "prompt": "Can changing the client’s clock extend server acceptance?",
    "feedback": "The server evaluates validity against its trusted clock and configured tolerance.",
    "assessment": {
      "prompt": "A token signature can remain intact after expiry.",
      "answer": true
    }
  },
  "sso": {
    "question": "Which session ends when a user signs out?",
    "mechanism": "Single sign-on can involve a session at the identity provider and separate sessions in each application. Their lifetimes may differ.",
    "example": "A learner signs out of the course app and opens the billing app. Billing may still have a valid session. Document whether the product promises local logout or coordinated sign-out across applications.",
    "prompt": "What should a shared-device test verify?",
    "feedback": "Check the course app, other connected apps and the behavior of a fresh login after logout."
  },
  "http-caching": {
    "question": "When does a 304 save work?",
    "mechanism": "A validator identifies a previously delivered representation. A conditional request lets the server confirm that the client can reuse it.",
    "example": "A client has a 2 MB syllabus and its ETag. The next request sends the validator. An unchanged response can skip the body, saving transfer while still requiring a round trip.",
    "prompt": "Does a 304 eliminate all server computation?",
    "feedback": "No. The server may still need to check authorization and determine the current validator.",
    "assessment": {
      "prompt": "A 304 response eliminates the round trip to the validating server.",
      "answer": false
    }
  },
  "application-caching": {
    "question": "Why should cache entries include a tenant?",
    "mechanism": "A key defines which callers may reuse the same value. Identical local identifiers can refer to different records in separate workspaces.",
    "example": "Both workspace A and B have a project numbered seven. A shared key based on seven alone can return the wrong project. Include the tenant and representation dimensions and check access before delivery.",
    "prompt": "What if permissions change after caching?",
    "feedback": "Reevaluate current permissions and invalidate any permission-dependent representations. A tenant prefix alone cannot express every role.",
    "assessment": {
      "prompt": "Sharing a cache key across tenants can return the wrong workspace’s data.",
      "answer": true
    }
  },
  "stripe-checkout-session": {
    "question": "Which record connects checkout to your order?",
    "mechanism": "Create an internal order identity before handing a user to a payment page. Retain a mapping between that order and the provider’s checkout session.",
    "example": "A buyer clicks twice while a page is slow. The server recognizes the same pending checkout intent and avoids creating duplicate fulfillment obligations. A successful browser return displays the order’s current verified status.",
    "prompt": "What if the buyer closes the payment tab immediately afterward?",
    "feedback": "The backend should still reconcile provider events with the internal order. Fulfillment cannot depend on a browser return."
  },
  "stripe-webhook-fulfillment": {
    "question": "Why might payment confirmation arrive twice?",
    "mechanism": "Providers may deliver an event again if acknowledgement is uncertain. Fulfillment must tolerate repeated notifications about the same business effect.",
    "example": "A verified payment event creates course access. The response is lost and delivery repeats. A unique entitlement for that purchase and a durable processing record prevent a second grant.",
    "prompt": "Why check the payment state as well as event authenticity?",
    "feedback": "An authentic notification can describe a pending or failed payment. Confirm the order, amount, currency and eligible state."
  },
  "stripe-refunds": {
    "question": "How much of a payment is still refundable?",
    "mechanism": "Keep a ledger of refunds and their states. Distinguish money already returned from amounts reserved by requests still in progress.",
    "example": "A payment of 100 has a completed refund of 30 and a pending refund of 20. Reserving both leaves 50 available for another request. Counting only the completed amount risks committing more than the original payment.",
    "prompt": "The pending refund fails definitively. What changes?",
    "feedback": "Release the reserved 20 after reconciliation. Seventy remains available if no other refund was requested."
  },
  "test-pyramid": {
    "question": "Which test should catch a rounding error?",
    "mechanism": "Choose the smallest environment containing the behavior that might fail. Add broader tests where components interact in ways a small test cannot represent.",
    "example": "A tax rounding rule can be checked with many table-driven unit examples. A database integration test checks the rounded value survives persistence. A browser test confirms the checkout displays the recorded total.",
    "prompt": "Why avoid repeating every rounding example in the browser?",
    "feedback": "The arithmetic is easier to isolate and diagnose in a fast unit test. Reserve browser time for integration risks.",
    "assessment": {
      "prompt": "A unit test can verify a rounding boundary without opening a browser.",
      "answer": true
    }
  },
  "real-dependencies": {
    "question": "What can a database fake hide?",
    "mechanism": "A fake often models the happy path but omits engine-specific constraints, transaction behavior or sorting rules.",
    "example": "Two requests insert the same enrollment. A fake list accepts both. A test against the real schema exercises the unique constraint and verifies that the service handles the second request correctly.",
    "prompt": "How would you keep the test repeatable?",
    "feedback": "Use isolated fixtures, apply the actual migrations and clean up test data between cases."
  },
  "ci-cd": {
    "question": "Which artifact reached production?",
    "mechanism": "A reliable delivery process links source revision, test results, built artifact and deployment. Rebuilding at each stage can introduce differences.",
    "example": "A pipeline creates an image, records its digest and runs integration checks against it. Promotion uses that same digest. If production fails, operators can identify the exact tested artifact and previous release.",
    "prompt": "Why is a moving tag insufficient evidence?",
    "feedback": "The tag can later reference different content. An immutable digest identifies the particular artifact."
  },
  "twelve-factor": {
    "question": "Why keep configuration outside the build?",
    "mechanism": "A single build can serve several environments when runtime configuration supplies environment-specific values.",
    "example": "A staging service connects to a test queue and production connects to a live queue. The artifact is identical. Startup validates the required queue setting and refuses to operate with an ambiguous default.",
    "prompt": "What should a missing production queue setting do?",
    "feedback": "Fail with a clear configuration error that excludes secrets. Quietly routing work to another environment risks data loss.",
    "assessment": {
      "prompt": "Changing the queue destination always requires rebuilding the application.",
      "answer": false
    }
  },
  "feature-flags": {
    "question": "How can a rollout stay consistent for one user?",
    "mechanism": "A stable assignment associates an account with a cohort so repeated visits exercise the same behavior.",
    "example": "A feature is available to ten percent of accounts. Assign a stable bucket from an account identifier and a flag key. Refreshing the page keeps a learner in the same version. Raising the threshold expands the group predictably.",
    "prompt": "Should a feature flag authorize a private operation?",
    "feedback": "No. Rollout eligibility controls exposure. Enforce permissions separately on the server."
  },
  "infrastructure-as-code": {
    "question": "Why inspect an infrastructure plan before applying it?",
    "mechanism": "A declarative change describes desired state. The provider may reach it through replacement rather than an in-place update.",
    "example": "A database setting changes by one line. The plan proposes replacing the instance. Review data preservation, downtime and rollback before treating this as a small configuration adjustment.",
    "prompt": "Which evidence matters more than the line count?",
    "feedback": "The proposed resource operations and their consequences for existing data and traffic.",
    "assessment": {
      "prompt": "A single configuration edit can cause a persistent resource to be replaced.",
      "answer": true
    }
  },
  "replication": {
    "question": "Why can a read lag behind a successful write?",
    "mechanism": "A replica applies a stream of changes from the primary. Its current position can be behind the change acknowledged to a writer.",
    "example": "A learner completes a lesson and immediately refreshes. The replica still shows it unfinished. A read tied to the acknowledged revision can wait briefly or use a current source.",
    "prompt": "Will another replica necessarily be fresher?",
    "feedback": "No. Compare replication positions or route according to an explicit consistency requirement."
  },
  "sharding": {
    "question": "Which query becomes expensive after sharding?",
    "mechanism": "A partition key determines which machine can answer a request directly. Queries lacking that key may require work across many partitions.",
    "example": "Enrollment records are partitioned by learner. Listing one learner’s courses touches one partition. Counting all learners in a course may require every partition or a separate aggregate.",
    "prompt": "What tradeoff comes with the aggregate?",
    "feedback": "Faster reads require update work, recovery logic and a stated delay before new enrollments appear."
  },
  "cap": {
    "question": "What must a service decide during a network partition?",
    "mechanism": "When replicas cannot communicate, they cannot always both accept operations and guarantee a single current view. The right response depends on the specific operation.",
    "example": "Two regions each see one remaining seat. Confirming a sale independently in both could oversell. The service might require contact with an authoritative region for enrollment while continuing to serve cached course descriptions.",
    "prompt": "Why treat descriptions differently?",
    "feedback": "A slightly stale description may be acceptable. Confirming the same exclusive seat twice violates the enrollment rule.",
    "assessment": {
      "prompt": "Disconnected regions can independently sell the same last seat and still prevent overselling.",
      "answer": false
    }
  },
  "oltp-vs-olap": {
    "question": "Why can a report slow down checkout?",
    "mechanism": "Transactional workloads often read or update a few indexed rows. Analytical work can scan large histories and compete for memory, storage bandwidth and CPU.",
    "example": "A monthly report scans millions of payments while checkout needs one order. Moving aggregated reads to an analytical store reduces interference but introduces a delay between a new payment and its appearance in reports.",
    "prompt": "What should the report display?",
    "feedback": "Show the last included data time so users can distinguish delayed ingestion from a missing payment."
  },
  "nosql-families": {
    "question": "Should a shopping cart be one document?",
    "mechanism": "Choose a storage model around operations that must be fast or atomic. A document can group data commonly read together.",
    "example": "A cart is usually loaded by customer and updated as a small group of items. A document can fit that pattern. Finding every cart containing a recalled product introduces a different lookup that may need another index.",
    "prompt": "What if thousands of people edit one document?",
    "feedback": "That document becomes a contention point. Reconsider partitioning and concurrency before choosing the model.",
    "assessment": {
      "prompt": "A new lookup pattern can require another index.",
      "answer": true
    }
  },
  "search": {
    "question": "Why can a saved title be missing from search?",
    "mechanism": "The search index is a derived representation. Saving the primary record and refreshing searchable terms can occur at different times.",
    "example": "A title changes from Draft to Final. Reading by ID shows Final immediately. Search still returns Draft until the indexing worker applies the revision. Track the revision entering and leaving the indexer.",
    "prompt": "What if an earlier update arrives last?",
    "feedback": "Compare source revisions and reject older updates so the index cannot move backward."
  },
  "modular-monolith": {
    "question": "Where is the boundary inside a modular monolith?",
    "mechanism": "Modules can share a process while maintaining separate ownership of decisions and data. Consumers call a defined operation instead of editing another module’s records directly.",
    "example": "Enrollment asks billing whether a purchase is eligible. Billing owns payment states and refund rules. A new payment status then requires a change in billing without rewriting every enrollment caller.",
    "prompt": "What reveals a weak module boundary?",
    "feedback": "Several modules duplicating the same payment-state conditions or writing billing tables directly."
  },
  "serverless-containers": {
    "question": "Which workload benefits from staying warm?",
    "mechanism": "A workload’s startup time, traffic pattern and need for persistent connections influence the execution model.",
    "example": "A once-a-day thumbnail task can tolerate startup delay. A continuously busy websocket service needs ongoing connections and predictable capacity. Compare actual runtime limits and measured startup behavior for each deployment option.",
    "prompt": "Which metric would reveal a startup penalty?",
    "feedback": "Compare the latency distribution of first requests after idle periods with requests handled by already running instances."
  },
  "background-jobs": {
    "question": "What belongs in a background job payload?",
    "mechanism": "Include enough information to locate the intended work and decide which version it concerns. Avoid accidental dependence on transient request state.",
    "example": "A report job stores the report ID, requester and requested revision. If the report changes before the worker starts, the service can use that revision or explicitly report that the snapshot is unavailable.",
    "prompt": "When is reading the latest version correct?",
    "feedback": "When the product promises the latest state at execution. State that contract instead of silently switching versions.",
    "assessment": {
      "prompt": "A report identifier always reproduces the original revision of the report.",
      "answer": false
    }
  },
  "durable-execution": {
    "question": "How can a workflow resume after a restart?",
    "mechanism": "Durable execution records progress so a resumed workflow can distinguish completed operations from pending work.",
    "example": "A trip booking confirms a hotel before a flight provider times out. On restart the workflow reads the hotel confirmation and reconciles the flight request. It does not blindly reserve a second room.",
    "prompt": "What if the flight is permanently unavailable?",
    "feedback": "Apply the defined compensation or escalation policy, such as requesting hotel cancellation and tracking the outcome."
  },
  "messaging": {
    "question": "Who should receive a message?",
    "mechanism": "A work queue distributes work among consumers. A published event can feed several independent subscriptions, each with its own progress.",
    "example": "An image resize should run once per requested size. A purchase event may need separate processing by billing analytics and onboarding. Sharing one competing queue between those two consumers could give only one of them each event.",
    "prompt": "How can onboarding retry without delaying analytics?",
    "feedback": "Give each workflow an independent subscription and make its effects safe to repeat."
  },
  "real-time": {
    "question": "What happens to updates during a disconnect?",
    "mechanism": "A live channel carries new events while connected. Recovering gaps requires sequence information, replay or a fresh snapshot.",
    "example": "A learner receives events through number 41, then reconnects at 46. Request events after 41 when retained. Otherwise fetch a current snapshot and resume from its corresponding position.",
    "prompt": "Why track the last applied event rather than the last received one?",
    "feedback": "A received event may still be waiting to update local state when the client closes. Resume from confirmed progress.",
    "assessment": {
      "prompt": "Recording the last applied event helps recovery after a disconnect.",
      "answer": true
    }
  },
  "retries": {
    "question": "How do retries multiply an outage?",
    "mechanism": "Each layer can repeat work already retried elsewhere. Count total attempts at the deepest dependency before choosing limits.",
    "example": "A client makes up to three attempts. For each one the gateway tries twice and the service tries twice. One original operation can generate twelve downstream attempts when everything fails.",
    "prompt": "How would you reduce the amplification?",
    "feedback": "Choose a retry owner, cap total elapsed time and use backoff with jitter for retryable operations. Protect side effects with stable operation identity.",
    "assessment": {
      "prompt": "Three client attempts with two gateway attempts each can cause six service calls.",
      "answer": true
    }
  },
  "degradation": {
    "question": "Which feature may disappear during an outage?",
    "mechanism": "Separate the essential user goal from optional enhancements and decide which failures can be tolerated safely.",
    "example": "A course page needs the lesson body and a valid access decision. Recommendations are optional. If the recommendation service times out, render the lesson without suggestions. If access cannot be established, keep private material unavailable.",
    "prompt": "What should monitoring record?",
    "feedback": "Track successful core reads separately from degraded responses so the optional outage remains visible."
  },
  "load-control": {
    "question": "Why bound the waiting room?",
    "mechanism": "A queue absorbs short bursts. When arrival rate stays above capacity, waiting grows until requests exceed deadlines and occupy resources uselessly.",
    "example": "A service accepts 120 jobs per second and completes 100. After thirty seconds the backlog grows by 600. At 100 completions per second those jobs alone represent six seconds of work.",
    "prompt": "Why might rejecting new work be better?",
    "feedback": "An early overload signal can prevent requests from waiting beyond their useful lifetime and preserve resources for accepted work."
  },
  "structured-logs": {
    "question": "How do you connect one request across log lines?",
    "mechanism": "Structured events use stable fields for the operation, outcome and correlation identifier. This lets you group records without parsing changing prose.",
    "example": "A report request creates a job and returns immediately. The worker logs a failure minutes later. A shared job identifier connects those events even though different processes handled them.",
    "prompt": "Which fields should stay out of the log?",
    "feedback": "Exclude credentials and private report contents. Use scoped identifiers and outcome codes where possible.",
    "assessment": {
      "prompt": "Correlated events must come from the same process.",
      "answer": false
    }
  },
  "tracing": {
    "question": "Why do span durations add up to more than the request?",
    "mechanism": "A trace represents timed operations and their relationships. Parallel children occupy overlapping wall-clock time.",
    "example": "A parent request lasts 500 ms. Two child reads begin together and take 300 and 400 ms. Their durations sum to 700 ms, but the longer branch determines 400 ms of elapsed waiting.",
    "prompt": "Which optimization could shorten the critical path?",
    "feedback": "Reducing the 400 ms branch to 300 can save about 100 ms. Shortening only the already faster branch may change nothing."
  },
  "monitoring": {
    "question": "What makes an alert actionable?",
    "mechanism": "Connect a signal to a user consequence and a decision someone can make. A high resource value alone may be normal for a busy service.",
    "example": "A worker reaches high CPU while clearing jobs within seconds. Later CPU falls but the oldest job reaches fifteen minutes because a dependency stalls. Queue age better reflects the waiting customer in this case.",
    "prompt": "Why track completion rate too?",
    "feedback": "It helps distinguish a growing arrival surge from stalled processing and guides the next investigation."
  },
  "profiling": {
    "question": "Which optimization could actually matter?",
    "mechanism": "Measure the fraction of elapsed time spent in each component. Even removing a small component entirely can save only its share of the original duration.",
    "example": "A response takes one second. Serialization takes 50 ms, database waiting 800 and other work 150. Doubling serialization speed saves just 25 ms. Cutting database waiting by a quarter saves 200.",
    "prompt": "What should you measure after the change?",
    "feedback": "Repeat the same workload and compare end-to-end latency and the component breakdown. Confirm the bottleneck actually moved.",
    "assessment": {
      "prompt": "Removing a component that costs 50 milliseconds directly saves 500 milliseconds on a single call.",
      "answer": false
    }
  },
  "provider-abstraction": {
    "question": "Where should a provider adapter stop translating?",
    "mechanism": "A common interface can unify shared operations without pretending all providers offer identical capabilities or limits.",
    "example": "A text summarizer needs input text, result text and usage. One provider also supplies citations. Represent citations as an optional supported feature so the caller can require them when needed.",
    "prompt": "What if a fallback lacks required citation support?",
    "feedback": "Select another compatible provider or report the limitation. Returning uncited output would silently violate the request."
  },
  "tokens-and-cost": {
    "question": "How much does a longer prompt cost across a day?",
    "mechanism": "Separate input and output token counts and apply each rate to its own unit. Treat the numbers as hypothetical until actual usage is measured.",
    "example": "At 1,000 requests, adding 500 input tokens each adds 500,000 input tokens. At a fictional two dollars per million input tokens, that is one extra dollar per day before any output changes.",
    "prompt": "What if ten percent of requests repeat once?",
    "feedback": "The extra input becomes 550,000 tokens, costing 1.10 dollars at the same rate. Include retries in measured usage."
  },
  "mcp-servers": {
    "question": "What belongs inside an MCP server’s tool contract?",
    "mechanism": "Describe a bounded operation, its input shape, authorization requirements and possible outcomes. Keep the resource decision close to the service that owns the data.",
    "example": "A notes tool accepts a lesson reference and returns the current learner’s matching notes. The authenticated session supplies the account identity. An empty list means the lookup completed and found no matches.",
    "prompt": "Why distinguish an empty result from an unavailable service?",
    "feedback": "The first supports a factual answer about the notes. The second leaves the answer unknown and may justify a later retry.",
    "assessment": {
      "prompt": "An empty result and a failed lookup justify different conclusions.",
      "answer": true
    }
  }
} satisfies Record<string, CaseStudy>
