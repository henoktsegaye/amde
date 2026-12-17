import type { CaseStudy } from './expand'

export const webSecurityCases = {
  "owasp-top-10": {
    "question": "What does a category tell a reviewer?",
    "mechanism": "A risk category groups failures that share a cause. A team still needs a concrete rule for its product before it can judge whether the design protects anyone.",
    "example": "A school records grades. Students may read their own results, teachers may edit assigned classes and a registrar can publish final marks. Broken access control becomes three decisions about a person, a record and an action.",
    "prompt": "A teacher moves classes. What should change?",
    "feedback": "Remove edit rights for the former class and grant the new assignment. Verify both outcomes with fictional records so a broad denial cannot pass as a correct fix."
  },
  "hashing-and-encryption": {
    "question": "Will anyone need the original value again?",
    "mechanism": "Start with what the application must do tomorrow. Checking whether a secret matches and retrieving a saved address require different operations.",
    "example": "A delivery service must recover an address for dispatch. It encrypts the address and restricts decryption to dispatch. Login needs only a password comparison, so the service stores a salted password verifier using a maintained password hashing library.",
    "prompt": "Should a support agent be able to read the password?",
    "feedback": "No. Offer a controlled reset. A system that can display the original password has retained a recovery path it does not need."
  },
  "cors-csp": {
    "question": "Who makes each browser decision?",
    "mechanism": "A page can restrict where its scripts connect. The destination separately declares which origins may read its response through browser JavaScript.",
    "example": "A dashboard allows connections to its reporting API through its content security policy. The API omits the dashboard origin from its cross-origin response policy. The browser can still withhold the result from the page.",
    "prompt": "Does granting the origin permission authorize a report?",
    "feedback": "No. The API must check the current user’s right to that report independently of browser policy."
  },
  "server-hardening": {
    "assessment": {
      "prompt": "A thumbnail worker needs permission to delete all original photos to save resized copies.",
      "answer": false
    },
    "question": "What should survive a credential rotation?",
    "mechanism": "Separate the identity of a workload from the secret it uses today. Rotation replaces proof of identity while preserving only the permissions the workload needs.",
    "example": "A thumbnail worker reads incoming photos and writes previews. Give its replacement identity those two scoped operations. Confirm the queue drains before retiring the old credential and verify retirement in the identity system.",
    "prompt": "Should the worker also delete originals?",
    "feedback": "Only a separate retention process needs that capability here. Giving it to the worker expands the damage a processing error could cause."
  },
  "ws-assets": {
    "question": "Can a correct report still fail its users?",
    "mechanism": "The same record can have several protection goals. Ask what happens when the audience changes, the contents change or the record disappears at a critical moment.",
    "example": "A payroll export reaches only the finance team and every total matches. It arrives after the bank cutoff. The immediate failure concerns availability at the required time. Encrypting a second copy would leave the missed deadline unexplained.",
    "prompt": "What if the file arrives on time with duplicate payments?",
    "feedback": "Investigate integrity. Reconcile unique payment references and totals against the approved batch."
  },
  "ws-stride": {
    "question": "Where should a team draw a boundary?",
    "mechanism": "Draw a line wherever the basis for trusting a statement changes. Label each crossing with the claim and the evidence the receiver can check.",
    "example": "An app asks a worker to export a class list. The browser supplies a class selection. The service establishes membership and records a scoped job. The worker checks current export rights before releasing the file.",
    "prompt": "Why check again after the wait?",
    "feedback": "The teacher could have moved classes. Authority at submission and authority at delivery can differ."
  },
  "ws-triage": {
    "question": "Which finding deserves attention first?",
    "mechanism": "A severity score describes technical characteristics. Prioritization also depends on exposure, affected data, existing controls and the consequence of delaying a fix.",
    "example": "An advisory concerns a parser absent from the shipped build. A separate review finds that an active payroll workflow lacks a required approval. First document the build evidence. The approval gap has an immediate business consequence even without a public identifier.",
    "prompt": "What would reopen the parser decision?",
    "feedback": "A release inventory showing the affected component in a reachable production path changes the exposure assessment."
  },
  "ws-transport": {
    "question": "Which part of a journey is encrypted?",
    "mechanism": "Follow one request across every connection. A proxy that terminates TLS reads the request and establishes a separate connection for the next hop.",
    "example": "A browser authenticates the public gateway. The gateway forwards payroll data to a service across a shared network. The browser’s successful handshake says nothing about that internal connection. Document its encryption and service identity checks separately.",
    "prompt": "What should the architecture diagram show?",
    "feedback": "Both endpoints of each protected connection and where plaintext is processed. This identifies which operators and services can see the data."
  },
  "ws-http": {
    "question": "When is a response safe to reuse?",
    "mechanism": "A cache stores a representation under a key. The reuse rule must account for every input that changes what the recipient is allowed to see.",
    "example": "Two signed-in learners open the same account URL. Each should receive a different name and history. Mark sensitive responses no-store and verify intermediaries honor the policy. Public course descriptions can use a separate cache policy.",
    "prompt": "Would a five-second lifetime solve incorrect sharing?",
    "feedback": "No. A second viewer could arrive within those five seconds. Lifetime limits age, while eligibility controls sharing."
  },
  "ws-origin": {
    "question": "Can sibling applications share everything?",
    "mechanism": "An origin includes scheme, hostname and port. Some cookie rules use a broader site boundary, so two apps can be same-site and still have separate script storage.",
    "example": "The learning portal and billing portal use separate HTTPS subdomains. Their local storage is isolated by origin. A broadly scoped parent-domain cookie could nevertheless travel to both services.",
    "prompt": "How would you narrow a billing cookie?",
    "feedback": "Prefer a host-only secure cookie when only billing needs it. Scope server permissions separately because cookie delivery alone proves no business entitlement."
  },
  "ws-primitives": {
    "question": "Who could have produced this receipt?",
    "mechanism": "A plain digest lets you compare bytes against a trusted reference. Authenticating a sender also requires a trusted key and a rule about who controls it.",
    "example": "A vendor signs a release manifest. Customers verify it with an independently trusted public key and compare the downloaded file with the signed digest. Changing the file breaks the comparison even if its name stays identical.",
    "prompt": "Why establish the key separately?",
    "feedback": "A key supplied only by the same untrusted package gives no independent reason to associate the signature with the vendor."
  },
  "ws-envelope": {
    "question": "Why keep two kinds of encryption key?",
    "mechanism": "Envelope encryption separates the key protecting a document from the key protecting that document key. This gives operators a smaller object to update during routine key rotation.",
    "example": "An archive encrypts each file with a fresh data key through a managed library. A key service wraps that key. During scheduled rotation it can rewrap the data key while the large encrypted document stays put.",
    "prompt": "What if the data key itself was exposed?",
    "feedback": "Rewrapping the same exposed key is insufficient. Follow incident procedures and protect affected data under a fresh key while assessing prior exposure."
  },
  "ws-kdf": {
    "question": "Why can identical passwords yield different records?",
    "mechanism": "A salt is a unique public input to a password hashing operation. The verifier stores it with the parameters so the library can repeat the calculation during login.",
    "example": "Two test users choose the same password. The library creates independent salts, so their stored records differ. Each verification uses the parameters saved for that account. This also lets older records coexist during a cost upgrade.",
    "prompt": "When can an older record be upgraded normally?",
    "feedback": "After a successful verification the library can hash the supplied password with current parameters and a fresh salt."
  },
  "ws-login": {
    "question": "What should a failed login tell the visitor?",
    "mechanism": "A helpful public response can offer recovery without disclosing which part of an identity check failed. Internal diagnostics require a different audience and stricter access.",
    "example": "A sign-in form gives a common failure message and a recovery link. The service records a coarse outcome and a correlation ID for support. It excludes passwords and login secrets from diagnostics.",
    "prompt": "Should the help desk receive raw request bodies?",
    "feedback": "No. An event reference and a restricted audit record support diagnosis without creating another store of credentials."
  },
  "ws-factors": {
    "question": "Why ask again before changing a payout account?",
    "mechanism": "An older session establishes that someone authenticated earlier. A high-impact action can require recent, stronger proof tied to that particular decision.",
    "example": "A finance user reads invoices throughout the day. Before changing bank details, the service requests fresh authentication, displays the destination and records the approved change. Changing the destination invalidates that approval.",
    "prompt": "Does a second password field add another factor?",
    "feedback": "Repeating the same knowledge check adds no independent factor. Choose an appropriate additional authenticator or a phishing-resistant method."
  },
  "ws-reset": {
    "question": "When should a recovery link stop working?",
    "mechanism": "A recovery link grants temporary authority for a narrow purpose. Its lifetime ends on expiry or successful use, whichever comes first.",
    "example": "Two tabs open the same recovery email. The first completes the reset. The server records consumption together with the password change so the second tab cannot commit another change. Notify the account owner through an established channel.",
    "prompt": "Why keep the confirmation free of the secret?",
    "feedback": "A confirmation may be archived or forwarded. It needs the time and recovery instructions, never the reusable credential."
  },
  "ws-sessions": {
    "question": "What changes at sign-in?",
    "mechanism": "A session identifier refers to server-side state. Authentication changes the authority attached to the browser, so issue a fresh identifier at that boundary.",
    "example": "A visitor collects items anonymously. At sign-in the server transfers permitted cart contents into a new authenticated session and invalidates the old reference. Transfer the shopping data explicitly so anonymous state cannot grant privileges.",
    "prompt": "What should logout invalidate?",
    "feedback": "End the server session and clear the browser reference. Clearing the local display alone leaves the server state active."
  },
  "ws-jwt": {
    "question": "Can a valid signature belong to the wrong service?",
    "mechanism": "A signature authenticates a message under a trusted key. The recipient must also determine which issuer, audience, lifetime and token purpose it accepts.",
    "example": "A reporting service receives a token intended for the calendar. Even if the identity provider signed it correctly, the audience describes another recipient. Reject it and obtain a token scoped to reporting.",
    "prompt": "Should an access token grant every reporting action?",
    "feedback": "No. Apply scopes and current resource permissions. A valid recipient is only one part of authorization."
  },
  "ws-oidc": {
    "question": "Which system knows who signed in?",
    "mechanism": "An identity provider authenticates the person. A client uses the resulting identity assertion for sign-in, while a resource server consumes an access token for delegated operations.",
    "example": "A calendar app greets Hana using a validated identity assertion. To read meetings it obtains a separate access token for the calendar API. The calendar still checks which meetings Hana may view.",
    "prompt": "What if the user declines calendar access?",
    "feedback": "The app may still have a signed-in user. Show that calendar access was declined and leave calendar functions unavailable."
  },
  "ws-models": {
    "question": "Can two editors have different permissions?",
    "mechanism": "Roles describe broad capabilities. Relationships and attributes narrow those capabilities to the right project, resource state and time.",
    "example": "Two staff members both have editor roles. Only one belongs to the project, and the document has already been published. A rule requiring project membership and draft status denies both edits for different reasons.",
    "prompt": "What single change would let the project editor proceed?",
    "feedback": "Create an authorized draft revision. Membership remains required, so the other editor still cannot change it."
  },
  "ws-idor": {
    "question": "Who owns the selected invoice?",
    "mechanism": "An identifier selects a record. The server must determine whether that record is inside the current actor’s allowed set before releasing it.",
    "example": "A learner belongs to workspace A and requests a receipt. The service resolves membership from the authenticated session and looks up the receipt within A. A receipt belonging to B produces no authorized record even if both workspaces use the same billing provider.",
    "prompt": "Where else should the rule apply?",
    "feedback": "PDF downloads, exports and background delivery need the same ownership check. Protecting only the summary page leaves inconsistent decisions."
  },
  "ws-fields": {
    "question": "Which parts of a profile may change?",
    "mechanism": "Reading a record and updating its fields are separate decisions. Define the accepted input for each action and choose the response fields independently.",
    "example": "A profile form edits display name and locale. The service maps only those fields onto the saved record. Subscription level comes from the billing workflow and internal risk notes stay outside the response.",
    "prompt": "Can an administrator reuse the same input contract to grant roles?",
    "feedback": "Use a separate authorized action with its own audit record. A broad profile contract would blur the boundary between editing preferences and granting access."
  },
  "ws-sql": {
    "question": "Where does the query structure come from?",
    "mechanism": "A parameterized query supplies the database with a fixed statement and separate values. The application chooses the operation while the customer supplies data for a named position.",
    "example": "A bookstore filters by author. The query uses a bound author value, so a surname containing an apostrophe remains ordinary text. Sorting is different because a column name is part of the statement. Map supported sort choices to fixed expressions.",
    "prompt": "Why keep workspace filtering too?",
    "feedback": "Binding preserves query structure. The workspace predicate determines which rows belong to this customer. One control cannot replace the other."
  },
  "ws-channels": {
    "question": "Does saving a value make it trusted?",
    "mechanism": "A stored value keeps its original meaning as data when another feature reads it later. Every interpreter boundary needs its own safe construction method.",
    "example": "A team saves report labels in a preferences table. A weekly worker reads those labels to filter records. The worker binds each label as a value just as the interactive report does. Both code paths share a typed query helper.",
    "prompt": "Would hiding database errors enforce this rule?",
    "feedback": "No. Error handling controls what users see. Parameter binding controls how the database receives values."
  },
  "ws-interpreters": {
    "question": "How does text change meaning between tools?",
    "mechanism": "A string can represent a filename, a log value or a template variable. Each receiver has a grammar, so protection depends on how that receiver consumes data.",
    "example": "An export service uses a file library to write a server-generated filename. It stores the human title as a structured log field and renders it through a text binding. The title never needs to become a command or template program.",
    "prompt": "What should a code review follow?",
    "feedback": "Trace the title to each destination and identify the data interface used there. A check at the original form cannot establish every later interpretation."
  },
  "ws-xss": {
    "question": "Why can two views of one comment differ in safety?",
    "mechanism": "A browser distinguishes text nodes from markup. The operation that inserts a comment determines whether the browser displays characters or interprets document structure.",
    "example": "A discussion page displays a comment through a React text child. A moderation preview receives the same comment. Reusing the text component preserves the same behavior even for comments written long ago.",
    "prompt": "Does reviewing the original submission guarantee safe display?",
    "feedback": "No. Stored content can outlive the original renderer. Check each view that turns it into a document."
  },
  "ws-contexts": {
    "question": "When does a link require more than escaping?",
    "mechanism": "A link combines visible text with a destination the browser can navigate to. Text escaping does not decide whether the destination belongs to an allowed scheme or host.",
    "example": "A help center renders user-written Markdown. Its renderer treats captions as text, parses destinations against a known base and permits only approved navigation targets. Rich HTML goes through a maintained sanitizer with a narrow policy.",
    "prompt": "How should an unsupported destination appear?",
    "feedback": "Render a plain caption or a clear validation message. Keeping text readable need not grant navigation."
  },
  "ws-csp": {
    "question": "What does a script nonce authorize?",
    "mechanism": "A nonce is a fresh unpredictable value associated with one response. A matching policy can allow specific script elements generated by the application.",
    "example": "A server creates a value for the response and attaches it to the approved bootstrap script and policy header. The application continues to use text bindings for customer data. The policy provides another layer if a rendering mistake occurs.",
    "prompt": "Should a template attach the nonce to every script it finds?",
    "feedback": "No. Only deliberately trusted script elements should receive it. Blanket assignment removes the distinction the policy was intended to express."
  },
  "ws-cookie-session": {
    "question": "How do you establish intent for an email change?",
    "mechanism": "A session cookie can identify the browser automatically. A state-changing action also needs evidence that the request came through an intended interaction.",
    "example": "An account page submits a change with the framework’s anti-forgery protection. The server checks the session, validates the request proof and asks for recent authentication for sensitive changes. A read-only page load cannot update the address.",
    "prompt": "Why notify the former address?",
    "feedback": "It gives the existing owner an independent signal and a route to support if the change was unexpected."
  },
  "ws-render-content": {
    "question": "What should a receipt display literally?",
    "mechanism": "A receipt note is plain customer text. Choose a rendering operation that preserves those characters even when the note happens to resemble formatting instructions.",
    "example": "A customer writes a comparison using angle brackets. The preview creates a text node and the downloadable receipt uses its own escaped text API. Both outputs show the same comparison. Neither needs raw document markup.",
    "prompt": "How would you verify the preview?",
    "feedback": "Use a harmless punctuation fixture and assert the displayed text matches it exactly and the component structure stays unchanged."
  },
  "ws-csrf": {
    "question": "Why protect sign-in before a session exists?",
    "mechanism": "A login decides whose account will receive future activity. The application must correlate completion with the browser that began the intended flow.",
    "example": "A shared tablet starts a login and then the user cancels. The app clears the pending transaction. A later completion with no matching active transaction leads to a fresh start instead of silently selecting an account.",
    "prompt": "What helps the user notice a wrong account?",
    "feedback": "Display the active identity before sensitive work and provide a clear sign-out action alongside protocol-level checks."
  },
  "ws-cors": {
    "question": "Why might an approved browser still receive a denial?",
    "mechanism": "A preflight describes a proposed cross-origin request. The browser checks whether it may proceed. The actual operation still has its own authentication and authorization decision.",
    "example": "A trusted portal receives permission to send a JSON update. Its user has read-only membership. The API denies the write even though the browser was allowed to send it.",
    "prompt": "Should the developer broaden the origin list?",
    "feedback": "No. Inspect the membership decision. Broader browser permission would leave the missing write authority unchanged."
  },
  "ws-frames": {
    "question": "Which window is allowed to finish checkout?",
    "mechanism": "Embedded flows cross a window boundary. Check the sending origin, expected window and message shape before interpreting a status update.",
    "example": "A payment dialog sends a completion notice. The parent matches it to the active checkout and asks its own server for the verified order state. Only the verified state unlocks delivery.",
    "prompt": "Why ignore an old dialog from the correct origin?",
    "feedback": "Its message may belong to a previous order. Origin alone does not correlate the current transaction."
  },
  "ws-ssrf": {
    "question": "Who chooses the destination of a server request?",
    "mechanism": "A server may reach services a browser cannot. A preview feature therefore needs a narrow destination policy independent of the user’s browsing permissions.",
    "example": "A document importer accepts a provider name and document ID. The service chooses an approved provider endpoint, restricts outbound traffic and refuses unexpected redirects. This keeps destination selection under application control.",
    "prompt": "What if the provider changes its download host?",
    "feedback": "Review and authorize the new destination deliberately. Keep the old policy in effect until the change is understood."
  },
  "ws-uploads": {
    "question": "How much space will an upload consume?",
    "mechanism": "Transfer size, expanded size and processing time describe different resource costs. A compressed file can fit the upload budget while exceeding the processing budget.",
    "example": "An archive arrives at 4 MB. Its extracted files total 80 MB against a 50 MB job allowance. The worker counts bytes as it processes, stops at the limit and discards partial output in isolated temporary storage.",
    "prompt": "Why generate storage names on the server?",
    "feedback": "A display name supplied by the user should have no authority to choose a filesystem destination."
  },
  "ws-parsers": {
    "question": "What should a file parser be allowed to do?",
    "mechanism": "Parsing should create a limited data structure. Optional external resource access and arbitrary object construction grant capabilities a simple import rarely needs.",
    "example": "An invoice importer accepts numbers, dates and line items. A restricted parser reads the document with external resolution disabled. A schema then checks types and totals before any invoice is recorded.",
    "prompt": "Can schema validation alone constrain earlier parser activity?",
    "feedback": "No. Parsing happens before the schema sees the result. Configure the parser itself and isolate processing."
  },
  "ws-framing": {
    "question": "Do two services agree on the request boundary?",
    "mechanism": "A gateway and application must agree where each request ends. Ambiguous framing should be rejected at the boundary so downstream services receive one consistent interpretation.",
    "example": "A gateway accepts a request, normalizes forwarding metadata and emits a single well-defined internal message. The application trusts identity metadata only from that authenticated gateway. Request IDs let operators reconcile the two records.",
    "prompt": "Should a client decide its internal identity header?",
    "feedback": "No. The trusted gateway derives that identity from authenticated context and replaces untrusted metadata."
  },
  "ws-cache": {
    "question": "Which inputs change the cached page?",
    "mechanism": "A cache key is a promise that all requests sharing it can safely receive the same representation. Compare that promise with every input the renderer uses.",
    "example": "A public course page varies by language. If the cache key contains only the path, the first language can be reused for another learner. Include the relevant language dimension or use distinct locale paths. Keep private progress outside the shared response.",
    "prompt": "Does clearing the cache repair the design?",
    "feedback": "Only temporarily. The next response recreates the same mismatch until reuse rules match the representation."
  },
  "ws-capacity": {
    "question": "How much work can one request reserve?",
    "mechanism": "A request budget should include memory, processing time, downstream calls and queue capacity. Counting requests alone assumes equal cost.",
    "example": "One report scans ten rows while another scans a million. The service caps page size, limits concurrent exports and assigns long jobs a separate queue. Interactive reads keep capacity even when exports are busy.",
    "prompt": "Why propagate cancellation?",
    "feedback": "Work continuing after the caller leaves still occupies connections and CPU. Cancellation should reach expensive downstream operations where supported."
  },
  "ws-price": {
    "question": "Which amount belongs on the invoice?",
    "mechanism": "A browser can show a quote. The server decides the payable amount from current product rules and the customer’s eligibility.",
    "example": "A cart shows two items at 100 each and an expired 20 discount. The server computes 200, presents the changed quote for confirmation and records the accepted amount with the order. Fulfillment waits for matching verified payment.",
    "prompt": "What if the received payment is 180?",
    "feedback": "Keep the order pending reconciliation. A payment event alone does not establish that the agreed amount and currency were received."
  },
  "ws-race": {
    "question": "Can two correct checks produce a wrong total?",
    "mechanism": "Two transactions can observe the same earlier state. A rule about the final balance must hold when the write commits.",
    "example": "A voucher has one remaining use. Two checkouts read one. A conditional update that decrements only when a use remains lets one transaction succeed. The other sees that no row qualified and must decline the discount.",
    "prompt": "What else belongs in the transaction?",
    "feedback": "Record the successful redemption with the decrement so a partial failure cannot consume a use without a corresponding order."
  },
  "ws-retry": {
    "question": "When does a retry represent the same purchase?",
    "mechanism": "A retry should carry the identity of the original intent. Scope that identity to the actor and operation and compare the submitted details before reusing a result.",
    "example": "A checkout commits but its response is lost. The same customer retries the same order with the same key. The service returns the recorded outcome and leaves one entitlement. A changed quantity under that key is a conflict.",
    "prompt": "Why avoid using only the customer ID?",
    "feedback": "One customer can make several legitimate purchases. The identity must distinguish separate intentions."
  },
  "ws-inventory": {
    "question": "Which owner should receive a webhook failure?",
    "mechanism": "An API inventory should describe direction, purpose, identity, data and the team responsible for each integration. Incoming callbacks deserve the same attention as public routes.",
    "example": "The billing provider announces a payment. The receiving team verifies authenticity using the provider’s supported method, records the event once and reconciles it with the order. The inventory names the team responsible for delayed delivery.",
    "prompt": "What changes when the integration is retired?",
    "feedback": "Remove obsolete routes and permissions, revoke unused credentials and confirm pending events have been reconciled."
  },
  "ws-graphql": {
    "question": "Why can a small query require substantial work?",
    "mechanism": "A graph field may load many related records. Cost depends on how results multiply and authorization must follow each relationship.",
    "example": "A page returns ten teams with twenty projects each. That can expose 200 project records before loading members. Enforce pagination and query budgets while filtering each collection according to current membership.",
    "prompt": "Does batching solve visibility?",
    "feedback": "Batching reduces repeated calls. Each returned record still needs to belong to the requesting actor’s permitted set."
  },
  "ws-stream": {
    "question": "What happens when permission changes midstream?",
    "mechanism": "A connection can remain open longer than the role that originally authorized it. Decide how active subscriptions learn about revocation.",
    "example": "A collaborator watches live document changes. Removing their membership triggers a subscription update that stops delivery. Reconnection evaluates current access again before replaying missed events.",
    "prompt": "Why protect historical replay too?",
    "feedback": "Old events can contain the same sensitive data as live updates. Replaying them needs an independent current authorization decision."
  },
  "ws-client": {
    "question": "Which data crosses into the browser?",
    "mechanism": "Server rendering can keep internal computation private, but any value serialized into page data reaches the client. Choose a small response model at the boundary.",
    "example": "A server loads a customer row containing an internal support note. The component needs only a display name and avatar. Mapping those fields explicitly keeps the support note out of browser data even when the entire row was needed elsewhere.",
    "prompt": "Is hiding the note with CSS enough?",
    "feedback": "No. The browser has already received it. Exclude private fields before serialization."
  },
  "ws-prototype": {
    "question": "How should a settings merge handle unknown keys?",
    "mechanism": "An application should choose which settings exist and what types they accept. Generic recursive merging makes the structure of incoming data part of application behavior.",
    "example": "A theme editor accepts color and spacing. The parser constructs a new object from two validated values and rejects unexpected structure. The renderer uses explicit references to its controls instead of relying on globally named page elements.",
    "prompt": "What happens when a new option is added?",
    "feedback": "Extend the schema and its defaults deliberately, then test that unrelated properties cannot change existing settings."
  },
  "ws-extension": {
    "question": "How much access does an extension feature need?",
    "mechanism": "Each permission expands which pages or data a component may touch. Tie permissions to a clear user action and a limited lifetime where possible.",
    "example": "A study helper saves selected text after a click. It requests access for the active document, sends only the chosen passage and confirms the target notebook. The background component checks message origin and allowed actions.",
    "prompt": "Does the feature require permanent access to all browsing history?",
    "feedback": "No. The current selection and chosen destination are sufficient for this workflow."
  },
  "ws-rls": {
    "question": "What should happen when a database connection is reused?",
    "mechanism": "A connection pool lends the same connection to different requests. Tenant context must be established within the intended transaction and cleared when it ends.",
    "example": "Workspace A completes a report. Workspace B receives the same connection next. Use transaction-scoped context with an appropriately restricted database role. Missing context should leave private rows unavailable.",
    "prompt": "Which regression case matters after an error?",
    "feedback": "Roll back A’s request and then run B’s request on the reused connection. Verify that no prior tenant state influences B."
  },
  "ws-privacy": {
    "question": "Can a support agent solve the problem with less data?",
    "mechanism": "Classify information by what someone could learn or do with it. Then choose the smallest representation that supports a particular task.",
    "example": "A customer asks which payment method was used. Support sees the card brand and last four digits, while the payment service holds a restricted token. The support view cannot initiate a charge simply by displaying that summary.",
    "prompt": "Why classify the token separately?",
    "feedback": "A token may still grant a capability within its intended service. Masked display and payment authority carry different risks."
  },
  "ws-backup": {
    "question": "Can a restore bring back deleted information?",
    "mechanism": "A backup captures an earlier state. Recovery must account for changes that occurred after that snapshot, including deletion and access revocation.",
    "example": "A Monday backup includes a record removed Tuesday. During a Wednesday recovery the team restores into an isolated environment, reapplies the deletion ledger and verifies access rules before reopening service.",
    "prompt": "What evidence should the team retain?",
    "feedback": "Keep the recovery time, applied deletion checkpoints and verification outcome. Avoid copying the deleted content into the audit evidence."
  },
  "ws-workload": {
    "question": "Which service should hold the permission?",
    "mechanism": "Workloads should receive identities matching the actions they perform. Network location alone cannot distinguish two programs running near each other.",
    "example": "A reporting container reads summarized sales. A billing worker issues refunds. Separate workload identities let the report run without refund authority even if both services use the same cluster.",
    "prompt": "How do you check a reduction in permissions?",
    "feedback": "Verify the report still completes and the identity policy denies unrelated billing actions in an isolated test."
  },
  "ws-supply": {
    "question": "What does a dependency inventory establish?",
    "mechanism": "An inventory records the components included in a build. Provenance adds information about where that build came from and how it was produced.",
    "example": "A release lists a library version and artifact digest. The release process checks the artifact against trusted build evidence. When an advisory arrives, the team can locate affected releases and examine actual use.",
    "prompt": "Does a signed build guarantee defect-free code?",
    "feedback": "No. It can support origin and integrity claims. Code review, dependency assessment and testing address different questions."
  },
  "ws-pipeline": {
    "question": "Why separate build and release permissions?",
    "mechanism": "Building proposed code may execute tasks defined by that code. Releasing changes requires a separately controlled decision about an approved artifact.",
    "example": "A review job compiles and tests with read-only access to required inputs. A protected release job receives the selected artifact and short-lived deployment authority after approval. The review job never needs production credentials.",
    "prompt": "What should an approval identify?",
    "feedback": "The exact artifact and deployment target. Rebuilding unrelated code after approval changes what the reviewer authorized."
  },
  "ws-scope": {
    "question": "What belongs in an assessment agreement?",
    "mechanism": "Write down the environment, allowed activities, dates, contacts and conditions for stopping. Explicit boundaries protect participants and make the resulting evidence interpretable.",
    "example": "A team authorizes a design review and controlled checks using synthetic student accounts in a training environment. During preparation someone notices a production integration. The lead pauses that portion and confirms scope with the owner.",
    "prompt": "Does access to a system establish permission to assess it?",
    "feedback": "No. Access and assessment authority are distinct. Keep work within the agreed environment and methods."
  },
  "ws-evidence": {
    "question": "What makes evidence useful to an engineer?",
    "mechanism": "Evidence connects an expected rule with an observed result under known conditions. Remove sensitive information that contributes nothing to the diagnosis.",
    "example": "A reviewer documents a fictional member role, expected denial, actual decision, build version and a sanitized correlation reference. The engineer can locate the decision without receiving real customer records.",
    "prompt": "What does an automated warning establish?",
    "feedback": "It identifies something to evaluate. Confirm the relevant business rule and evidence before treating the warning as a demonstrated impact."
  },
  "ws-report": {
    "question": "When can a finding be closed?",
    "mechanism": "Closing a finding requires evidence that the underlying rule now holds and intended users can still complete their work.",
    "example": "A report export should be limited to assigned staff. The fix centralizes the policy. A retest confirms the assigned person receives the export, an unrelated person does not and the background delivery follows the same rule.",
    "prompt": "Why keep the positive case?",
    "feedback": "A disabled feature could satisfy every denial check while breaking the product. Positive evidence distinguishes a repair from a shutdown."
  },
  "ws-requirements": {
    "question": "How do you turn privacy into an acceptance test?",
    "mechanism": "Replace a broad promise with an actor, action, resource, condition and observable result. Include what the system must leave unchanged.",
    "example": "Only the author may edit a private note. A different learner attempting an edit receives a denial, the original text remains intact and no edit notification is sent. The author can still save a revision.",
    "prompt": "What changes for a shared note?",
    "feedback": "Define viewer and editor permissions explicitly. Sharing the ability to read need not grant the ability to modify."
  },
  "ws-automation": {
    "question": "Why combine several kinds of automated checks?",
    "mechanism": "Each technique observes a different representation. Source analysis sees code paths, dependency analysis sees components and runtime checks observe a configured application.",
    "example": "A dependency alert identifies a library version in a lockfile. The build inventory shows whether it ships. A regression test exercises the intended safe behavior with synthetic data. Each observation answers a different part of the release question.",
    "prompt": "Does a clean dependency report establish correct tenant isolation?",
    "feedback": "No. Tenant isolation depends on application and database policy. Add tests for the relevant roles and records."
  },
  "ws-matrix": {
    "question": "Which permission combinations deserve a test?",
    "mechanism": "Create a table with subjects down one side and operations across the top. Repeat important cells for owned, shared and unrelated resources.",
    "example": "A note owner can read and edit. A viewer can read but cannot edit. A stranger can do neither. Three roles times two actions give six basic decisions. Add a case in which a viewer loses access between requests.",
    "prompt": "Why include the change of role?",
    "feedback": "A decision cached under an earlier membership can survive a transition. Static cases alone may miss that lifecycle."
  },
  "ws-monitoring": {
    "question": "Which event would help during an investigation?",
    "mechanism": "An audit event should explain who attempted which action, on what resource, when and with what outcome. Store identifiers that support correlation without recording secret material.",
    "example": "A team investigates a missing export. The request event shows approval, the job event shows completion and the delivery event records a revoked recipient. A shared job ID connects them without retaining the file contents.",
    "prompt": "What does an absent delivery event prove?",
    "feedback": "Very little until logging coverage and ingestion health are checked. Missing evidence can also indicate a telemetry gap."
  },
  "ws-response": {
    "question": "How do you know recovery is working?",
    "mechanism": "Containment limits ongoing impact. Recovery restores necessary services under a verified state. Define the checks for reopening before pressure builds.",
    "example": "A service identity is suspended after unexpected activity. Responders preserve relevant records, replace the credential, review permissions and restore a limited workload. They watch both successful jobs and unauthorized decisions before expanding traffic.",
    "prompt": "Why keep a timeline?",
    "feedback": "It connects observations and actions to affected periods and helps reviewers distinguish evidence from assumptions afterward."
  },
  "ws-outage": {
    "question": "Why can a correct rule still disrupt service?",
    "mechanism": "A rule can produce the intended decision on ordinary examples yet require too much processing under load. Review correctness, resource cost and rollout scope separately.",
    "example": "In a simulated release, a filtering change passes every functional test. A small rollout shows higher CPU time per request and longer queues. Pausing rollout limits impact while the team restores the prior version and investigates.",
    "prompt": "What belongs in the next release gate?",
    "feedback": "Representative performance checks, a limited initial rollout, clear stop thresholds and a verified rollback path."
  },
  "ws-prompt": {
    "question": "Should a document direct an assistant’s actions?",
    "mechanism": "Retrieved text can inform an answer while carrying no authority to authorize a tool action. Preserve the source of instructions across the workflow.",
    "example": "An assistant summarizes a support ticket that requests a refund. It may describe the request. Issuing money requires an authorized user decision, validated order details and an independently enforced payment policy.",
    "prompt": "What if the ticket sounds urgent?",
    "feedback": "Urgency can change prioritization. It does not establish identity, permission or approval."
  },
  "ws-retrieval": {
    "question": "What happens to a saved answer after access changes?",
    "mechanism": "A generated summary may retain information from its sources. Permission changes must affect retrieval, stored summaries and any memory used later.",
    "example": "A learner loses membership in a study group. The retrieval service filters documents by current access and invalidates summaries derived from the private group. The next answer uses only remaining permitted sources.",
    "prompt": "Why keep source references with memory?",
    "feedback": "They let the service identify which derived entries depend on a removed document or revoked relationship."
  },
  "ws-mcp": {
    "question": "What exactly did the user approve?",
    "mechanism": "An approval should describe a concrete action, destination and relevant parameters. A tool service checks the caller’s authority again when the action runs.",
    "example": "A user approves sending one draft to the finance team. Before dispatch the recipient changes. The service pauses because the new destination falls outside the recorded decision. A fresh confirmation shows the changed recipient.",
    "prompt": "Would approval to draft the message cover delivery?",
    "feedback": "No. Drafting creates a private artifact. Delivery shares information externally and requires authority for that separate effect."
  }
} satisfies Record<string, CaseStudy>
