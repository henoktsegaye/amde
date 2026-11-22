import type { Subject } from './content'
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
// Status: screens with `blocks: []` still need writing. Code blocks marked
// `// verified` were run against the repo's uv env. Code blocks without it are untested.
// Quizzes are stubs.

export const backendEngineering: Subject = {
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
                { id: 'packets-and-routing', title: 'Packets find their own way', blocks: [] },
                // src: RFC 9293 §3.5
                // viz: TCP three-way handshake sequence diagram with state labels
                { id: 'tcp-handshake', title: 'TCP opens a reliable connection', blocks: [] },
              ],
            },
            {
              id: 'dns', title: 'DNS & domain names', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name
                { id: 'domain-anatomy', title: 'Reading a domain name', blocks: [] },
                // src: RFC 1034 §5 ; https://jvns.ca
                // viz: step-through resolution: stub → resolver → root → TLD → authoritative
                { id: 'dns-resolution', title: 'How a name becomes an IP', blocks: [] },
              ],
            },
            {
              id: 'hosting-and-browsers', title: 'Hosting & browsers', minutes: 4,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
                { id: 'url-to-page', title: 'From URL to rendered page', blocks: [] },
                // anchor: Dockerfile + terraform/ (containers on a managed runtime)
                { id: 'what-hosting-is', title: 'Containers on a managed runtime', blocks: [] },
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
                { id: 'message-anatomy', title: 'Anatomy of an HTTP message', blocks: [] },
                // src: RFC 9110 §9.2
                { id: 'methods-semantics', title: 'Safe and idempotent methods', blocks: [] },
                // src: RFC 9110 §15
                { id: 'status-codes', title: 'Status code classes', blocks: [] },
              ],
            },
            {
              id: 'https-tls', title: 'HTTPS & TLS', minutes: 6,
              screens: [
                // src: RFC 8446 §2 ; https://howhttps.works
                // viz: TLS 1.3 handshake
                { id: 'tls-handshake', title: 'The TLS 1.3 handshake', blocks: [] },
                { id: 'certificates-chain', title: 'Certificates and trust chains', blocks: [] },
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
      title: 'Relational Databases',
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
                { id: 'keys', title: 'Primary and foreign keys', blocks: [] },
                { id: 'tenant-scoped-unique', title: 'Uniqueness scoped to a tenant', blocks: [] },
              ],
            },
            {
              id: 'querying', title: 'Querying with SQL', minutes: 6,
              screens: [
                // src: https://www.postgresql.org/docs/current/queries-table-expressions.html
                // viz: SQL JOIN types — two tables, highlight matched rows per join type
                { id: 'joins', title: 'Joins combine tables', blocks: [] },
                { id: 'aggregates', title: 'GROUP BY and aggregates', blocks: [] },
              ],
            },
            {
              id: 'normalization', title: 'Normalization', minutes: 5,
              screens: [
                { id: 'update-anomalies', title: 'Duplication causes anomalies', blocks: [] },
                // src: https://www.postgresql.org/docs/current/datatype-json.html
                { id: 'jsonb-escape-hatch', title: 'When JSONB is the right column', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'sql-basics-quiz', questions: [] },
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
                { id: 'all-or-nothing', title: 'All of it or none of it', blocks: [] },
                // src: https://www.postgresql.org/docs/current/transaction-iso.html
                // viz: two concurrent transactions; toggle isolation level, watch anomalies
                { id: 'isolation-levels', title: 'Isolation levels and anomalies', blocks: [] },
                // src: https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS
                // anchor: app_lifespan.py (client timeout raised for advisory locks)
                { id: 'advisory-locks', title: 'Advisory locks coordinate workers', blocks: [] },
              ],
            },
            {
              id: 'indexes', title: 'Indexes', minutes: 6,
              screens: [
                // src: https://www.postgresql.org/docs/current/indexes-multicolumn.html
                // viz: B-tree lookup vs sequential scan with a row-read counter
                { id: 'btree-lookup', title: 'A B-tree skips most rows', blocks: [] },
                // anchor: migrations/*_create_*_outbox/migration.sql — (tenant_id, created_at, id) index
                {
                  id: 'composite-index-order', title: 'Column order in a composite index',
                  blocks: [
                    { type: 'text', body: 'A multicolumn B-tree is sorted by its first column, then the second, and so on. It serves equality on the leading columns plus a range or ORDER BY on the next one. Put the column you always filter on first.' },
                    { type: 'code', lang: 'sql', body: '-- serves: WHERE tenant_id = $1 ORDER BY created_at, id LIMIT 100\nCREATE INDEX events_tenant_created_idx\n  ON events (tenant_id, created_at, id);\n\n-- does NOT help: WHERE created_at > now() - interval \'1 day\'\n-- (tenant_id is unconstrained, so the leading column is skipped)' },
                  ],
                },
                // src: https://www.postgresql.org/docs/current/using-explain.html
                { id: 'explain', title: 'Read the plan with EXPLAIN', blocks: [] },
              ],
            },
            {
              id: 'orms-n-plus-one', title: 'ORMs & the N+1 problem', minutes: 5,
              screens: [
                // src: https://prisma-client-py.readthedocs.io/en/stable/reference/operations/#including-relations
                // anchor: schema.prisma + Prisma client usage; SQLAlchemy for external warehouses
                { id: 'what-orms-do', title: 'Typed queries over your schema', blocks: [] },
                // viz: query-log counter — 10 parents + children lazily vs with `include`
                { id: 'n-plus-one', title: 'One query becomes N+1', blocks: [] },
              ],
            },
            {
              id: 'migrations', title: 'Schema migrations', minutes: 5,
              screens: [
                // src: https://www.prisma.io/docs/orm/prisma-migrate ; https://martinfowler.com/articles/evodb.html
                // anchor: migrations/<timestamp>_<name>/migration.sql + migration_lock.toml
                { id: 'versioned-schema', title: 'Schema changes are versioned code', blocks: [] },
                // anchor: migration that adds a nullable column before backfilling it
                { id: 'expand-contract', title: 'Expand, migrate, contract', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'db-internals-quiz', questions: [] },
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
                { id: 'resources-not-actions', title: 'Resources, not actions', blocks: [] },
                // src: https://fastapi.tiangolo.com/tutorial/body/ (Pydantic models)
                // anchor: pydantic request/response models; types.ts generated via pydantic-to-typescript
                { id: 'schemas-are-contracts', title: 'Schemas are the contract', blocks: [] },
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
                { id: 'graphql-over-postgres', title: 'GraphQL generated from your schema', blocks: [] },
                // src: https://grpc.io/docs/what-is-grpc/core-concepts/
                { id: 'grpc', title: 'Typed RPC over HTTP/2', blocks: [] },
                // compare: REST (FastAPI) for commands vs GraphQL (Hasura) for reads
                { id: 'two-apis-one-db', title: 'Two API styles over one database', blocks: [] },
              ],
            },
            {
              id: 'openapi', title: 'OpenAPI', minutes: 3,
              screens: [
                // src: https://spec.openapis.org/oas/latest.html ; https://fastapi.tiangolo.com/how-to/extending-openapi/
                // anchor: main.py — docs_url/openapi_url disabled in prod (spec still generated internally)
                { id: 'spec-from-code', title: 'Spec generated from code', blocks: [] },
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
              id: 'credentials', title: 'Credentials: cookies, bearer, PATs', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies ; RFC 6750
                { id: 'cookie-vs-bearer', title: 'Cookies vs bearer tokens', blocks: [] },
                // anchor: lib/auth/pat.py
                { id: 'personal-access-tokens', title: 'Personal access tokens for scripts', blocks: [] },
              ],
            },
            {
              id: 'jwt', title: 'JWTs & refresh tokens', minutes: 6,
              screens: [
                // src: RFC 7519 ; RFC 8725 ; https://pyjwt.readthedocs.io/en/stable/usage.html
                // viz: paste a JWT → split header/payload/signature; show what is signed, not encrypted
                { id: 'jwt-anatomy', title: 'Signed, not encrypted', blocks: [] },
                // anchor: lib/auth/jwt.py — 15-min access, 14-day refresh, 30s leeway, refresh stored hashed
                {
                  id: 'short-access-long-refresh', title: 'Short access, long refresh',
                  blocks: [
                    { type: 'text', body: 'A JWT cannot be revoked once it is issued, so keep access tokens short-lived. A long-lived refresh token gets new ones. Store only its hash, so a database leak does not expose usable tokens.' },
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
                { id: 'authorization-code-flow', title: 'The authorization-code flow', blocks: [] },
                // src: https://openid.net/specs/openid-connect-core-1_0.html §10.1 (JWKS)
                { id: 'jwks', title: 'Verifying ID tokens with JWKS', blocks: [] },
                // src: OASIS SAML 2.0 Technical Overview ; RFC 7644 (SCIM)
                // anchor: lib/auth/saml.py, lib/auth/scim.py
                { id: 'saml-scim', title: 'Enterprise SSO and provisioning', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'authentication-quiz', questions: [] },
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
                { id: 'cache-control', title: 'Cache-Control decides freshness', blocks: [] },
                { id: 'validation', title: 'ETags and conditional requests', blocks: [] },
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
                { id: 'shared-vs-local', title: 'Shared cache vs per-process cache', blocks: [] },
                { id: 'invalidation', title: 'Invalidation is the hard part', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'caching-quiz', questions: [] },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 6: Web Security
    // roadmap: web-security, cors, csp, owasp-risks, server-security, md5, sha, bcrypt, scrypt
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'security',
      title: 'Web Security',
      prereqs: ['apis'],
      sections: [
        {
          id: 'be-web-security',
          title: 'Web security fundamentals',
          lessons: [
            {
              id: 'owasp-top-10', title: 'OWASP Top 10', minutes: 7,
              screens: [
                // src: https://owasp.org/Top10/
                // anchor: lib/sqlglot_utils.py — parse SQL into an AST instead of concatenating strings
                { id: 'injection', title: 'Parse, don\'t concatenate', blocks: [] },
                // anchor: hasura/metadata permissions + org-scoped queries
                { id: 'broken-access-control', title: 'Every query is tenant-scoped', blocks: [] },
                { id: 'ssrf', title: 'Server-side request forgery', blocks: [] },
              ],
            },
            {
              id: 'hashing-and-encryption', title: 'Hashing vs encryption', minutes: 5,
              screens: [
                // src: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
                // compare: SHA-256 (fine for high-entropy tokens) vs bcrypt/scrypt/Argon2 (needed for passwords)
                { id: 'when-sha-is-enough', title: 'When a fast hash is enough', blocks: [] },
                // src: https://cryptography.io/en/latest/fernet/
                // anchor: lib/encryption.py — encrypt stored credentials, keys from env
                { id: 'encrypt-secrets-at-rest', title: 'Encrypting credentials at rest', blocks: [] },
              ],
            },
            {
              id: 'cors-csp', title: 'CORS & CSP', minutes: 5,
              screens: [
                // src: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
                // viz: preflight request/response; toggle headers and see the browser allow or block
                { id: 'cors-preflight', title: 'How a CORS preflight works', blocks: [] },
                // anchor: main.py — allow_origins=["*"] with allow_credentials=False
                { id: 'wildcard-and-credentials', title: 'Wildcard origins forbid credentials', blocks: [] },
                // anchor: main.py — CORS wraps the app so error responses also get CORS headers
                { id: 'cors-on-errors', title: 'Errors need CORS headers too', blocks: [] },
              ],
            },
            {
              id: 'server-hardening', title: 'Secrets & least privilege', minutes: 4,
              screens: [
                // src: https://12factor.net/config
                // anchor: lib/auth/jwt.py — signing secret read from env, never committed
                { id: 'secrets-from-env', title: 'Keep secrets out of code', blocks: [] },
                // anchor: main_restate.py — identity_keys verify that callers are the orchestrator
                { id: 'authenticate-internal-calls', title: 'Authenticate internal callers too', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'web-security-quiz', questions: [] },
        },
      ],
    },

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
                { id: 'unit-integration-functional', title: 'Unit, integration, functional', blocks: [] },
                // src: https://docs.pytest.org/en/stable/example/markers.html
                // anchor: CI runs `pytest -m integration` as a separate job
                { id: 'markers-split-suites', title: 'Split fast and slow suites', blocks: [] },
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
                { id: 'freezing-time', title: 'Freeze the clock for expiry tests', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'testing-quiz', questions: [] },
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
                { id: 'pipeline-stages', title: 'Every PR runs the same pipeline', blocks: [] },
                // src: https://docs.docker.com/build/cache/backends/gha/
                { id: 'build-once', title: 'Build the image once, test that image', blocks: [] },
                { id: 'staging-then-prod', title: 'Staging before production', blocks: [] },
              ],
            },
            {
              id: 'twelve-factor', title: 'The twelve-factor app', minutes: 5,
              screens: [
                // src: https://12factor.net
                { id: 'config-in-env', title: 'Config lives in the environment', blocks: [] },
                // anchor: main.py, main_restate.py, modal_main.py — one codebase, several entrypoints
                { id: 'one-codebase-many-processes', title: 'One codebase, many process types', blocks: [] },
              ],
            },
            {
              id: 'feature-flags', title: 'Feature flags', minutes: 4,
              screens: [
                // src: https://martinfowler.com/articles/feature-toggles.html
                // anchor: lib/feature_flag.py (LaunchDarkly, set up and torn down in the lifespan)
                { id: 'deploy-vs-release', title: 'Deploy is not release', blocks: [] },
                { id: 'flag-debt', title: 'Remove flags once rolled out', blocks: [] },
              ],
            },
            {
              id: 'infrastructure-as-code', title: 'Infrastructure as code', minutes: 4,
              screens: [
                // src: https://developer.hashicorp.com/terraform/cdktf
                // anchor: terraform/ (CDKTF in TypeScript, with tests)
                { id: 'infra-in-review', title: 'Infra changes go through review', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'delivery-quiz', questions: [] },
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
                { id: 'primary-replica', title: 'Primaries write, replicas read', blocks: [] },
                // viz: write to primary, watch lag propagate; read-your-writes failure on a replica
                { id: 'replication-lag', title: 'Replication lag and stale reads', blocks: [] },
              ],
            },
            {
              id: 'sharding', title: 'Partitioning & sharding', minutes: 5,
              screens: [
                // src: https://www.postgresql.org/docs/current/ddl-partitioning.html
                // viz: hash vs range sharding — insert keys, watch distribution and hotspots
                { id: 'partition-keys', title: 'The partition key decides everything', blocks: [] },
                // anchor: lib/redis_message_bus.py notes — Redis Cluster pub/sub vs sharded SPUBLISH
                { id: 'cluster-tradeoffs', title: 'What a cluster changes for clients', blocks: [] },
              ],
            },
            {
              id: 'cap', title: 'CAP & consistency', minutes: 5,
              screens: [
                // src: Brewer, "CAP Twelve Years Later" (IEEE Computer, 2012)
                { id: 'cap-under-partition', title: 'CAP is about partitions', blocks: [] },
                { id: 'consistency-models', title: 'Strong vs eventual consistency', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'scaling-databases-quiz', questions: [] },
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
                { id: 'row-vs-column', title: 'Row stores vs column stores', blocks: [] },
                // src: https://arrow.apache.org/docs/python/
                { id: 'arrow-interchange', title: 'Moving columns with Arrow', blocks: [] },
              ],
            },
            {
              id: 'nosql-families', title: 'NoSQL families', minutes: 5,
              screens: [
                // src: https://martinfowler.com/bliki/NosqlDefinition.html
                { id: 'key-value', title: 'Key-value (Redis)', blocks: [] },
                { id: 'document-wide-column-graph', title: 'Document, wide-column, graph', blocks: [] },
              ],
            },
            {
              id: 'search', title: 'Search & vector search', minutes: 5,
              screens: [
                // viz: build an inverted index from 3 docs, run a query
                { id: 'inverted-index', title: 'The inverted index', blocks: [] },
                // src: https://github.com/pgvector/pgvector#readme
                // anchor: schema.prisma vector / halfvec columns (pgvector)
                { id: 'pgvector', title: 'Vector search inside Postgres', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'beyond-oltp-quiz', questions: [] },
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
                { id: 'modular-monolith', title: 'A monolith with module boundaries', blocks: [] },
                // anchor: main_restate.py (orchestrated workers) and modal_*.py (GPU/serverless) as separate deployments
                { id: 'split-by-runtime', title: 'Split when runtime needs differ', blocks: [] },
              ],
            },
            {
              id: 'serverless-containers', title: 'Containers & serverless', minutes: 5,
              screens: [
                // src: https://cloud.google.com/run/docs/overview/what-is-cloud-run ; https://modal.com/docs/guide
                { id: 'scale-to-zero', title: 'Scale to zero, pay for cold starts', blocks: [] },
                // src: https://www.uvicorn.org/deployment/
                { id: 'asgi-servers', title: 'ASGI servers behind a load balancer', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'architectural-patterns-quiz', questions: [] },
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
                { id: 'task-queues', title: 'Task queues and scheduled jobs', blocks: [] },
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
                { id: 'crash-mid-workflow', title: 'What if the worker dies mid-way?', blocks: [] },
                { id: 'journaled-steps', title: 'Journaled steps resume, not restart', blocks: [] },
              ],
            },
            {
              id: 'messaging', title: 'Brokers, pub/sub & the outbox', minutes: 7,
              screens: [
                // src: https://kafka.apache.org/documentation/#intro_concepts_and_terms ; https://www.rabbitmq.com/tutorials/amqp-concepts
                // viz: producer → queue vs producer → partitioned log, consumer offsets moving
                { id: 'queue-vs-log', title: 'Queues vs logs', blocks: [] },
                // src: https://redis.io/docs/latest/develop/interact/pubsub/
                // anchor: lib/redis_message_bus.py — fan out events to every app instance
                { id: 'pubsub-across-instances', title: 'Pub/sub reaches every instance', blocks: [] },
                // src: https://microservices.io/patterns/data/transactional-outbox.html
                // anchor: migrations/*_create_*_outbox — outbox row written in the same tx, relayed later
                {
                  id: 'transactional-outbox', title: 'The transactional outbox',
                  blocks: [
                    { type: 'text', body: 'Writing to the DB and then publishing an event can fail between the two steps. Instead, insert the event into an outbox table in the same transaction as the change. A relay reads the outbox and publishes. The event exists exactly when the change does.' },
                    { type: 'code', lang: 'sql', body: 'CREATE TABLE events_outbox (\n  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  tenant_id  UUID NOT NULL,\n  kind       TEXT NOT NULL,\n  payload    JSONB NOT NULL DEFAULT \'{}\',\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n-- the relay reads oldest-first per tenant\nCREATE INDEX events_outbox_tenant_created_idx\n  ON events_outbox (tenant_id, created_at, id);' },
                    { type: 'callout', body: 'An outbox gives at-least-once delivery, so consumers must be idempotent.' },
                  ],
                },
              ],
            },
            {
              id: 'real-time', title: 'Streaming to clients', minutes: 5,
              screens: [
                // compare: polling / long polling / SSE / WebSockets
                { id: 'polling-to-push', title: 'From polling to push', blocks: [] },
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
          quiz: { id: 'async-work-quiz', questions: [] },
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
                { id: 'always-set-timeouts', title: 'Every network call needs a timeout', blocks: [] },
              ],
            },
            {
              id: 'degradation', title: 'Circuit breakers & graceful degradation', minutes: 5,
              screens: [
                // src: https://martinfowler.com/bliki/CircuitBreaker.html
                // viz: breaker state machine closed → open → half-open with live request stream
                { id: 'circuit-breaker', title: 'Stop calling what is down', blocks: [] },
                // anchor: lib/cache + lib/redis_message_bus.py — both degrade to local/no-op without Redis
                { id: 'optional-dependencies', title: 'Optional dependencies degrade, not crash', blocks: [] },
              ],
            },
            {
              id: 'load-control', title: 'Throttling & backpressure', minutes: 5,
              screens: [
                // viz: token-bucket limiter — burst requests, watch tokens drain/refill
                { id: 'rate-limiting', title: 'Rate limiting with a token bucket', blocks: [] },
                // anchor: lib/async_pool_manager.py semaphore (bounded queue = backpressure)
                { id: 'backpressure', title: 'Backpressure slows the producer', blocks: [] },
                // anchor: lib/jobs/run_scheduled_jobs.py — heavy work moved to scheduled jobs
                { id: 'load-shifting', title: 'Shift work off the peak', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'resilience-quiz', questions: [] },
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
                { id: 'logs-as-events', title: 'Logs are events, not sentences', blocks: [] },
              ],
            },
            {
              id: 'tracing', title: 'Traces & metrics with OpenTelemetry', minutes: 6,
              screens: [
                // src: https://opentelemetry.io/docs/concepts/signals/
                { id: 'three-signals', title: 'Logs, metrics, traces', blocks: [] },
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
                { id: 'service-names', title: 'Name each process separately', blocks: [] },
              ],
            },
            {
              id: 'monitoring', title: 'Monitoring & alerting', minutes: 5,
              screens: [
                // src: https://sre.google/sre-book/monitoring-distributed-systems/
                { id: 'golden-signals', title: 'The four golden signals', blocks: [] },
                // src: https://sre.google/workbook/alerting-on-slos/
                // anchor: terraform/alerts.ts
                { id: 'alerts-as-code', title: 'Alerts defined as code', blocks: [] },
              ],
            },
            {
              id: 'profiling', title: 'Profiling', minutes: 4,
              screens: [
                // src: https://docs.python.org/3/library/profile.html ; https://pympler.readthedocs.io/
                // anchor: pympler dependency (memory) + test/benchmark_*.py
                { id: 'cpu-and-memory', title: 'CPU time vs memory growth', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'observability-quiz', questions: [] },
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
                { id: 'gateway', title: 'A gateway over model providers', blocks: [] },
                { id: 'typed-outputs', title: 'Validated, typed model outputs', blocks: [] },
              ],
            },
            {
              id: 'tokens-and-cost', title: 'Tokens, limits & cost', minutes: 4,
              screens: [
                // src: https://github.com/openai/tiktoken
                // anchor: tiktoken dependency — count before you send
                { id: 'count-before-send', title: 'Count tokens before sending', blocks: [] },
              ],
            },
            {
              id: 'mcp-servers', title: 'Exposing your backend over MCP', minutes: 5,
              screens: [
                // src: https://modelcontextprotocol.io/specification
                // anchor: modal_main_mcp.py, lib/mcp/
                { id: 'tools-for-agents', title: 'Your API as tools for agents', blocks: [] },
              ],
            },
          ],
          quiz: { id: 'llm-integration-quiz', questions: [] },
        },
      ],
    },
  ],
}
