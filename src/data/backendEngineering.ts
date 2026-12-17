import { backendEngineeringOpening, backendEngineeringProject } from './introductions/backendEngineering.ts'
import { introduce } from './introductions/chapter.ts'
import { backendEngineeringCases } from './practice/backendEngineering.ts'
import { withPractice } from './practice/expand.ts'
import type { Subject } from './content'
import { stripePayments } from './backend/stripePayments'
import { languageTooling } from './backend/languageTooling'

// Backend Engineering — curriculum map anchored to a production Python backend.
//
// Skeleton: roadmap.sh/backend. Topic names come from the roadmap's content folder
// (github.com/kamranahmedse/developer-roadmap, roadmaps/backend/content). The node
// order follows the published roadmap. Check it against the rendered page, because
// the order is not stored in a machine-readable file.
//
// Anchoring: the language track is Python + FastAPI because the reference codebase
// (sheets-backend) uses it. Every `// anchor:` line names the file that the lesson's
// example was distilled from. Every code block is a GENERIC rewrite of that pattern:
// generic names (user, job, report, tenant), no product terms, no domain rules.
// Remove the `// anchor:` lines before publishing outside the team, because they name
// private repo paths.
//
// Stack the anchors cover: FastAPI/Starlette, Prisma (Postgres + pgvector), Redis
// (cache + pub/sub), Hasura (GraphQL over Postgres), PyJWT, SAML/SCIM, sse-starlette,
// OpenTelemetry + structlog, Restate (durable execution), Cloud Run / Cloud Tasks /
// Modal, LaunchDarkly, Terraform (CDKTF), GitHub Actions, uv, pytest + testcontainers.
//
// Screens with `blocks: []` are unpublished outlines. Code blocks marked
// `// verified` were run against the repo's uv env. Code blocks without it are untested.

const backendEngineeringBase: Subject = {
  id: 'backend-engineering',
  title: 'Backend Engineering',
  accent: '#1F8A70',
  tint: 'rgba(31,138,112,0.12)',
  description: 'Build and run server-side systems — from HTTP and databases to APIs, security, scaling, and observability.',
  nodes: [
    // ══════════════════════════════════════════════════════════════════════════
    // NODE 1: How the Internet Works
    // roadmap: how-does-the-internet-work, what-is-http, what-is-domain-name,
    //          what-is-hosting, dns-and-how-it-works, browsers-and-how-they-work, https, ssltls
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'be-internet',
      title: 'How the Internet Works',
      prereqs: [],
      sections: [
        {
          id: 'internet-basics',
          title: 'The Internet',
          lessons: [
            {
              id: 'how-the-internet-works', title: 'How the internet works', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work
                { id: 'packets-and-routing', title: 'Packets find their own way', blocks: [
                  { type: "text", body: "How can one response cross several networks? The sending system breaks information into smaller units. Each IP packet carries a destination address. A router consults its forwarding table to choose the next hop. The router does not need to know which course the reader opened or how the entire page fits together." },
                  { type: "example", title: "Trace the result", body: "Imagine packets carrying three parts of an article. A busy link delays the middle part, so the last part arrives first. IP alone offers no promise that packets arrive in order. For a TCP connection the receiver uses sequence information to present ordered bytes to the application, even when packets arrived out of order." },
                ] },
                // src: RFC 9293 §3.5
                // viz: TCP three-way handshake sequence diagram with state labels
                { id: 'tcp-handshake', title: 'TCP opens a reliable connection', blocks: [
                  { type: "text", body: "Before an ordinary new TCP connection transfers application data, the peers establish initial sequence information. The client sends a SYN, the server replies with SYN and ACK, and the client acknowledges the reply. This exchange lets each side track which bytes the other side has received." },
                  { type: "example", title: "Trace the result", body: "Suppose a round trip takes 80 ms. Opening a new connection costs roughly one such round trip before ordinary application traffic can begin. Reusing an established connection can avoid that setup. If a segment goes missing later, TCP can retransmit the missing data, which improves reliability but may increase the time before the application receives the next bytes." },
                ] },
              ],
            },
            {
              id: 'dns', title: 'DNS & domain names', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name
                { id: 'domain-anatomy', title: 'Reading a domain name', blocks: [
                  { type: "text", body: "Read a hostname from the right to see how naming authority is organized. In learn.example.com the final label is com. The next identifies example.com. Its operator can configure a host called learn or delegate part of the namespace to someone else." },
                  { type: "example", title: "Trace the result", body: "Compare learn.example.com/course with learn.example.com/account. Both use the same hostname. A DNS lookup resolves that name. The web application later uses the path to decide whether to display a course or an account. Changing a route normally requires no DNS change." },
                ] },
                // src: RFC 1034 §5 ; https://jvns.ca
                // viz: step-through resolution: stub → resolver → root → TLD → authoritative
                { id: 'dns-resolution', title: 'How a name becomes an IP', blocks: [
                  { type: "text", body: "A browser needs an address for the hostname before it can open a new connection. A recursive resolver can answer from cache or follow referrals from the DNS root through the domain hierarchy to an authoritative server. The authoritative server supplies records for the name." },
                  { type: "example", title: "Trace the result", body: "Imagine the resolver finds an A record pointing to an IPv4 address. The browser can attempt a connection to that address. An AAAA record supplies an IPv6 address instead. Finding either tells the client where to try. A valid DNS answer cannot establish that the application is healthy or that the requested page exists." },
                ] },
              ],
            },
            {
              id: 'hosting-and-browsers', title: 'Hosting & browsers', minutes: 4,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
                { id: 'url-to-page', title: 'From URL to rendered page', blocks: [
                  { type: "text", body: "Opening a link starts several jobs. The browser resolves the hostname, connects, establishes transport protection for HTTPS and requests the path. A server chooses a route and returns a response. Parsing the HTML can reveal more resources such as stylesheets, images and scripts." },
                  { type: "example", title: "Trace the result", body: "A browser receives a course shell immediately, then waits for JavaScript to request lesson data. The initial HTML request looks fast in a server log, yet the learner sees a spinner. Measure when the content appears and trace the extra request before deciding which component needs work." },
                ] },
                // anchor: Dockerfile + terraform/ (containers on a managed runtime)
                { id: 'what-hosting-is', title: 'Containers on a managed runtime', blocks: [
                  { type: "text", body: "A container packages a program with its runtime dependencies. A managed runtime starts instances, sends requests to ready instances and may replace them as load changes. Each instance has its own memory and local filesystem unless shared storage is configured." },
                  { type: "example", title: "Trace the result", body: "One instance accepts a note and writes it to a local temporary file. The next request reaches another instance and the note appears missing. A durable database keyed by learner and note lets either instance find it. Local temporary storage remains useful for intermediate work that can safely be recreated." },
                ] },
              ],
            },
          ],
          quiz: { id: 'internet-basics-quiz', questions: [] },
        },
        {
          id: 'http',
          title: 'HTTP & HTTPS',
          lessons: [
            {
              id: 'http-messages', title: 'Requests & responses', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages ; RFC 9110
                { id: 'message-anatomy', title: 'Anatomy of an HTTP message', blocks: [
                  { type: "text", body: "An HTTP request carries a method, a target, headers and sometimes a body. A response has a status, headers and an optional body. Headers describe how to interpret the message, including the type of content carried in the body." },
                  { type: "example", title: "Trace the result", body: "A client sends a POST to the courses collection with a JSON body containing a title. A successful creation can return 201, a Location header identifying the new course and JSON describing it. The status describes the result of the operation while the body supplies the resource data." },
                ] },
                // src: RFC 9110 §9.2
                { id: 'methods-semantics', title: 'Safe and idempotent methods', blocks: [
                  { type: "text", body: "A safe method requests a read without asking for a state change. An idempotent operation has the same intended effect when repeated as when performed once. Those properties answer different questions about accidental navigation and uncertain retries." },
                  { type: "example", title: "Trace the result", body: "A GET retrieves a course. A PUT sets its title to a supplied value. Repeating the same PUT leaves the same title even if the server records two access events. A POST that adds a new course on every call could create two records. Give creation requests a stable operation identity when retries must be safe." },
                ] },
                // src: RFC 9110 §15
                { id: 'status-codes', title: 'Status code classes', blocks: [
                  { type: "text", body: "The first digit groups response outcomes. Informational responses begin with one, successful responses with two, redirection or cache-related responses with three, client-side request problems with four and server failures with five. Use the exact status to choose the next action." },
                  { type: "example", title: "Trace the result", body: "A validation error can prompt the learner to fix a title. A 404 can lead back to the course list. A 503 can justify a bounded retry for a safe read. Retrying a malformed request unchanged wastes time because the condition that caused rejection is still present." },
                ] },
              ],
            },
            {
              id: 'https-tls', title: 'HTTPS & TLS', minutes: 6,
              screens: [
                // src: RFC 8446 §2 ; https://howhttps.works
                // viz: TLS 1.3 handshake
                { id: 'tls-handshake', title: 'The TLS 1.3 handshake', blocks: [
                  { type: "text", body: "For a typical fresh TLS 1.3 connection the client offers supported parameters and a key share. The server chooses compatible parameters and provides its key share. The peers derive traffic secrets, authenticate the handshake and use protected records for application data." },
                  { type: "example", title: "Trace the result", body: "A browser connects to a course website. The server presents evidence of its identity and proves possession of the corresponding private key. The browser checks that identity before trusting the response. The protected connection ends at the TLS endpoint, which might be a gateway in front of the application." },
                ] },
                { id: 'certificates-chain', title: 'Certificates and trust chains', blocks: [
                  { type: "text", body: "A certificate binds a public key to an identity. A client checks the requested hostname, validity interval and chain of signatures leading to a trusted authority. A chain can be well formed while naming the wrong service." },
                  { type: "example", title: "Trace the result", body: "A certificate for the course hostname is installed on a separate billing hostname that its names do not cover. A client connecting to billing rejects the identity mismatch even though the certificate has time remaining. Correct the certificate or destination and keep validation enabled." },
                ] },
              ],
            },
          ],
          quiz: { id: 'http-quiz', questions: [] },
        },
      ],
    },

    // NODE 2: Python Backend & Tooling — written; see ./backend/languageTooling.ts
    languageTooling,

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 3: Relational Databases
    // roadmap: relational-databases (postgresql), more-about-databases: orms, acid,
    //          transactions, n1-problem, normalization, database-indexes, migrations
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'relational-dbs',
      title: 'Databases & Data Modeling',
      prereqs: ['language-tooling'],
      sections: [
        {
          id: 'sql-basics',
          title: 'SQL & the relational model',
          lessons: [
            {
              id: 'relational-model', title: 'Tables, keys and constraints', minutes: 5,
              screens: [
                // src: https://www.postgresql.org/docs/current/ddl-constraints.html
                // anchor: schema.prisma — UUID PKs, FKs, composite unique keys per tenant
                {
                  id: 'keys', title: 'Primary and foreign keys',
                  blocks: [
                    { type: 'text', body: "Start with a sentence about the domain. One order has many lines. A product can appear on many orders. Order lines resolve that many-to-many relationship and carry facts about the purchase, including quantity and the price agreed at checkout." },
                    { type: 'example', title: 'In practice', body: "An order can contain two lines with the same product but different discounts. Give each line its own identity. A foreign key from each line to its order prevents orphan lines." },
                    { type: "code", lang: "sql", body: "CREATE TABLE shop_order (\n  id bigint PRIMARY KEY, shop_id bigint NOT NULL,\n  number bigint NOT NULL, UNIQUE (shop_id, number)\n);\nCREATE TABLE order_line (\n  order_id bigint REFERENCES shop_order(id),\n  line_no integer CHECK (line_no > 0),\n  product_id bigint NOT NULL,\n  quantity integer NOT NULL CHECK (quantity > 0),\n  unit_cents integer NOT NULL CHECK (unit_cents >= 0),\n  PRIMARY KEY (order_id, line_no)\n);" },
                    { type: "reading-link", title: "PostgreSQL · Constraints and relationships", href: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
                  ],
                },
                {
                  id: 'tenant-scoped-unique', title: 'Uniqueness scoped to a tenant',
                  blocks: [
                    { type: 'text', body: "Decide which facts are unique globally and which are unique inside an account. Encode the rule as a database constraint so concurrent requests cannot both pass an application-level check." },
                    { type: 'example', title: 'In practice', body: "Two shops may both use order number 42. UNIQUE (shop_id, order_number) allows that while rejecting a second 42 in the same shop. Use composite foreign keys when a child must belong to the same shop as its parent." },
                  ],
                },
              ],
            },
            {
              id: 'querying', title: 'Querying with SQL', minutes: 6,
              screens: [
                // src: https://www.postgresql.org/docs/current/queries-table-expressions.html
                // viz: SQL JOIN types — two tables, highlight matched rows per join type
                {
                  id: 'joins', title: 'Joins combine tables',
                  blocks: [
                    { type: 'text', body: "Use an inner join when both sides must exist and a left join when the left row should survive a missing match. Count the number of matches before aggregating." },
                    { type: 'example', title: 'In practice', body: "An order has two lines and three payment attempts. Joining both child tables directly produces six rows. Aggregate the lines and attempts separately before joining their totals to the order." },
                  ],
                },
                {
                  id: 'aggregates', title: 'GROUP BY and aggregates',
                  blocks: [
                    { type: 'text', body: "GROUP BY defines one result per distinct group. WHERE filters individual rows before grouping. HAVING filters groups after aggregation." },
                    { type: 'example', title: 'In practice', body: "For daily revenue, group paid orders by business date and currency. Adding USD and EUR amounts into one unlabelled total creates a number with no usable unit." },
                  ],
                },
              ],
            },
            {
              id: 'normalization', title: 'Normalization', minutes: 5,
              screens: [
                {
                  id: 'update-anomalies', title: 'Duplication causes anomalies',
                  blocks: [
                    { type: 'text', body: "Put a fact with the entity that owns it. Copy a value intentionally when the copy describes a different fact in time." },
                    { type: 'example', title: 'In practice', body: "Changing a product’s display name should fix its catalog entry once. Its old receipt should still show the name and unit price the buyer saw, so the order line stores those snapshots." },
                  ],
                },
                // src: https://www.postgresql.org/docs/current/datatype-json.html
                {
                  id: 'jsonb-escape-hatch', title: 'When JSONB is the right column',
                  blocks: [
                    { type: 'text', body: "Use typed columns for stable fields involved in relationships, constraints and frequent filters. JSONB fits variable attributes whose shape changes by source." },
                    { type: 'example', title: 'In practice', body: "Keep shop_id and payment status in columns. Store an optional carrier-specific tracking detail in JSONB. Promote a field if it becomes central to reporting or validation." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'sql-basics-quiz', questions: [
            {
              id: 'tenant-scoped-unique', type: 'mc', prompt: "Two shops can both use receipt number 42. Which constraint enforces the rule?",
              options: ["Unique shop and receipt number together", "Unique receipt number alone", "Unique shop alone"], answer: 0,
              explanation: "The pair identifies a receipt within its shop while allowing other shops their own numbering.",
              review: { lessonId: 'relational-model', screenId: 'tenant-scoped-unique', title: "Uniqueness scoped to a tenant" },
            },
            {
              id: 'joins', type: 'mc', prompt: "One order has two lines and three attempts. Why did a join produce six rows?",
              options: ["The foreign key duplicated the order", "GROUP BY always doubles rows", "Each line matched each attempt"], answer: 2,
              explanation: "Two independent child joins produce all matching pairs. Aggregate each child first when summing separate totals.",
              review: { lessonId: 'querying', screenId: 'joins', title: "Joins combine tables" },
            },
          ] },
        },
        {
          id: 'db-internals',
          title: 'Transactions, indexes & ORMs',
          lessons: [
            {
              id: 'acid-transactions', title: 'ACID & transactions', minutes: 6,
              screens: [
                // src: https://www.postgresql.org/docs/current/tutorial-transactions.html
                // anchor: lib/auth/jwt.py — delete-old + insert-new token inside one tx
                {
                  id: 'all-or-nothing', title: 'All of it or none of it',
                  blocks: [
                    { type: 'text', body: "A transaction groups statements so either all their changes commit or none do. A business rule may also require a constraint, lock or conditional write to survive concurrent requests." },
                    { type: 'example', title: 'In practice', body: "To reserve the last seat, decrement inventory only where remaining is positive and inspect the affected-row count. Insert the reservation in the same transaction. Roll back if either operation fails." },
                  ],
                },
                // src: https://www.postgresql.org/docs/current/transaction-iso.html
                // viz: two concurrent transactions; toggle isolation level, watch anomalies
                {
                  id: 'isolation-levels', title: 'Isolation levels and anomalies',
                  blocks: [
                    { type: 'text', body: "Under PostgreSQL Read Committed, successive statements can see different committed snapshots. Serializable checks for outcomes inconsistent with a serial execution and can abort a transaction. The caller must be able to retry the whole transaction." },
                    { type: 'example', title: 'In practice', body: "Two schedulers both see a free slot. A unique constraint on the slot enforces one booking. For a rule spanning several rows, choose an isolation or locking strategy and test two real concurrent sessions." },
                  ],
                },
                // src: https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS
                // anchor: app_lifespan.py (client timeout raised for advisory locks)
                {
                  id: 'advisory-locks', title: 'Advisory locks coordinate workers',
                  blocks: [
                    { type: 'text', body: "An advisory lock coordinates code paths that agree to take the same lock. Use a stable key for the logical job and prefer a transaction-scoped lock when its lifetime matches the transaction." },
                    { type: 'example', title: 'In practice', body: "Two workers start the same monthly rollup. Both try the same shop/month lock. Only the winner runs now. A unique result key still protects a later rerun." },
                  ],
                },
              ],
            },
            {
              id: 'indexes', title: 'Indexes', minutes: 6,
              screens: [
                // src: https://www.postgresql.org/docs/current/indexes-multicolumn.html
                // viz: B-tree lookup vs sequential scan with a row-read counter
                {
                  id: 'btree-lookup', title: 'A B-tree skips most rows',
                  blocks: [
                    { type: 'text', body: "A B-tree keeps searchable keys in order. A selective equality or range lookup can skip much of the table. Every index also costs storage and work on writes." },
                    { type: 'example', title: 'In practice', body: "A lookup for one order ID benefits from its primary-key index. A report reading almost every order may be faster with a sequential scan. Choose indexes from the workload." },
                    { type: "text", body: "Match the index to the operator. A B-tree fits equality, ranges and ordered scans. A GIN index can accelerate supported JSONB containment searches. A partial index stores only qualifying rows, which can make a small active subset cheaper to search and maintain." },
                    { type: "code", lang: "sql", body: "-- For the pending-order worklist, assuming orders has these columns:\nCREATE INDEX orders_pending_by_shop\n  ON orders (shop_id, created_at)\n  WHERE status = 'pending';\n\nSELECT id FROM orders\nWHERE shop_id = $1 AND status = 'pending'\nORDER BY created_at LIMIT 20;" },
                    { type: "reading-link", title: "PostgreSQL · Index types", href: "https://www.postgresql.org/docs/current/indexes-types.html" },
                  ],
                },
                // anchor: migrations/*_create_*_outbox/migration.sql — (tenant_id, created_at, id) index
                {
                  id: 'composite-index-order', title: 'Column order in a composite index',
                  blocks: [
                    { type: 'text', body: 'A multicolumn B-tree is sorted by its first column, then the second, and so on. It serves equality on the leading columns plus a range or ORDER BY on the next one. Put the column you always filter on first.' },
                    { type: 'code', lang: 'sql', body: '-- serves: WHERE tenant_id = $1 ORDER BY created_at, id LIMIT 100\nCREATE INDEX events_tenant_created_idx\n  ON events (tenant_id, created_at, id);\n\n-- does NOT help: WHERE created_at > now() - interval \'1 day\'\n-- (tenant_id is unconstrained, so the leading column is skipped)' },
                  ],
                },
                // src: https://www.postgresql.org/docs/current/using-explain.html
                {
                  id: 'explain', title: 'Read the plan with EXPLAIN',
                  blocks: [
                    { type: 'text', body: "EXPLAIN shows the planner’s estimated work. EXPLAIN (ANALYZE, BUFFERS) executes the query and reports actual rows, time and buffer activity. Start with a representative SELECT and realistic parameters." },
                    { type: 'example', title: 'In practice', body: "For one shop’s newest 20 orders, compare rows scanned and whether there is a separate sort before and after adding the compound index. Test a large shop as well as a tiny one." },
                  ],
                },
              ],
            },
            {
              id: 'orms-n-plus-one', title: 'ORMs & the N+1 problem', minutes: 5,
              screens: [
                // src: https://prisma-client-py.readthedocs.io/en/stable/reference/operations/#including-relations
                // anchor: schema.prisma + Prisma client usage; SQLAlchemy for external warehouses
                {
                  id: 'what-orms-do', title: 'Typed queries over your schema',
                  blocks: [
                    { type: 'text', body: "An ORM translates operations on typed models into SQL. The database still enforces constraints and chooses the execution plan. Inspect the generated SQL when results or latency surprise you." },
                    { type: 'example', title: 'In practice', body: "In Prisma a relation field lets the code navigate Order to OrderLine. A migration still has to create the intended database foreign key." },
                  ],
                },
                // viz: query-log counter — 10 parents + children lazily vs with `include`
                {
                  id: 'n-plus-one', title: 'One query becomes N+1',
                  blocks: [
                    { type: 'text', body: "Loading a list and then fetching children once per parent makes round trips grow with list length. Batch the child query or fetch the relation with the list and inspect what the ORM emits." },
                    { type: 'example', title: 'In practice', body: "Fetching 50 orders and querying each set of lines takes 51 calls. One query for orders plus one filtered by the 50 order IDs takes two. Paginate parents so a large join cannot overwhelm the response." },
                  ],
                },
              ],
            },
            {
              id: 'migrations', title: 'Schema migrations', minutes: 5,
              screens: [
                // src: https://www.prisma.io/docs/orm/prisma-migrate ; https://martinfowler.com/articles/evodb.html
                // anchor: migrations/<timestamp>_<name>/migration.sql + migration_lock.toml
                {
                  id: 'versioned-schema', title: 'Schema changes are versioned code',
                  blocks: [
                    { type: 'text', body: "A migration is a reviewed, ordered change to persistent data structures. Run it against a populated copy as well as an empty database because existing rows may violate new constraints." },
                    { type: 'example', title: 'In practice', body: "Before making currency mandatory, count orders missing it and decide how to recover their original currency. An empty test database would hide this problem." },
                  ],
                },
                // anchor: migration that adds a nullable column before backfilling it
                {
                  id: 'expand-contract', title: 'Expand, migrate, contract',
                  blocks: [
                    { type: 'text', body: "During rolling deployment, old and new code coexist. Add compatible structures, populate them, switch readers and writers, and only remove the obsolete structures after old processes retire." },
                    { type: 'example', title: 'In practice', body: "To rename a column, add the replacement, keep both up to date during transition, backfill in batches and verify parity. Removing the old column first breaks a still-running worker." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'db-internals-quiz', questions: [
            {
              id: 'explain', type: 'mc', prompt: "How can you check whether an index improves the newest-orders query?",
              options: ["Count the index columns", "Compare actual plans and buffer use on representative data", "Measure migration file size"], answer: 1,
              explanation: "A representative execution shows scanned rows, sorting and buffer activity for the real access pattern.",
              review: { lessonId: 'indexes', screenId: 'explain', title: "Read the plan with EXPLAIN" },
            },
            {
              id: 'expand-contract', type: 'mc', prompt: "Old workers still read a column being renamed. What is a compatible first step?",
              options: ["Add the replacement and support both during rollout", "Drop the old column", "Rename both the table and column immediately"], answer: 0,
              explanation: "Overlapping versions need compatible structures until the backfill and rollout are verified.",
              review: { lessonId: 'migrations', screenId: 'expand-contract', title: "Expand, migrate, contract" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 4: APIs
    // roadmap: learn-about-apis: rest, json-apis, graphql, grpc, soap, open-api-specs ;
    //          authentication: cookie-based-auth, basic-authentication,
    //          token-authentication, jwt, oauth, openid, saml
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'apis',
      title: 'APIs',
      prereqs: ['relational-dbs'],
      sections: [
        {
          id: 'api-design',
          title: 'API design',
          lessons: [
            {
              id: 'rest', title: 'REST & JSON APIs', minutes: 6,
              screens: [
                // src: https://martinfowler.com/articles/richardsonMaturityModel.html
                { id: 'resources-not-actions', title: 'Resources, not actions', blocks: [
                  { type: "text", body: "A resource is something the API identifies, such as one course or an enrollment. Choose a stable address for it and use the request method to communicate the intended operation. That gives clients a consistent way to locate existing state." },
                  { type: "example", title: "Trace the result", body: "A learner enrolls by creating an enrollment in a course collection. The response identifies enrollment 42. Reading that resource shows its status and removing it can cancel the enrollment if policy permits. Each operation still checks who is acting and what changes the current state allows." },
                ] },
                // src: https://fastapi.tiangolo.com/tutorial/body/ (Pydantic models)
                // anchor: pydantic request/response models; types.ts generated via pydantic-to-typescript
                { id: 'schemas-are-contracts', title: 'Schemas are the contract', blocks: [
                  { type: "text", body: "A schema makes an agreement about data explicit. It can say that a title is required, a description may be absent and an identifier is assigned by the service. Distinguish what the client may send from what the service returns." },
                  { type: "example", title: "Trace the result", body: "A course creation request accepts a title. The response also includes an ID and owner determined by the server. Sharing one unrestricted type for both directions would suggest the client can choose the owner. Separate request and response schemas clarify which decisions belong to each side." },
                ] },
              ],
            },
            {
              id: 'errors', title: 'Errors as part of the API', minutes: 5,
              screens: [
                // src: RFC 9457 (Problem Details for HTTP APIs)
                // anchor: lib/exception_handlers.py — typed error → status code in ONE place
                {
                  id: 'one-error-mapping', title: 'Map error types in one place',
                  blocks: [
                    { type: 'text', body: 'If every endpoint picks its own status codes, clients get inconsistent errors. Raise one typed exception from business code and convert it to HTTP in one handler. RFC 9457 gives the response body a standard shape.' },
                    // verified
                    { type: 'code', lang: 'python', body: 'class AppError(Exception):\n    def __init__(self, type_: str, detail: str):\n        self.type, self.detail = type_, detail\n\ndef status_for(type_: str) -> int:\n    if type_.endswith("forbidden"): return 403\n    if type_.endswith("not-found"): return 404\n    return 400\n\n@app.exception_handler(AppError)\nasync def on_app_error(request: Request, exc: AppError):\n    return JSONResponse(status_code=status_for(exc.type),\n                        content={"type": exc.type, "detail": exc.detail})' },
                  ],
                },
              ],
            },
            {
              id: 'graphql-grpc', title: 'GraphQL, gRPC and SOAP', minutes: 6,
              screens: [
                // src: https://graphql.org/learn/ ; https://hasura.io/docs/2.0/auth/authorization/permissions/
                // anchor: hasura/metadata — GraphQL generated from Postgres, row permissions from JWT claims
                { id: 'graphql-over-postgres', title: 'GraphQL generated from your schema', blocks: [
                  { type: "text", body: "A GraphQL schema exposes typed fields and relationships. A database-backed graph can map tables to object types and foreign keys to nested selections. The available schema and row permissions determine which records a caller may receive." },
                  { type: "example", title: "Trace the result", body: "A learner requests a course title and its lesson titles. A database-backed resolver can follow the relationship from course to lessons and return the projected fields. Limiting each collection matters because asking for twenty courses with fifty lessons each can already return a thousand nested items." },
                ] },
                // src: https://grpc.io/docs/what-is-grpc/core-concepts/
                { id: 'grpc', title: 'Typed RPC over HTTP/2', blocks: [
                  { type: "text", body: "An RPC contract names an operation and describes its request and result messages. With gRPC, generated bindings let clients call a typed method while the transport carries serialized messages between processes. The network boundary still creates timeouts and partial failures." },
                  { type: "example", title: "Trace the result", body: "A conversion service accepts a report reference and returns the location of a finished document. A caller sets a deadline. If the deadline expires after conversion started, the caller needs a way to discover whether the work finished before requesting another copy." },
                ] },
                // compare: REST (FastAPI) for commands vs GraphQL (Hasura) for reads
                { id: 'two-apis-one-db', title: 'Two API styles over one database', blocks: [
                  { type: "text", body: "Two interfaces can expose different views of the same underlying data. Choose one owner for rules that must hold across both interfaces. Otherwise a newer write path may accept a change the older service would reject." },
                  { type: "example", title: "Trace the result", body: "A browser reads a course graph while a private RPC enrolls learners. Both refer to the same course ID. Enforce seat capacity where enrollment commits and expose only authorized rows through the graph. A previously displayed available count is useful for planning but cannot reserve a seat." },
                ] },
              ],
            },
            {
              id: 'openapi', title: 'OpenAPI', minutes: 3,
              screens: [
                // src: https://spec.openapis.org/oas/latest.html ; https://fastapi.tiangolo.com/how-to/extending-openapi/
                // anchor: main.py — docs_url/openapi_url disabled in prod (spec still generated internally)
                { id: 'spec-from-code', title: 'Spec generated from code', blocks: [
                  { type: "text", body: "A framework can derive an API description from route declarations, parameters and response models. Consumers use that description to generate clients, show examples or check compatibility. Accuracy depends on how closely the declarations match actual behavior." },
                  { type: "example", title: "Trace the result", body: "A route promises a creation response but can also reject a duplicate title. Document the conflict response and its body so a client can offer a useful correction. Test both paths against the running service. A generated success schema cannot describe an undocumented error branch by itself." },
                ] },
              ],
            },
          ],
          quiz: { id: 'api-design-quiz', questions: [] },
        },
        {
          id: 'authentication',
          title: 'Authentication',
          lessons: [
            {
              id: 'be-sign-in-methods', title: 'Passwords, passkeys and machine identities', minutes: 5,
              screens: [{
                id: 'choose-the-principal', title: 'Start with who is signing in',
                blocks: [
                  { type: 'compare',
                    left: { title: 'Interactive sign-in', points: ['Passwords require salted, expensive hashing and a recovery process. Add MFA for sensitive access.', 'Passkeys use WebAuthn. The server stores a public key and verifies a signed challenge bound to the relying party and origin. Plan for device loss and recovery.'] },
                    right: { title: 'Unattended software', points: ['A user-owned reporting script can use a scoped personal token.', 'A service acting as itself can use a workload identity or OAuth client credentials for a short-lived token. Limit its audience and permissions.'] } },
                  { type: 'example', title: 'Choose for an accounting team', body: 'Employees sign in through their company identity provider. The overnight reconciliation worker has its own identity. An employee leaving should remove their access without interrupting the worker.' },
                  { type: 'reading-link', title: 'MDN · Web Authentication API', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API' },
                  { type: 'reading-link', title: 'OWASP · Authentication guidance', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' },
                ],
              }],
            },
            {
              id: 'credentials', title: 'Credentials: cookies, bearer, PATs', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies ; RFC 6750
                {
                  id: 'cookie-vs-bearer', title: 'Cookies vs bearer tokens',
                  blocks: [
                    { type: 'text', body: "A browser can send an opaque session ID in a Secure, HttpOnly cookie. The server resolves it to a session and can revoke it centrally. A bearer credential travels with the request, commonly in the Authorization header. Cookies describe transport and JWT describes a token format." },
                    { type: 'example', title: 'In practice', body: "A first-party dashboard can use a server session, an appropriate SameSite policy and CSRF protection. A CLI can send a scoped bearer token without browser cookie handling. Both still need authorization for the requested resource." },
                  ],
                },
                // anchor: lib/auth/pat.py
                {
                  id: 'personal-access-tokens', title: 'Personal access tokens for scripts',
                  blocks: [
                    { type: 'text', body: "A personal access token lets a script act within a user’s granted scope. Track its owner, scopes, expiry and revocation status. Store a digest of a high-entropy token and show the raw value only when it is issued." },
                    { type: 'example', title: 'In practice', body: "Issue a read-only reporting token to a data export script. Rotating that credential should leave the user’s browser session and unrelated integrations intact." },
                  ],
                },
              ],
            },
            {
              id: 'jwt', title: 'JWTs & refresh tokens', minutes: 6,
              screens: [
                // src: RFC 7519 ; RFC 8725 ; https://pyjwt.readthedocs.io/en/stable/usage.html
                // viz: paste a JWT → split header/payload/signature; show what is signed, not encrypted
                {
                  id: 'jwt-anatomy', title: 'Signed, not encrypted',
                  blocks: [
                    { type: 'text', body: "In a signed JWT the header and claims can be read by its holder. Check signature, allowed algorithm, issuer, intended audience and time claims using your issuer’s validation rules. Use the verified subject to look up application privileges." },
                    { type: 'example', title: 'In practice', body: "A valid token issued for the billing API should fail the reports API’s audience check. Keep confidential information outside readable token claims." },
                  ],
                },
                // anchor: lib/auth/jwt.py — 15-min access, 14-day refresh, 30s leeway, refresh stored hashed
                {
                  id: 'short-access-long-refresh', title: 'Short access, long refresh',
                  blocks: [
                    { type: 'text', body: 'A service that checks only a JWT signature and expiry may continue to accept it after logout. Short lifetimes bound that window. Immediate revocation needs additional server-side state. A long-lived refresh token gets new ones. Store only its hash, so a database leak does not expose usable tokens.' },
                    // verified
                    { type: 'code', lang: 'python', body: 'import hashlib, jwt\nfrom datetime import datetime, timedelta, timezone\n\nACCESS_TTL = timedelta(minutes=15)\nLEEWAY_SECONDS = 30  # tolerate clock drift between servers\n\ndef issue_access_token(user_id: str, key: str) -> str:\n    now = datetime.now(timezone.utc)\n    return jwt.encode({"sub": user_id, "iat": now, "exp": now + ACCESS_TTL},\n                      key, algorithm="HS256")\n\ndef verify(token: str, key: str) -> dict:\n    return jwt.decode(token, key, algorithms=["HS256"], leeway=LEEWAY_SECONDS)\n\ndef refresh_token_digest(token: str) -> str:\n    return hashlib.sha256(token.encode()).hexdigest()  # store this, not the token' },
                    { type: 'callout', body: 'Always pass `algorithms=[...]` to decode. Accepting whatever algorithm the token header claims is a classic JWT vulnerability (RFC 8725 §3.1).' },
                  ],
                },
              ],
            },
            {
              id: 'sso', title: 'OAuth, OIDC & SAML', minutes: 7,
              screens: [
                // src: RFC 6749 §4.1 ; RFC 7636 (PKCE) ; RFC 9700
                // anchor: lib/auth/oauth/, lib/auth/google.py (JWKS fetched at startup)
                // viz: authorization-code + PKCE flow between browser / backend / identity provider
                {
                  id: 'authorization-code-flow', title: 'The authorization-code flow',
                  blocks: [
                    { type: 'text', body: "OAuth grants an application scoped access to a resource. OpenID Connect adds authentication. In a code flow with PKCE, the client binds the request to a verifier, receives a short-lived code, and exchanges it at the token endpoint." },
                    { type: 'example', title: 'In practice', body: "For company login, use a maintained OIDC client configured with the expected issuer and redirect URI. Bind the callback to the initiating session and validate the ID token before creating a local session." },
                    { type: "reading-link", title: "IETF · OAuth 2.0 security practices", href: "https://datatracker.ietf.org/doc/html/rfc9700" },
                  ],
                },
                // src: https://openid.net/specs/openid-connect-core-1_0.html §10.1 (JWKS)
                {
                  id: 'jwks', title: 'Verifying ID tokens with JWKS',
                  blocks: [
                    { type: 'text', body: "The provider publishes verification keys through its trusted metadata. A key ID helps select the right key during rotation. A matching key ID alone proves nothing about the signature, issuer or audience." },
                    { type: 'example', title: 'In practice', body: "When the identity provider rotates keys, refresh its cached public keys as needed. Accept the ID token only after normal validation for this application, including the nonce when used." },
                    { type: "reading-link", title: "OpenID Connect · ID token validation", href: "https://openid.net/specs/openid-connect-core-1_0.html#IDTokenValidation" },
                  ],
                },
                // src: OASIS SAML 2.0 Technical Overview ; RFC 7644 (SCIM)
                // anchor: lib/auth/saml.py, lib/auth/scim.py
                {
                  id: 'saml-scim', title: 'Enterprise SSO and provisioning',
                  blocks: [
                    { type: 'text', body: "SAML lets an enterprise identity provider send a signed authentication assertion to a service provider. SCIM provisions and deprovisions users and groups across systems. Account lifecycle and sign-in solve different problems." },
                    { type: 'example', title: 'In practice', body: "An employee signs in through the company SSO page. When they leave, SCIM can disable the local account. Define how quickly existing application sessions must also be invalidated." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'authentication-quiz', questions: [
            {
              id: 'personal-access-tokens', type: 'mc', prompt: "A nightly report needs read access for one user. What credential can be revoked independently?",
              options: ["The user’s primary password", "A shared administrator cookie", "A scoped reporting token"], answer: 2,
              explanation: "A separately tracked token can expire or be revoked without disturbing unrelated sessions.",
              review: { lessonId: 'credentials', screenId: 'personal-access-tokens', title: "Personal access tokens for scripts" },
            },
            {
              id: 'jwks', type: 'mc', prompt: "A login token has a known key ID. Which evidence is still needed?",
              options: ["A matching display name", "A valid signature and claims for this issuer and application", "An email ending in the expected domain"], answer: 1,
              explanation: "A key ID selects a candidate key. The client must validate the token and its intended recipient.",
              review: { lessonId: 'sso', screenId: 'jwks', title: "Verifying ID tokens with JWKS" },
            },
            {
              id: 'saml-scim', type: 'mc', prompt: "Which integration normally disables a local account when an employee leaves?",
              options: ["A CORS preflight", "PKCE alone", "SCIM provisioning"], answer: 2,
              explanation: "SCIM communicates lifecycle changes. Session revocation must also follow application policy.",
              review: { lessonId: 'sso', screenId: 'saml-scim', title: "Enterprise SSO and provisioning" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 5: Caching
    // roadmap: caching, http-caching, redis, memcached
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'caching',
      title: 'Caching',
      prereqs: ['apis'],
      sections: [
        {
          id: 'caching-layers',
          title: 'Caching layers',
          lessons: [
            {
              id: 'http-caching', title: 'HTTP caching', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching ; RFC 9111
                { id: 'cache-control', title: 'Cache-Control decides freshness', blocks: [
                  { type: "text", body: "Freshness determines when a stored response may be reused without contacting the origin. A shared cache can serve multiple clients, while a private cache belongs to one user context. Choose both the audience and the freshness interval." },
                  { type: "example", title: "Trace the result", body: "A public catalog changes every hour. A five-minute maximum age can reduce traffic when a short delay is acceptable. A private progress report has a different audience and may require no storage at all. Giving both routes the same policy ignores the difference in their contents." },
                ] },
                { id: 'validation', title: 'ETags and conditional requests', blocks: [
                  { type: "text", body: "An ETag is a validator for a representation. A client retaining the body and validator can send the validator back in an If-None-Match header. For an eligible GET whose representation is unchanged, the server can respond with 304 and omit the body." },
                  { type: "example", title: "Trace the result", body: "A lesson has revision twelve. The client keeps that response. After an edit the server produces a different validator for revision thirteen. The next conditional read returns the updated content. If the validator failed to change with the representation, the client might keep showing obsolete text." },
                ] },
              ],
            },
            {
              id: 'application-caching', title: 'Application caching with Redis', minutes: 6,
              screens: [
                // src: https://redis.io/docs/latest/develop/use/client-side-caching/ ; https://redis.io/docs/latest/commands/set/
                // anchor: lib/cache/__init__.py — @cached(ttl=...) decorator
                // viz: hit/miss + TTL expiry simulator with hit-ratio counter
                {
                  id: 'cache-aside', title: 'The cache-aside pattern',
                  blocks: [
                    { type: 'code', lang: 'python', body: 'import json\nfrom redis.asyncio import Redis\n\nredis = Redis.from_url("redis://localhost:6379")\n\nasync def get_profile(user_id: str) -> dict:\n    key = f"profile:{user_id}"\n    if (hit := await redis.get(key)) is not None:\n        return json.loads(hit)                   # hit: skip the DB\n    profile = await load_profile(user_id)        # miss: go to source\n    await redis.set(key, json.dumps(profile), ex=300)  # TTL bounds staleness\n    return profile' },
                  ],
                },
                // anchor: lib/cache/__init__.py — falls back to in-memory when Redis is absent, warns in prod
                { id: 'shared-vs-local', title: 'Shared cache vs per-process cache', blocks: [
                  { type: "text", body: "A local cache lives inside one process. It can answer a lookup without a network call, but each process warms and expires entries independently. A shared cache adds a network dependency while giving instances a common place to find a result." },
                  { type: "example", title: "Trace the result", body: "Three processes each handle one read of the same course in sequence. Starting empty, three local caches make three database reads. A shared cache needs one if the first fill completes before the others arrive. Measure network cost and the acceptable delay in reflecting edits before choosing." },
                ] },
                { id: 'invalidation', title: 'Invalidation is the hard part', blocks: [
                  { type: "text", body: "When the underlying record changes, cached copies can become stale. Expiry limits how long an entry is reused. Explicit invalidation removes known copies sooner, but outstanding reads can still finish after a change." },
                  { type: "example", title: "Trace the result", body: "A reader fetches an old title. An editor saves a new one and clears the cache. The first reader then stores the old value again. A version-aware write can reject that late result if the cache retains a newer revision marker. Decide how the application behaves when the marker is missing." },
                ] },
              ],
            },
          ],
          quiz: { id: 'caching-quiz', questions: [] },
        },
      ],
    },

    stripePayments,

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 7: Testing & Delivery
    // roadmap: testing (unit-testing, integration-testing, functional-testing),
    //          ci--cd, twelve-factor-apps, code-reviews, refactoring
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'testing-delivery',
      title: 'Testing & Delivery',
      prereqs: ['language-tooling'],
      sections: [
        {
          id: 'be-testing',
          title: 'Testing',
          lessons: [
            {
              id: 'test-pyramid', title: 'The test pyramid', minutes: 5,
              screens: [
                // src: https://martinfowler.com/articles/practical-test-pyramid.html
                {
                  id: 'unit-integration-functional', title: 'Unit, integration, functional',
                  blocks: [
                    { type: 'text', body: "Choose a test boundary according to what can break. A unit test exercises a rule in isolation, an integration test crosses a real dependency, and a functional test observes a user-visible behavior through an entry point." },
                    { type: 'example', title: 'In practice', body: "Test a discount calculation with plain inputs, test order uniqueness against PostgreSQL, then submit a checkout fixture through the API and observe its order state." },
                    { type: "reading-link", title: "Martin Fowler · The practical test pyramid", href: "https://martinfowler.com/articles/practical-test-pyramid.html" },
                  ],
                },
                // src: https://docs.pytest.org/en/stable/example/markers.html
                // anchor: CI runs `pytest -m integration` as a separate job
                {
                  id: 'markers-split-suites', title: 'Split fast and slow suites',
                  blocks: [
                    { type: 'text', body: "Tag tests by the resources and time they require. Fast checks give feedback on edits. Run the database suite at a merge boundary where its findings can still prevent a regression." },
                    { type: 'example', title: 'In practice', body: "A change to a Prisma relation passes a mocked repository test. A marked integration test that applies the real migration catches a missing foreign key." },
                  ],
                },
              ],
            },
            {
              id: 'real-dependencies', title: 'Testing against real dependencies', minutes: 5,
              screens: [
                // src: https://testcontainers-python.readthedocs.io/
                // anchor: test/conftest.py — session-scoped Postgres(+pgvector) and Redis containers
                {
                  id: 'testcontainers', title: 'A throwaway Postgres per test run',
                  blocks: [
                    { type: 'text', body: 'Mocks of a database only check your mock. A container gives the suite a real engine with real constraints. A session-scoped fixture pays the startup cost once per run.' },
                    { type: 'code', lang: 'python', body: 'import pytest\nfrom testcontainers.postgres import PostgresContainer\nfrom testcontainers.redis import RedisContainer\n\n@pytest.fixture(scope="session")\ndef postgres_url():\n    with PostgresContainer("postgres:16", driver=None) as pg:\n        yield pg.get_connection_url()   # removed when the session ends\n\n@pytest.fixture(scope="session")\ndef redis_client():\n    with RedisContainer("redis:7-alpine") as r:\n        yield r.get_client()' },
                  ],
                },
                // src: https://github.com/spulec/freezegun
                // anchor: test/conftest.py — freezegun for time-dependent code (token expiry)
                {
                  id: 'freezing-time', title: 'Freeze the clock for expiry tests',
                  blocks: [
                    { type: 'text', body: "Inject a clock or freeze time in a test so an expiry boundary is repeatable. Cover immediately before the boundary and at it. Sleeping introduces timing-dependent failures." },
                    { type: 'example', title: 'In practice', body: "A reservation expires at 12:05 and the policy is now >= expires_at. At 12:04:59 it is valid. At exactly 12:05 it is expired. Both cases can run in milliseconds." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'testing-quiz', questions: [
            {
              id: 'testcontainers', type: 'mc', prompt: "Which test best detects an invalid PostgreSQL foreign key migration?",
              options: ["Mock the repository method", "Apply it and exercise the constraint in disposable PostgreSQL", "Check that the migration filename sorts correctly"], answer: 1,
              explanation: "A real engine exercises its migration and constraint behavior.",
              review: { lessonId: 'real-dependencies', screenId: 'testcontainers', title: "A throwaway Postgres per test run" },
            },
            {
              id: 'freezing-time', type: 'mc', prompt: "How should a test cover an expiry exactly five minutes after creation?",
              options: ["Control the clock and assert both sides of the boundary", "Sleep five minutes plus network time", "Assert only that a timestamp exists"], answer: 0,
              explanation: "A controlled clock makes the policy and its exact boundary repeatable.",
              review: { lessonId: 'real-dependencies', screenId: 'freezing-time', title: "Freeze the clock for expiry tests" },
            },
          ] },
        },
        {
          id: 'delivery',
          title: 'CI/CD & configuration',
          lessons: [
            {
              id: 'ci-cd', title: 'Continuous integration & delivery', minutes: 5,
              screens: [
                // src: https://martinfowler.com/articles/continuousIntegration.html
                // anchor: .github/workflows/sheets-backend-pr.yml, *-deploy-staging.yml, *-deploy-prod.yml
                // viz: pipeline lighting up build → lint/typecheck/test → integration → staging → prod; inject a failure
                {
                  id: 'pipeline-stages', title: 'Every PR runs the same pipeline',
                  blocks: [
                    { type: 'text', body: "A delivery pipeline converts a commit into evidence that it can be deployed. Fail fast on inexpensive checks and exercise integration boundaries before promotion." },
                    { type: 'example', title: 'In practice', body: "Type-check the checkout handler, run the order tests, migrate a test database, then run an API smoke test against the built image. A failure stops promotion of that commit." },
                  ],
                },
                // src: https://docs.docker.com/build/cache/backends/gha/
                {
                  id: 'build-once', title: 'Build the image once, test that image',
                  blocks: [
                    { type: 'text', body: "Build one artifact and promote the same immutable digest through environments. A second build can resolve a different base image even if the application commit is identical." },
                    { type: 'example', title: 'In practice', body: "Staging validated image digest A. Deploy digest A to production and pass production configuration at runtime. Keep the previously known-good digest available." },
                  ],
                },
                {
                  id: 'staging-then-prod', title: 'Staging before production',
                  blocks: [
                    { type: 'text', body: "Staging catches integration mistakes before customer traffic arrives. A limited production rollout reveals differences in traffic, data and dependencies. Define signals and a rollback point before rollout." },
                    { type: 'example', title: 'In practice', body: "Route a small cohort to the new checkout handler. Compare payment errors and latency with the previous version. If errors rise, stop promotion and route traffic back to the compatible version." },
                  ],
                },
              ],
            },
            {
              id: 'twelve-factor', title: 'The twelve-factor app', minutes: 5,
              screens: [
                // src: https://12factor.net
                {
                  id: 'config-in-env', title: 'Config lives in the environment',
                  blocks: [
                    { type: 'text', body: "Separate deploy-specific settings from application code. Validate required settings at startup so a broken configuration is visible before accepting requests." },
                    { type: 'example', title: 'In practice', body: "The same image uses a test Stripe credential in staging and a production-scoped secret in production. Inject it from the secret manager and redact it from logs." },
                  ],
                },
                // anchor: main.py, main_restate.py, modal_main.py — one codebase, several entrypoints
                {
                  id: 'one-codebase-many-processes', title: 'One codebase, many process types',
                  blocks: [
                    { type: 'text', body: "One release can expose several process types. Give each its own entry point, concurrency limits and health checks. Scale the process that is actually saturated." },
                    { type: 'example', title: 'In practice', body: "API requests finish quickly while invoice PDFs wait in a queue. Increase PDF worker capacity within database limits without increasing API replicas." },
                  ],
                },
              ],
            },
            {
              id: 'feature-flags', title: 'Feature flags', minutes: 4,
              screens: [
                // src: https://martinfowler.com/articles/feature-toggles.html
                // anchor: lib/feature_flag.py (LaunchDarkly, set up and torn down in the lifespan)
                {
                  id: 'deploy-vs-release', title: 'Deploy is not release',
                  blocks: [
                    { type: 'text', body: "Deployment makes code available. A feature flag determines which requests exercise the new behavior. Plan how to return to the old behavior after writes have already happened." },
                    { type: 'example', title: 'In practice', body: "Deploy a new receipt layout behind a shop-scoped flag. Start with internal shops and compare error rates before expanding the cohort." },
                  ],
                },
                {
                  id: 'flag-debt', title: 'Remove flags once rolled out',
                  blocks: [
                    { type: 'text', body: "Each live flag creates extra reachable states that need testing. Assign an owner, target removal condition and a fallback policy when creating it." },
                    { type: 'example', title: 'In practice', body: "Once every shop uses the new receipt and the rollback window ends, remove the old renderer, the branch and the flag configuration together." },
                  ],
                },
              ],
            },
            {
              id: 'infrastructure-as-code', title: 'Infrastructure as code', minutes: 4,
              screens: [
                // src: https://developer.hashicorp.com/terraform/cdktf
                // anchor: terraform/ (CDKTF in TypeScript, with tests)
                {
                  id: 'infra-in-review', title: 'Infra changes go through review',
                  blocks: [
                    { type: 'text', body: "Infrastructure as code makes the requested infrastructure change reviewable. Inspect the plan for replacements, permission changes and capacity effects. Review application compatibility alongside the infrastructure diff." },
                    { type: 'example', title: 'In practice', body: "A worker concurrency increase from 4 to 40 looks small in code. Multiply it by the replica count before approving a change that may exhaust the shared database pool." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'delivery-quiz', questions: [
            {
              id: 'build-once', type: 'mc', prompt: "Staging passed image A. Which artifact should be promoted?",
              options: ["A fresh build of the same branch", "The latest image in the registry", "The tested image digest A"], answer: 2,
              explanation: "A digest identifies the tested artifact even if dependencies later change.",
              review: { lessonId: 'ci-cd', screenId: 'build-once', title: "Build the image once, test that image" },
            },
            {
              id: 'deploy-vs-release', type: 'mc', prompt: "How can you deploy a receipt format before exposing it to every customer?",
              options: ["Keep all workers on different schemas indefinitely", "Gate its behavior by a rollout flag", "Create a new repository per customer"], answer: 1,
              explanation: "A flag separates deploying code from enabling its behavior.",
              review: { lessonId: 'feature-flags', screenId: 'deploy-vs-release', title: "Deploy is not release" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 8: Scaling Data
    // roadmap: scaling-databases (data-replication, sharding-strategies, cap-theorem),
    //          nosql-databases, search-engines, clickhouse/timescale (columnar/TS)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'scaling-data',
      title: 'Scaling Data',
      prereqs: ['relational-dbs', 'caching'],
      sections: [
        {
          id: 'scaling-databases',
          title: 'Scaling databases',
          lessons: [
            {
              id: 'replication', title: 'Replication', minutes: 5,
              screens: [
                // src: https://www.postgresql.org/docs/current/high-availability.html
                {
                  id: 'primary-replica', title: 'Primaries write, replicas read',
                  blocks: [
                    { type: 'text', body: "Replication copies committed changes to other instances. A typical primary accepts writes and replicas serve eligible reads. Replicas can improve read capacity while adding lag and failover complexity." },
                    { type: 'example', title: 'In practice', body: "Route a historical sales dashboard to a replica. Keep a stock reservation on the primary so the conditional inventory update is authoritative." },
                    { type: "check", prompt: "The primary spends most of its time on writes. Should you start by adding read replicas?", answer: "Measure the workload first. Read replicas offload eligible reads. For a write-bound primary, examine expensive writes, redundant indexes, contention and batching before committing to sharding." },
                  ],
                },
                // viz: write to primary, watch lag propagate; read-your-writes failure on a replica
                {
                  id: 'replication-lag', title: 'Replication lag and stale reads',
                  blocks: [
                    { type: 'text', body: "An asynchronous replica may still show an older value after the primary acknowledges a commit. Decide which reads require read-your-writes and route or synchronize them accordingly." },
                    { type: 'example', title: 'In practice', body: "A newly paid order briefly looks unpaid on a replica. Read its confirmation from the primary or wait for the relevant replication position before showing the final state." },
                    { type: 'simulation', id: 'replication', title: 'Simulation · Trace a stale read across replicas' },
                    { type: "reading-link", title: "PostgreSQL · High availability and replication", href: "https://www.postgresql.org/docs/current/high-availability.html" },
                  ],
                },
              ],
            },
            {
              id: 'sharding', title: 'Partitioning & sharding', minutes: 5,
              screens: [
                // src: https://www.postgresql.org/docs/current/ddl-partitioning.html
                // viz: hash vs range sharding — insert keys, watch distribution and hotspots
                {
                  id: 'partition-keys', title: 'The partition key decides everything',
                  blocks: [
                    { type: 'text', body: "Partitioning divides one logical data set. Sharding distributes ownership across servers. Choose a key around access patterns and load distribution, then consider the largest tenant as well as the average one." },
                    { type: 'example', title: 'In practice', body: "Hashing shop_id keeps one shop’s orders together, making shop lookups local. One exceptionally busy shop can still overload its shard. Track per-shard traffic before choosing a split." },
                    { type: 'simulation', id: 'sharding', title: 'Simulation · Compare shard keys and hotspots' },
                    { type: "example", title: "Scale up or out?", body: "A larger database instance can buy CPU or memory with little application change. Multiple instances can distribute work, but require routing and coordination. First measure whether the binding limit is CPU, connection count, disk I/O or a contested row." },
                  ],
                },
                // anchor: lib/redis_message_bus.py notes — Redis Cluster pub/sub vs sharded SPUBLISH
                {
                  id: 'cluster-tradeoffs', title: 'What a cluster changes for clients',
                  blocks: [
                    { type: 'text', body: "A request that lacks the shard key may need to query multiple shards. Global uniqueness, cross-shard joins and transactions require additional coordination or a revised data model." },
                    { type: 'example', title: 'In practice', body: "A shop’s daily report hits one shard. A global sales leaderboard spans all shards. Build a separate analytical read model if that second query becomes frequent." },
                  ],
                },
              ],
            },
            {
              id: 'cap', title: 'CAP & consistency', minutes: 5,
              screens: [
                // src: Brewer, "CAP Twelve Years Later" (IEEE Computer, 2012)
                {
                  id: 'cap-under-partition', title: 'CAP is about partitions',
                  blocks: [
                    { type: 'text', body: "When network partitions isolate replicas, a service cannot guarantee both linearizable reads and writes and a response to every request at every non-failing replica. Decide per operation how to handle the split." },
                    { type: 'example', title: 'In practice', body: "Two regions lose contact while selling the final seat. Requiring authoritative confirmation can reject or delay one region’s sale. Allowing both to confirm locally can oversell." },
                  ],
                },
                {
                  id: 'consistency-models', title: 'Strong vs eventual consistency',
                  blocks: [
                    { type: 'text', body: "Strong consistency can make a read observe the latest completed write. Eventually consistent replicas converge after updates stop and communication resumes. Convergence alone gives no fixed freshness deadline." },
                    { type: 'example', title: 'In practice', body: "A product view counter can tolerate delay. Checking whether an order already consumed a one-time voucher needs a constraint at the authority that accepts the write." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'scaling-databases-quiz', questions: [
            {
              id: 'replication-lag', type: 'mc', prompt: "A just-paid order looks pending on a replica. What can deliver read-your-writes?",
              options: ["Read from the primary for confirmation", "Increase the cache TTL", "Add an unrelated secondary index"], answer: 0,
              explanation: "Asynchronous replicas can lag the acknowledged write.",
              review: { lessonId: 'replication', screenId: 'replication-lag', title: "Replication lag and stale reads" },
            },
            {
              id: 'partition-keys', type: 'mc', prompt: "All orders for one busy tenant share a shard. What limit might remain after adding shards?",
              options: ["All tenant-local queries become global", "The cluster can no longer accept reads", "That tenant can saturate its own shard"], answer: 2,
              explanation: "Keeping a tenant together concentrates its load on one shard.",
              review: { lessonId: 'sharding', screenId: 'partition-keys', title: "The partition key decides everything" },
            },
          ] },
        },
        {
          id: 'beyond-oltp',
          title: 'Beyond the primary database',
          lessons: [
            {
              id: 'oltp-vs-olap', title: 'OLTP vs analytical engines', minutes: 5,
              screens: [
                // src: https://duckdb.org/why_duckdb ; https://cloud.google.com/bigquery/docs/introduction
                // anchor: duckdb + BigQuery/Snowflake/Databricks connectors via SQLAlchemy dialects
                {
                  id: 'row-vs-column', title: 'Row stores vs column stores',
                  blocks: [
                    { type: 'text', body: "Transactional workloads touch a few complete records. Analytical scans often aggregate a few columns across millions of rows. Storage layout and isolation of workloads affect CPU, I/O and customer-facing latency." },
                    { type: 'example', title: 'In practice', body: "Keep an individual checkout transaction on PostgreSQL. Copy sales facts into a column-oriented store for a year-long revenue report that scans dates, currency and totals." },
                  ],
                },
                // src: https://arrow.apache.org/docs/python/
                {
                  id: 'arrow-interchange', title: 'Moving columns with Arrow',
                  blocks: [
                    { type: 'text', body: "Apache Arrow describes typed columnar buffers that compatible systems can share. This can avoid per-row object conversion and sometimes allow zero-copy reads. Serialization, transforms and process boundaries can still cost time." },
                    { type: 'example', title: 'In practice', body: "A reporting worker sends record batches to an analytical engine. Measure transfer and conversion separately from query time to see whether changing the interchange format helped." },
                  ],
                },
              ],
            },
            {
              id: 'nosql-families', title: 'NoSQL families', minutes: 5,
              screens: [
                // src: https://martinfowler.com/bliki/NosqlDefinition.html
                {
                  id: 'key-value', title: 'Key-value (Redis)',
                  blocks: [
                    { type: 'text', body: "Key-value storage fits direct lookups with a known key. Design keys, expiration and memory limits around how values are read. Plan what should happen when an entry is evicted." },
                    { type: 'example', title: 'In practice', body: "Cache a report by shop, report ID and version. The authoritative database can rebuild an evicted entry. A cache entry alone is a poor receipt for a completed payment." },
                  ],
                },
                {
                  id: 'document-wide-column-graph', title: 'Document, wide-column, graph',
                  blocks: [
                    { type: 'text', body: "A document groups fields usually read together. Wide-column stores organize access around partition and clustering keys. A graph emphasizes traversing relationships. Pick the expensive query first." },
                    { type: 'example', title: 'In practice', body: "A catalog page can load one product document. An activity feed can read a user and time bucket. A recommendation query following several relationship hops may suit a graph." },
                  ],
                },
              ],
            },
            {
              id: 'search', title: 'Search & vector search', minutes: 5,
              screens: [
                // viz: build an inverted index from 3 docs, run a query
                {
                  id: 'inverted-index', title: 'The inverted index',
                  blocks: [
                    { type: 'text', body: "An inverted index maps terms to matching documents. Tokenization and normalization affect what terms match. Ranking then orders candidates for the query." },
                    { type: 'example', title: 'In practice', body: "Searching for an exact product code benefits from a normalized keyword field. An ordinary prose analyzer could split the code and return loosely related results." },
                  ],
                },
                // src: https://github.com/pgvector/pgvector#readme
                // anchor: schema.prisma vector / halfvec columns (pgvector)
                {
                  id: 'pgvector', title: 'Vector search inside Postgres',
                  blocks: [
                    { type: 'text', body: "Vector search ranks embeddings by a distance measure. Match the measure to the embedding model, keep versions consistent and evaluate recall on realistic queries. Approximate indexes trade exactness for faster retrieval." },
                    { type: 'example', title: 'In practice', body: "A buyer searches for a warm coat without using a catalog term. Compare semantic results with keyword results and apply the shop’s visibility rules before returning any products." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'beyond-oltp-quiz', questions: [
            {
              id: 'row-vs-column', type: 'mc', prompt: "Which workload is a good candidate for a column-oriented analytics store?",
              options: ["Updating one checkout row", "Summing a few fields across a year of orders", "Checking one order ID"], answer: 1,
              explanation: "Columnar storage suits scanning a subset of fields over many records.",
              review: { lessonId: 'oltp-vs-olap', screenId: 'row-vs-column', title: "Row stores vs column stores" },
            },
            {
              id: 'inverted-index', type: 'mc', prompt: "A support agent searches for an exact product code. What should you index?",
              options: ["A normalized keyword field", "Only a semantic embedding", "Only the inventory quantity"], answer: 0,
              explanation: "Keeping the code as a searchable term preserves exact lookup.",
              review: { lessonId: 'search', screenId: 'inverted-index', title: "The inverted index" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 9: Architecture, Async Work & Messaging
    // roadmap: architectural-patterns (monolith, microservices, soa, serverless,
    //          service-mesh), message-brokers (rabbitmq, kafka), integration-patterns,
    //          containerization, learn-about-web-servers, real-time-data
    //          (websockets, server-sent-events, long--short-polling)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'architecture',
      title: 'Architecture & Async Work',
      prereqs: ['apis', 'testing-delivery'],
      sections: [
        {
          id: 'architectural-patterns',
          title: 'Architectural patterns',
          lessons: [
            {
              id: 'modular-monolith', title: 'Monoliths, modules & services', minutes: 6,
              screens: [
                // src: https://martinfowler.com/bliki/MonolithFirst.html ; https://martinfowler.com/articles/microservices.html
                // anchor: one deployable split into routers/modules; separate entrypoints only where runtime needs differ
                {
                  id: 'modular-monolith', title: 'A monolith with module boundaries',
                  blocks: [
                    { type: 'text', body: "Modules can own behavior and expose small interfaces while sharing one process and database. A single deployment makes local transactions and debugging simpler." },
                    { type: 'example', title: 'In practice', body: "Keep checkout, catalog and fulfillment as modules. Checkout requests a reservation through inventory’s interface so stock rules have one owner." },
                  ],
                },
                // anchor: main_restate.py (orchestrated workers) and modal_*.py (GPU/serverless) as separate deployments
                {
                  id: 'split-by-runtime', title: 'Split when runtime needs differ',
                  blocks: [
                    { type: 'text', body: "Extract a service when independent scaling, release cadence, ownership or failure isolation justifies network and operational costs. Measure the pressure first." },
                    { type: 'example', title: 'In practice', body: "CPU-heavy receipt rendering delays interactive requests. A separately scaled worker can isolate that workload while the rest of checkout remains one service." },
                  ],
                },
              ],
            },
            {
              id: 'serverless-containers', title: 'Containers & serverless', minutes: 5,
              screens: [
                // src: https://cloud.google.com/run/docs/overview/what-is-cloud-run ; https://modal.com/docs/guide
                {
                  id: 'scale-to-zero', title: 'Scale to zero, pay for cold starts',
                  blocks: [
                    { type: 'text', body: "Serverless runtimes can reduce idle compute. The first request after idle may wait for instance startup and dependency initialization. Scaling limits and downstream pool sizes still matter." },
                    { type: 'example', title: 'In practice', body: "A nightly report can tolerate cold starts. For interactive checkout, measure tail latency after idle and compare minimum-instance cost with the latency objective." },
                  ],
                },
                // src: https://www.uvicorn.org/deployment/
                {
                  id: 'asgi-servers', title: 'ASGI servers behind a load balancer',
                  blocks: [
                    { type: 'text', body: "An ASGI server accepts connections and runs the application. A load balancer distributes requests across healthy instances. Each process owns its own memory and resource pools." },
                    { type: 'example', title: 'In practice', body: "Six instances with four processes and a pool limit of ten can collectively open 240 database connections. Size pools against the database budget before increasing workers." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'architectural-patterns-quiz', questions: [
            {
              id: 'split-by-runtime', type: 'mc', prompt: "PDF generation saturates CPU and delays checkout. Which change targets that pressure?",
              options: ["Split every module into a service immediately", "Increase every request timeout", "Move rendering to independently scaled workers"], answer: 2,
              explanation: "Isolating the measured workload protects the interactive process.",
              review: { lessonId: 'modular-monolith', screenId: 'split-by-runtime', title: "Split when runtime needs differ" },
            },
            {
              id: 'asgi-servers', type: 'mc', prompt: "Six instances each have four processes with pools of ten. What is the potential connection count?",
              options: ["60", "240", "24"], answer: 1,
              explanation: "Each process has its own pool, so the upper bound is 6 × 4 × 10.",
              review: { lessonId: 'serverless-containers', screenId: 'asgi-servers', title: "ASGI servers behind a load balancer" },
            },
          ] },
        },
        {
          id: 'async-work',
          title: 'Background work & messaging',
          lessons: [
            {
              id: 'background-jobs', title: 'Moving work off the request', minutes: 6,
              screens: [
                // src: https://cloud.google.com/tasks/docs/dual-overview
                // anchor: lib/jobs/cloud_tasks.py, lib/jobs/run_scheduled_jobs.py
                {
                  id: 'task-queues', title: 'Task queues and scheduled jobs',
                  blocks: [
                    { type: 'text', body: "A queue decouples accepting a request from completing it. Persist the job before acknowledging acceptance. Workers claim work, update progress and acknowledge according to the broker’s delivery rules." },
                    { type: 'example', title: 'In practice', body: "Return a job ID for a large report. The client can check status while a worker generates the file. Deduplicate by job ID if delivery repeats." },
                  ],
                },
                // src: https://docs.python.org/3/library/asyncio-sync.html#semaphore
                // anchor: lib/async_pool_manager.py — semaphore-bounded fire-and-forget pool
                {
                  id: 'bounded-concurrency', title: 'Bound how much runs at once',
                  blocks: [
                    { type: 'text', body: 'Starting a task for every job looks free until 500 of them open 500 DB connections. A semaphore caps how many run at once. Catch errors inside each job so one failure cannot crash the pool.' },
                    // verified
                    { type: 'code', lang: 'python', body: 'import asyncio, logging\n\nlog = logging.getLogger(__name__)\nsem = asyncio.Semaphore(8)              # at most 8 jobs in flight\n\nasync def run_throttled(job, *args) -> None:\n    async with sem:\n        try:\n            await job(*args)\n        except Exception:\n            log.exception("job %s failed", job.__name__)  # isolate failures\n\nasync def run_all(jobs: list) -> None:\n    await asyncio.gather(*(run_throttled(j) for j in jobs))' },
                  ],
                },
              ],
            },
            {
              id: 'durable-execution', title: 'Durable workflows', minutes: 6,
              screens: [
                // src: https://docs.restate.dev/concepts/durable_execution
                // anchor: main_restate.py — workers registered with an orchestrator, deployed separately
                // viz: multi-step workflow; kill the worker mid-step, watch it resume from the journal
                {
                  id: 'crash-mid-workflow', title: 'What if the worker dies mid-way?',
                  blocks: [
                    { type: 'text', body: "A worker can crash after an external side effect but before saving progress. Retrying from the beginning can repeat the effect. Design identities and recovery behavior for each step." },
                    { type: 'example', title: 'In practice', body: "If label creation times out, retry with the same provider-supported idempotency key or reconcile the original label before buying another." },
                  ],
                },
                {
                  id: 'journaled-steps', title: 'Journaled steps resume, not restart',
                  blocks: [
                    { type: 'text', body: "A durable workflow records completed step results and uses them on recovery. External services still need idempotent operations because a crash can occur before a result reaches the journal." },
                    { type: 'example', title: 'In practice', body: "After a restart, reuse the recorded inventory reservation and resume the shipping step. Pass a stable reservation or shipment ID to external calls." },
                  ],
                },
              ],
            },
            {
              id: 'messaging', title: 'Brokers, pub/sub & the outbox', minutes: 7,
              screens: [
                // src: https://kafka.apache.org/documentation/#intro_concepts_and_terms ; https://www.rabbitmq.com/tutorials/amqp-concepts
                // viz: producer → queue vs producer → partitioned log, consumer offsets moving
                {
                  id: 'queue-vs-log', title: 'Queues vs logs',
                  blocks: [
                    { type: 'text', body: "A work queue usually distributes a job to one worker per delivery. A retained log lets consumer groups track positions and replay events while retained. Both require a policy for duplicate processing." },
                    { type: 'example', title: 'In practice', body: "PDF generation needs one completed file per job. Order history may feed analytics and notifications independently, with each consumer advancing its own position." },
                  ],
                },
                // src: https://redis.io/docs/latest/develop/interact/pubsub/
                // anchor: lib/redis_message_bus.py — fan out events to every app instance
                {
                  id: 'pubsub-across-instances', title: 'Pub/sub reaches every instance',
                  blocks: [
                    { type: 'text', body: "A shared pub/sub channel reaches subscribers on different instances. A transient channel can lose messages while a subscriber is disconnected. Pair notifications with durable state when users must catch up." },
                    { type: 'example', title: 'In practice', body: "The worker saves a report’s completed status, then emits a notification. A reconnecting dashboard reads the durable status even if it missed the notification." },
                  ],
                },
                // src: https://microservices.io/patterns/data/transactional-outbox.html
                // anchor: migrations/*_create_*_outbox — outbox row written in the same tx, relayed later
                {
                  id: 'transactional-outbox', title: 'The transactional outbox',
                  blocks: [
                    { type: 'text', body: 'Writing to the DB and then publishing an event can fail between the two steps. Instead, insert the event into an outbox table in the same transaction as the change. A relay reads the outbox and publishes. The event exists exactly when the change does.' },
                    { type: 'code', lang: 'sql', body: 'CREATE TABLE events_outbox (\n  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  tenant_id  UUID NOT NULL,\n  kind       TEXT NOT NULL,\n  payload    JSONB NOT NULL DEFAULT \'{}\',\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n-- the relay reads oldest-first per tenant\nCREATE INDEX events_outbox_tenant_created_idx\n  ON events_outbox (tenant_id, created_at, id);' },
                    { type: 'callout', body: 'An outbox gives at-least-once delivery, so consumers must be idempotent.' },
                    { type: "reading-link", title: "Microservices Patterns · Transactional outbox", href: "https://microservices.io/patterns/data/transactional-outbox.html" },
                  ],
                },
              ],
            },
            {
              id: 'real-time', title: 'Streaming to clients', minutes: 5,
              screens: [
                // compare: polling / long polling / SSE / WebSockets
                {
                  id: 'polling-to-push', title: 'From polling to push',
                  blocks: [
                    { type: 'text', body: "Polling is simple and works without long-lived connections. Server-sent events fit one-way progress updates. WebSockets support two-way messages. Consider reconnects and the cost of idle connections." },
                    { type: 'example', title: 'In practice', body: "At 1,000 clients polling every five seconds, the API receives about 200 status reads per second even when progress is unchanged. A stream can send updates only when progress changes." },
                  ],
                },
                // src: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
                // anchor: lib/dashboarding/thread_stream.py — EventSourceResponse streams progress
                {
                  id: 'sse-in-fastapi', title: 'Server-sent events in FastAPI',
                  blocks: [
                    { type: 'code', lang: 'python', body: 'from sse_starlette.sse import EventSourceResponse\n\n@app.get("/jobs/{job_id}/events")\nasync def job_events(job_id: str):\n    async def stream():\n        async for update in watch_job(job_id):\n            yield {"event": "progress", "data": update.model_dump_json()}\n    return EventSourceResponse(stream())' },
                    { type: 'text', body: 'SSE is one-way, server to client, over plain HTTP, and browsers reconnect automatically. That fits progress updates and token streaming. Use WebSockets only when the client must also send a stream of messages back.' },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'async-work-quiz', questions: [
            {
              id: 'transactional-outbox', type: 'mc', prompt: "How do you keep an order commit and the intent to publish its event together?",
              options: ["Write the order and outbox row in one transaction", "Publish then hope the commit succeeds", "Send the event only from the browser"], answer: 0,
              explanation: "The transaction preserves both records and an idempotent consumer handles repeat delivery.",
              review: { lessonId: 'messaging', screenId: 'transactional-outbox', title: "The transactional outbox" },
            },
            {
              id: 'crash-mid-workflow', type: 'mc', prompt: "A worker lost its response after requesting a shipping label. What should it do next?",
              options: ["Always buy a second label", "Assume no effect occurred", "Reconcile or retry under the same supported idempotency key"], answer: 2,
              explanation: "The remote effect may have completed before the response was lost.",
              review: { lessonId: 'durable-execution', screenId: 'crash-mid-workflow', title: "What if the worker dies mid-way?" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 10: Scale & Reliability
    // roadmap: building-for-scale, graceful-degradation, throttling, backpressure,
    //          loadshifting, circuit-breaker, failure-modes, observability,
    //          instrumentation, monitoring, telemetry, profiling-performance
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'scale-reliability',
      title: 'Scale & Reliability',
      prereqs: ['scaling-data', 'architecture'],
      sections: [
        {
          id: 'resilience',
          title: 'Mitigation strategies',
          lessons: [
            {
              id: 'retries', title: 'Timeouts & retries', minutes: 5,
              screens: [
                // src: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
                // anchor: lib/sheet_interaction/gsheets_async.py — @backoff.on_exception(backoff.expo, ..., max_tries=3)
                {
                  id: 'retry-transient-only', title: 'Retry only what is transient',
                  blocks: [
                    // verified (against a stub upstream)
                    { type: 'code', lang: 'python', body: 'import aiohttp, backoff\n\nclass Transient(Exception): ...\n\n@backoff.on_exception(backoff.expo, Transient, max_tries=3)  # full jitter by default\nasync def fetch(session: aiohttp.ClientSession, url: str) -> dict:\n    async with session.get(url) as resp:\n        if resp.status in (429, 502, 503, 504):\n            raise Transient(resp.status)   # worth retrying\n        resp.raise_for_status()            # other errors: fail fast\n        return await resp.json()' },
                    { type: 'callout', body: 'A retry multiplies load on a struggling dependency. Cap attempts, back off exponentially, and add jitter so clients do not retry at the same moment.' },
                  ],
                },
                // anchor: app_lifespan.py — explicit client timeout instead of library default
                {
                  id: 'always-set-timeouts', title: 'Every network call needs a timeout',
                  blocks: [
                    { type: 'text', body: "Bound how long an operation can consume a worker or connection. Derive per-attempt timeouts, retries and backoff from the caller’s overall deadline. Retrying a write also requires a safe repeat strategy." },
                    { type: 'example', title: 'In practice', body: "With a two-second request budget, three one-second attempts already exceed it before backoff. Stop retries when the remaining budget cannot accommodate another attempt." },
                  ],
                },
              ],
            },
            {
              id: 'degradation', title: 'Circuit breakers & graceful degradation', minutes: 5,
              screens: [
                // src: https://martinfowler.com/bliki/CircuitBreaker.html
                // viz: breaker state machine closed → open → half-open with live request stream
                {
                  id: 'circuit-breaker', title: 'Stop calling what is down',
                  blocks: [
                    { type: 'text', body: "A breaker observes failures, opens to shed calls, then allows limited probes after a cooldown. A successful probe can restore traffic. Set thresholds with enough samples to avoid flapping." },
                    { type: 'example', title: 'In practice', body: "When a recommendation provider stalls, stop tying up all request slots on repeated calls. Serve the product page and let a small number of later probes test recovery." },
                    { type: 'simulation', id: 'breaker', title: 'Simulation · Trip a circuit breaker and probe recovery' },
                  ],
                },
                // anchor: lib/cache + lib/redis_message_bus.py — both degrade to local/no-op without Redis
                {
                  id: 'optional-dependencies', title: 'Optional dependencies degrade, not crash',
                  blocks: [
                    { type: 'text', body: "Classify dependencies by what the operation promises. A missing optional service can reduce functionality. A missing authority for a required action must produce an explicit failure or pending state." },
                    { type: 'example', title: 'In practice', body: "An unavailable recommendation service can hide a carousel. An unavailable payment service must leave the order pending rather than label it paid." },
                  ],
                },
              ],
            },
            {
              id: 'load-control', title: 'Throttling & backpressure', minutes: 5,
              screens: [
                // viz: token-bucket limiter — burst requests, watch tokens drain/refill
                {
                  id: 'rate-limiting', title: 'Rate limiting with a token bucket',
                  blocks: [
                    { type: 'text', body: "A token bucket refills at a set rate up to a fixed capacity. Each admitted request consumes tokens. Capacity controls the permitted burst and refill rate controls sustained traffic." },
                    { type: 'example', title: 'In practice', body: "A full bucket of 20 tokens can admit 20 unit-cost requests immediately. At five tokens per second, one second later it can admit five more if no requests intervened." },
                    { type: 'simulation', id: 'rate-limiting', title: 'Open the rate limiter simulation · Send requests, trigger a 429 and refill the bucket' },
                  ],
                },
                // anchor: lib/async_pool_manager.py semaphore (bounded queue = backpressure)
                {
                  id: 'backpressure', title: 'Backpressure slows the producer',
                  blocks: [
                    { type: 'text', body: "When consumers cannot keep up, bound pending work and slow or reject producers. Monitor queue age and depth. Adding a queue buys time but cannot fix a sustained gap in processing rate." },
                    { type: 'example', title: 'In practice', body: "At 120 jobs per minute and capacity of 90, the backlog grows by 30 per minute. After ten minutes there are 300 waiting jobs. Try the worker controls below to find a stable configuration." },
                    { type: 'queue-capacity' },
                    { type: 'simulation', id: 'queues', title: 'Simulation · Fill a queue and observe backpressure' },
                  ],
                },
                // anchor: lib/jobs/run_scheduled_jobs.py — heavy work moved to scheduled jobs
                {
                  id: 'load-shifting', title: 'Shift work off the peak',
                  blocks: [
                    { type: 'text', body: "Move flexible work into low-demand windows and smooth scheduled bursts. Check the completion deadline and downstream capacity before rescheduling." },
                    { type: 'example', title: 'In practice', body: "Spread daily exports across 30 minutes instead of starting every shop at midnight. Track the oldest pending job so smoothing does not hide starvation." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'resilience-quiz', questions: [
            {
              id: 'backpressure', type: 'mc', prompt: "120 jobs arrive each minute and workers finish 90. What is the backlog after ten minutes from empty?",
              options: ["30 jobs", "300 jobs", "1,200 jobs"], answer: 1,
              explanation: "The gap is 30 per minute, so ten minutes adds 300.",
              review: { lessonId: 'load-control', screenId: 'backpressure', title: "Backpressure slows the producer" },
            },
            {
              id: 'optional-dependencies', type: 'mc', prompt: "The payment authority is unavailable. Which state should checkout show?",
              options: ["Pending or explicitly failed according to what is known", "Paid because the rest of the page works", "Refunded immediately"], answer: 0,
              explanation: "An optional component may disappear, but payment confirmation requires authoritative evidence.",
              review: { lessonId: 'degradation', screenId: 'optional-dependencies', title: "Optional dependencies degrade, not crash" },
            },
          ] },
        },
        {
          id: 'observability',
          title: 'Observability',
          lessons: [
            {
              id: 'structured-logs', title: 'Structured logs', minutes: 4,
              screens: [
                // src: https://www.structlog.org/en/stable/why.html
                // anchor: app_lifespan.py — JSON renderer in prod, console renderer in dev
                {
                  id: 'logs-as-events', title: 'Logs are events, not sentences',
                  blocks: [
                    { type: 'text', body: "Emit structured events with stable field names for filtering and correlation. Include a request or trace ID and a meaningful outcome. Redact sensitive data and bound payload size." },
                    { type: 'example', title: 'In practice', body: "Record event=checkout.completed with duration_ms and a trace ID. Counting by outcome now works across releases without parsing changing message text." },
                  ],
                },
              ],
            },
            {
              id: 'tracing', title: 'Traces & metrics with OpenTelemetry', minutes: 6,
              screens: [
                // src: https://opentelemetry.io/docs/concepts/signals/
                {
                  id: 'three-signals', title: 'Logs, metrics, traces',
                  blocks: [
                    { type: 'text', body: "Metrics identify a change in aggregate behavior, traces show where one request spent time, and logs describe discrete events. A shared trace ID connects the evidence." },
                    { type: 'example', title: 'In practice', body: "Checkout p95 rises while error rate stays flat. Inspect slow traces, find the database span, and use the corresponding log events to identify a query pattern." },
                    { type: "reading-link", title: "OpenTelemetry · Signals", href: "https://opentelemetry.io/docs/concepts/signals/" },
                  ],
                },
                // src: https://opentelemetry.io/docs/languages/python/instrumentation/
                // anchor: lib/observability/otel_provider.py + FastAPI/SQLAlchemy/httpx instrumentors
                // viz: trace waterfall across API → DB → upstream HTTP; find the slow span
                {
                  id: 'auto-and-manual-spans', title: 'Auto spans plus your own',
                  blocks: [
                    { type: 'code', lang: 'python', body: 'from opentelemetry import trace\nfrom opentelemetry.instrumentation.fastapi import FastAPIInstrumentor\n\nFastAPIInstrumentor.instrument_app(app)  # one span per request, free\ntracer = trace.get_tracer(__name__)\n\nasync def build_report(report_id: str):\n    with tracer.start_as_current_span("build_report") as span:\n        span.set_attribute("report.id", report_id)\n        rows = await fetch_rows(report_id)  # DB/HTTP spans nest underneath\n        return render(rows)' },
                  ],
                },
                // anchor: main.py vs main_restate.py — distinct service.name per entrypoint
                {
                  id: 'service-names', title: 'Name each process separately',
                  blocks: [
                    { type: 'text', body: "Assign stable service names to distinct roles and propagate tracing context between them. Keep high-cardinality identifiers such as order IDs out of metric labels." },
                    { type: 'example', title: 'In practice', body: "The API acknowledges jobs quickly but the export worker takes minutes. Distinct service names reveal which part of the operation missed its objective." },
                  ],
                },
              ],
            },
            {
              id: 'monitoring', title: 'Monitoring & alerting', minutes: 5,
              screens: [
                // src: https://sre.google/sre-book/monitoring-distributed-systems/
                {
                  id: 'golden-signals', title: 'The four golden signals',
                  blocks: [
                    { type: 'text', body: "Track latency, traffic, errors and saturation together. Measure successful and failed requests separately when fast failures could hide slow successes." },
                    { type: 'example', title: 'In practice', body: "Orders per second stay flat, p99 rises and the connection pool fills. Inspect queue time for a connection before increasing the API replica count." },
                    { type: "reading-link", title: "Google SRE · Monitoring distributed systems", href: "https://sre.google/sre-book/monitoring-distributed-systems/" },
                  ],
                },
                // src: https://sre.google/workbook/alerting-on-slos/
                // anchor: terraform/alerts.ts
                {
                  id: 'alerts-as-code', title: 'Alerts defined as code',
                  blocks: [
                    { type: 'text', body: "Page on an actionable symptom with a defined owner. An SLO describes the desired outcome and error-budget burn measures how quickly allowable failure is being consumed." },
                    { type: 'example', title: 'In practice', body: "For a 99.9% success objective, a sustained 1% failure rate spends the budget about ten times as fast as allowed. Evaluate the window and traffic volume before paging." },
                  ],
                },
              ],
            },
            {
              id: 'profiling', title: 'Profiling', minutes: 4,
              screens: [
                // src: https://docs.python.org/3/library/profile.html ; https://pympler.readthedocs.io/
                // anchor: pympler dependency (memory) + test/benchmark_*.py
                {
                  id: 'cpu-and-memory', title: 'CPU time vs memory growth',
                  blocks: [
                    { type: 'text', body: "CPU profiling samples where execution time goes. Memory profiling tracks allocations and retained objects. Establish a repeatable workload and compare before and after the change." },
                    { type: 'example', title: 'In practice', body: "If memory grows with each export and never falls after jobs finish, inspect retained report buffers. If memory stays stable but throughput falls, sample CPU during the slow run." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'observability-quiz', questions: [
            {
              id: 'three-signals', type: 'mc', prompt: "Which signal helps locate the slow dependency within one checkout request?",
              options: ["The number of deployed services", "An hourly signup total", "A trace with timed spans"], answer: 2,
              explanation: "Spans show timing across the operations involved in a request.",
              review: { lessonId: 'tracing', screenId: 'three-signals', title: "Logs, metrics, traces" },
            },
            {
              id: 'alerts-as-code', type: 'mc', prompt: "A service targets 99.9% success. What does a sustained 1% error rate imply?",
              options: ["Exactly the target error rate", "About ten times the permitted error rate", "A guaranteed database failure"], answer: 1,
              explanation: "The allowed error fraction is 0.1%. A 1% failure rate consumes it ten times as fast.",
              review: { lessonId: 'monitoring', screenId: 'alerts-as-code', title: "Alerts defined as code" },
            },
          ] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 11: AI in the Backend
    // roadmap: how-llms-work, ai-assisted-coding, applications (openai, anthropic, gemini,
    //          function-calling, structured-outputs, streaming, embeddings, vectors,
    //          rags, agents, mcp, prompting-techniques)
    // Overlaps the AI Engineering subject: link to it rather than duplicate.
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'ai-backend',
      title: 'AI in the Backend',
      prereqs: ['apis', 'architecture'],
      sections: [
        {
          id: 'llm-integration',
          title: 'Integrating LLMs',
          lessons: [
            {
              id: 'provider-abstraction', title: 'One interface, many providers', minutes: 5,
              screens: [
                // src: https://docs.litellm.ai/docs/ ; https://ai.pydantic.dev/
                // anchor: litellm + pydantic-ai dependencies
                {
                  id: 'gateway', title: 'A gateway over model providers',
                  blocks: [
                    { type: 'text', body: "A provider adapter translates an application request into a model-specific request. Give callers consistent result, cancellation and error semantics while exposing capabilities that differ." },
                    { type: 'example', title: 'In practice', body: "A summarizer asks for a typed result and a deadline. If a fallback model lacks the required output mode, return a capability error or use a separately tested fallback path." },
                  ],
                },
                {
                  id: 'typed-outputs', title: 'Validated, typed model outputs',
                  blocks: [
                    { type: 'text', body: "Validate model output against a schema before storing it. Structural validation catches missing fields and invalid types. Domain validation checks meaning, permissions and references against application data." },
                    { type: 'example', title: 'In practice', body: "A response with order_id and status may pass type checks while naming an order outside the caller’s shop. Verify ownership and allowed state transitions before acting." },
                    { type: "code", lang: "python", body: "from typing import Literal\nfrom pydantic import BaseModel, ConfigDict\n\nclass OrderSuggestion(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\")\n    order_id: int\n    suggested_status: Literal[\"review\", \"hold\"]\n\nsuggestion = OrderSuggestion.model_validate_json(model_text)\n# Next: authorize this order and verify the transition before any write." },
                  ],
                },
              ],
            },
            {
              id: 'tokens-and-cost', title: 'Tokens, limits & cost', minutes: 4,
              screens: [
                // src: https://github.com/openai/tiktoken
                // anchor: tiktoken dependency — count before you send
                {
                  id: 'count-before-send', title: 'Count tokens before sending',
                  blocks: [
                    { type: 'text', body: "Budget for input, retrieved context, tool results and the expected output. Tokenization and prices vary by model. Track measured usage separately from estimates and bound retries." },
                    { type: 'example', title: 'In practice', body: "With a hypothetical 8,000-token context and 1,500 reserved for output, a 7,000-token prompt is too large. Remove lower-priority retrieved passages while preserving the question and required instructions." },
                  ],
                },
              ],
            },
            {
              id: 'mcp-servers', title: 'Exposing your backend over MCP', minutes: 5,
              screens: [
                // src: https://modelcontextprotocol.io/specification
                // anchor: modal_main_mcp.py, lib/mcp/
                {
                  id: 'tools-for-agents', title: 'Your API as tools for agents',
                  blocks: [
                    { type: 'text', body: "An MCP tool exposes a named operation and input schema to a compatible client. Implement validation and authorization at the server boundary and return a result the model can interpret." },
                    { type: 'example', title: 'In practice', body: "Define get_order_status with an order ID. Derive shop identity from the authenticated session, scope the query to that shop and return a small status object. Test missing, inaccessible and valid orders." },
                    { type: "reading-link", title: "Model Context Protocol · Specification", href: "https://modelcontextprotocol.io/specification" },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'llm-integration-quiz', questions: [
            {
              id: 'typed-outputs', type: 'mc', prompt: "A model returns valid JSON naming another shop’s order. What check is still required?",
              options: ["Verify ownership and the allowed operation", "Only validate the JSON again", "Raise the token limit"], answer: 0,
              explanation: "Schema validity says nothing about permission to access the referenced order.",
              review: { lessonId: 'provider-abstraction', screenId: 'typed-outputs', title: "Validated, typed model outputs" },
            },
            {
              id: 'count-before-send', type: 'mc', prompt: "An 8,000-token context reserves 1,500 for output. What approximate input budget remains?",
              options: ["8,000 tokens plus instructions", "1,500 tokens", "6,500 tokens including instructions and tool context"], answer: 2,
              explanation: "Input and reserved output must fit the same context budget in this example.",
              review: { lessonId: 'tokens-and-cost', screenId: 'count-before-send', title: "Count tokens before sending" },
            },
          ] },
        },
      ],
    },
  ],
}

export const backendEngineering = introduce(withPractice(backendEngineeringBase, backendEngineeringCases), backendEngineeringOpening, backendEngineeringProject)
