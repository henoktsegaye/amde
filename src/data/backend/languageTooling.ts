import type { Node } from '../content'

// ══════════════════════════════════════════════════════════════════════════
// NODE 2: Python Backend & Tooling
// roadmap: learn-the-basics, pick-a-backend-language (python), version-control-systems,
//          git, repo-hosting-services (github)
//
// Every Python block was run with FastAPI 0.138.2 (uv env, CPython 3.13). Git and uv
// outputs come from throwaway repos (git, uv 0.6.14). Hashes in git output are shortened.
// ══════════════════════════════════════════════════════════════════════════

export const languageTooling: Node = {
  id: 'language-tooling',
  title: 'Python Backend & Tooling',
  prereqs: [],
  sections: [
    {
      id: 'python-web',
      title: 'Python for the backend',
      lessons: [
        {
          id: 'asyncio', title: 'async/await and the event loop', minutes: 6,
          screens: [
            // src: https://docs.python.org/3/library/asyncio-task.html
            // viz: event loop timeline — three coroutines interleaving at each `await`
            {
              id: 'one-thread-many-waits', title: 'One thread, many waiting tasks',
              blocks: [
                // src: https://docs.python.org/3/library/asyncio-task.html (Coroutines; Awaitables; gather)
                { type: 'text', body: 'Calling an `async def` function only creates a coroutine object. It runs when awaited or wrapped in a task. `asyncio.gather` schedules several coroutines as tasks. While one waits at an `await`, the event loop runs another, all on one thread.' },
                // verified → start user / start jobs / start report / end jobs / end report / end user / ['user', 'jobs', 'report']
                { type: 'code', lang: 'python', body: 'import asyncio\n\nasync def fetch(name: str, seconds: float) -> str:\n    print(f"start {name}")\n    await asyncio.sleep(seconds)    # yields to the loop while waiting\n    print(f"end   {name}")\n    return name\n\nasync def main():\n    results = await asyncio.gather(\n        fetch("user", 0.3), fetch("jobs", 0.1), fetch("report", 0.2)\n    )\n    print(results)  # [\'user\', \'jobs\', \'report\']\n\nasyncio.run(main())' },
                { type: 'example', title: 'Read the output', body: 'All three print “start” before any prints “end”. They finish in order of wait time: jobs (0.1s), report (0.2s), user (0.3s). The whole run takes about 0.3s, not 0.6s. `gather` still returns results in the order you passed them.' },
                { type: 'check', prompt: 'Inside `main`, you write `fetch("user", 0.3)` without `await`. What happens?', answer: 'Nothing runs. You get a coroutine object that is never scheduled, and asyncio emits a RuntimeWarning that the coroutine was never awaited.' },
              ],
            },
            // src: https://docs.python.org/3/library/asyncio-dev.html#running-blocking-code
            // anchor: lib/redis_message_bus.py — blocking listener on a daemon thread, publish via asyncio.to_thread
            {
              id: 'dont-block-the-loop', title: 'Blocking calls stall every request',
              blocks: [
                { type: 'text', body: 'A coroutine gives up control only at `await`. A synchronous call, such as a blocking socket read, holds the loop until it returns, and every other request waits. Run blocking work in a thread with `asyncio.to_thread`.' },
                // verified
                { type: 'code', lang: 'python', body: 'import asyncio, time\n\ndef blocking_io() -> str:\n    time.sleep(1)               # stands in for a sync client call\n    return "done"\n\nasync def handler() -> str:\n    return await asyncio.to_thread(blocking_io)  # loop stays free\n\nasync def main():\n    start = time.perf_counter()\n    await asyncio.gather(*(handler() for _ in range(5)))\n    print(f"{time.perf_counter() - start:.1f}s")  # → 1.0s, not 5.0s\n\nasyncio.run(main())' },
                // verified: three async handlers each calling time.sleep(0.5) directly, gathered → 1.5s
                { type: 'example', title: 'The same work without a thread', body: 'Three `async def` handlers that each call `time.sleep(0.5)` directly, run with `gather`, take 1.5s. Each sleep holds the only thread, so the loop runs them one after another. Swap in `await asyncio.sleep(0.5)` and they take 0.5s.' },
                // src: https://fastapi.tiangolo.com/async/
                { type: 'callout', body: 'In FastAPI, a plain `def` endpoint runs in a threadpool. An `async def` endpoint runs on the event loop, so any blocking call inside it stalls the server.' },
              ],
            },
          ],
        },
        {
          id: 'fastapi-app', title: 'Anatomy of a FastAPI service', minutes: 6,
          screens: [
            // src: https://fastapi.tiangolo.com/tutorial/bigger-applications/
            // anchor: main.py — one app, many include_router() modules
            {
              id: 'routers-as-modules', title: 'One router per module',
              blocks: [
                { type: 'text', body: 'An `APIRouter` is a “mini FastAPI”. It accepts the same path operations, dependencies, and tags. Each feature module defines its own router. The app combines them with `include_router`, which can add a URL prefix, tags, and dependencies without editing the module.' },
                // verified → {'id': 7} / ['/users/{user_id}']
                { type: 'code', lang: 'python', body: 'from fastapi import APIRouter, FastAPI\nfrom fastapi.testclient import TestClient\n\nusers = APIRouter()             # would live in users.py\n\n@users.get("/{user_id}")\nasync def get_user(user_id: int):\n    return {"id": user_id}\n\napp = FastAPI()\napp.include_router(users, prefix="/users", tags=["users"])\n\nprint(TestClient(app).get("/users/7").json())  # {\'id\': 7}\nprint(list(app.openapi()["paths"]))  # [\'/users/{user_id}\']' },
                { type: 'check', prompt: 'Why is the prefix `"/users"` and not `"/users/"`?', answer: 'Every path in the router already starts with `/`, so the prefix must not end with one. FastAPI checks this: `prefix="/users/"` raises an AssertionError when the router is included.' },
              ],
            },
            // src: https://fastapi.tiangolo.com/tutorial/dependencies/
            // src: https://fastapi.tiangolo.com/tutorial/dependencies/sub-dependencies/
            {
              id: 'dependencies', title: 'Dependencies inject request context',
              blocks: [
                { type: 'text', body: 'A dependency is a function the endpoint declares with `Depends`. On each request, FastAPI calls it with the right parameters and passes its result to the endpoint. If it raises `HTTPException`, the endpoint never runs. Pass the function itself, without calling it.' },
                // verified → {'tenant': 'acme', 'reports': []} / 401
                { type: 'code', lang: 'python', body: 'from typing import Annotated\nfrom fastapi import Depends, FastAPI, Header, HTTPException\n\nasync def current_tenant(x_tenant_id: Annotated[str | None, Header()] = None) -> str:\n    if x_tenant_id is None:\n        raise HTTPException(status_code=401, detail="missing tenant")\n    return x_tenant_id\n\nTenant = Annotated[str, Depends(current_tenant)]   # reusable alias\napp = FastAPI()\n\n@app.get("/reports")\nasync def list_reports(tenant: Tenant):\n    return {"tenant": tenant, "reports": []}\n# X-Tenant-Id: acme → {"tenant": "acme", "reports": []}; no header → 401' },
                { type: 'example', title: 'Shared sub-dependencies run once', body: 'Say `current_user` and `current_permissions` both depend on `current_tenant`. In one request, FastAPI calls `current_tenant` once, caches the result, and gives it to both. `Depends(..., use_cache=False)` turns that off.' },
                { type: 'callout', body: 'Dependencies move “who is calling and what may they do” out of the endpoint body, so every endpoint that declares one gets the same check.' },
              ],
            },
            // src: https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/
            {
              id: 'cleanup-with-yield', title: 'Yield dependencies clean up after',
              blocks: [
                { type: 'text', body: 'A dependency that uses `yield` instead of `return` gets a setup and a teardown. Code up to `yield` runs before the response. The yielded value is injected. Code after `yield` runs after the response. A `finally` makes the teardown run even if the endpoint raised.' },
                // verified (Session stubbed, prints added) → session opened / handling request / session closed
                { type: 'code', lang: 'python', body: 'from typing import Annotated\nfrom fastapi import Depends, FastAPI\n\ndef get_session():\n    session = Session()         # e.g. a DB session from a pool\n    try:\n        yield session           # injected into the endpoint\n    finally:\n        session.close()         # runs after the response, even on error\n\napp = FastAPI()\n\n@app.get("/jobs")\ndef list_jobs(session: Annotated[Session, Depends(get_session)]):\n    return []' },
                { type: 'check', prompt: 'Should `get_session` use `return session` instead of `yield session`?', answer: 'No. With `return` there is no point after the response where the session gets closed, so each request would leak one. Use `yield` inside `try`/`finally`.' },
              ],
            },
            // src: https://fastapi.tiangolo.com/advanced/events/#lifespan
            // anchor: app_lifespan.py
            {
              id: 'lifespan', title: 'Open shared resources once',
              blocks: [
                { type: 'text', body: 'DB connections, cache clients and background workers are expensive to create. Open them once at startup and share them across requests. Close them on shutdown in reverse order so nothing uses a closed resource.' },
                // verified (db/cache stubbed) → open db / open cache / request / request / close cache / close db
                { type: 'code', lang: 'python', body: 'from contextlib import asynccontextmanager\nfrom fastapi import FastAPI\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    await db.connect()         # pools opened once, not per request\n    await cache.startup()\n    try:\n        yield                  # the app serves requests here\n    finally:\n        await cache.shutdown() # close in reverse order\n        await db.disconnect()\n\napp = FastAPI(lifespan=lifespan)' },
                { type: 'callout', body: 'The lifespan is the app\'s contract with its infrastructure: everything opened before `yield` must be closed after it.' },
                { type: 'check', prompt: 'How does the lifespan differ from a `yield` dependency?', answer: 'The lifespan runs once per process: setup before the app takes its first request, teardown at shutdown. A `yield` dependency runs once per request that needs it.' },
              ],
            },
          ],
        },
        {
          id: 'dependency-management', title: 'Reproducible environments', minutes: 3,
          screens: [
            // src: https://docs.astral.sh/uv/concepts/projects/sync/
            // src: https://docs.astral.sh/uv/concepts/projects/layout/#the-lockfile
            // anchor: pyproject.toml + uv.lock ; CI runs `uv sync --locked`
            {
              id: 'lockfiles', title: 'Lockfiles pin the exact build',
              blocks: [
                { type: 'text', body: '`pyproject.toml` states what the project needs, often as ranges like `fastapi>=0.110`. Resolving those ranges writes `uv.lock`: the exact version of every package, including transitive ones. Commit the lockfile so every machine and CI run installs the same set.' },
                {
                  type: 'compare',
                  left: { title: 'pyproject.toml', points: ['Broad requirements you edit', 'Direct dependencies only', 'Same file for apps and libraries'] },
                  right: { title: 'uv.lock', points: ['Exact resolved versions', 'Includes transitive dependencies', 'Managed by uv; never edit by hand'] },
                },
                // verified with uv 0.6.14 in a throwaway project
                { type: 'code', lang: 'bash', body: '$ uv lock                  # resolve pyproject.toml → uv.lock\n$ git add pyproject.toml uv.lock\n\n# later: a dependency is added to pyproject.toml, no relock\n$ uv sync --locked         # what CI runs\nerror: The lockfile at `uv.lock` needs to be updated, but `--locked`\nwas provided. To update the lockfile, run `uv lock`.' },
                { type: 'callout', body: '`--locked` turns a stale lockfile into a failed build instead of a silent re-resolve, so what you tested is what ships.' },
              ],
            },
          ],
        },
      ],
      quiz: {
        id: 'python-web-quiz',
        questions: [
          {
            id: 'q1', type: 'mc', prompt: 'An endpoint calls `send_email(user)` where `send_email` is an `async def` function, but forgets `await`. What happens?',
            options: ['The email is sent in the background', 'The email is sent before the response, as if awaited', 'No email is sent; a coroutine object is created and a RuntimeWarning is emitted', 'Python raises a TypeError at the call'],
            answer: 2, explanation: 'Per the Python asyncio docs, calling a coroutine function only creates a coroutine object; it is not scheduled. It runs only when awaited or wrapped with `asyncio.create_task`, and asyncio warns that it was never awaited.',
            review: { lessonId: 'asyncio', screenId: 'one-thread-many-waits', title: 'Coroutines and the event loop' },
          },
          {
            id: 'q2', type: 'mc', prompt: 'Three `async def` handlers each call `time.sleep(0.5)` and are run together with `asyncio.gather`. About how long does it take?',
            options: ['0.5s, because gather runs them concurrently', '1.5s, because each sleep blocks the only thread', '0.5s, because asyncio moves sync calls to threads automatically', 'It never finishes'],
            answer: 1, explanation: '`time.sleep` never yields to the event loop, so the handlers run one after another (measured: 1.5s). The Python asyncio docs warn that blocking code delays all concurrent tasks; `asyncio.to_thread` or `await asyncio.sleep` avoids it.',
            review: { lessonId: 'asyncio', screenId: 'dont-block-the-loop', title: 'Blocking the event loop' },
          },
          {
            id: 'q3', type: 'tf', prompt: 'If two dependencies of one endpoint both depend on `current_tenant`, FastAPI calls `current_tenant` twice for that request.',
            answer: false, explanation: 'Per the FastAPI sub-dependencies docs, a dependency declared several times for one path operation is called once per request and its cached value is shared. `use_cache=False` opts out.',
            review: { lessonId: 'fastapi-app', screenId: 'dependencies', title: 'Dependencies' },
          },
          {
            id: 'q4', type: 'mc', prompt: 'In a FastAPI `lifespan` function, when does the code before `yield` run?',
            options: ['Before every request', 'Once, before the app starts receiving requests', 'Lazily, on the first request to each router', 'After each response is sent'],
            answer: 1, explanation: 'The FastAPI lifespan docs say code before `yield` runs once, before the application starts receiving requests; code after it runs once at shutdown. Per-request setup belongs in a dependency.',
            review: { lessonId: 'fastapi-app', screenId: 'lifespan', title: 'Lifespan' },
          },
          {
            id: 'q5', type: 'mc', prompt: 'A teammate added a package to `pyproject.toml` but did not update `uv.lock`. What does `uv sync --locked` do in CI?',
            options: ['Updates `uv.lock` and installs the new package', 'Installs from the old lockfile and ignores the change', 'Fails with an error saying the lockfile needs to be updated', 'Installs the newest version of every package'],
            answer: 2, explanation: 'Per the uv sync docs, with `--locked` uv raises an error instead of updating an out-of-date lockfile. `--frozen` would skip the check and use the lockfile as is.',
            review: { lessonId: 'dependency-management', screenId: 'lockfiles', title: 'Lockfiles' },
          },
        ],
      },
    },
    {
      id: 'be-version-control',
      title: 'Version control',
      lessons: [
        {
          id: 'git-model', title: 'How Git stores history', minutes: 5,
          screens: [
            // src: https://git-scm.com/book/en/v2/Git-Internals-Git-Objects
            // viz: commit DAG — commit, branch, merge, rebase; watch refs move
            {
              id: 'commits-are-snapshots', title: 'Commits are snapshots, not diffs',
              blocks: [
                { type: 'text', body: 'Git is a key-value store: each object is saved under the hash of its content. A blob holds a file’s bytes. A tree lists names and the blobs or subtrees they point to. A commit points to one top-level tree, its parent commits, the author, and a message.' },
                // verified in a throwaway repo (hashes shortened)
                { type: 'code', lang: 'bash', body: '$ git cat-file -p HEAD             # the latest commit object\ntree d751754f\nparent 2a8642fa\nauthor Dev <dev@example.com> 1795351728 +0300\ncommitter Dev <dev@example.com> 1795351728 +0300\n\nChange greeting\n$ git cat-file -p \'HEAD^{tree}\'     # snapshot after the commit\n100644 blob 7b933982\tREADME.md\n100644 blob b376c994\tapp.py\n$ git cat-file -p \'HEAD~1^{tree}\'   # snapshot before it\n100644 blob 7b933982\tREADME.md\n100644 blob 9f1b4375\tapp.py' },
                { type: 'example', title: 'Where is the diff?', body: 'The commit stores no diff. Both trees list README.md with the same blob hash, because its content did not change, so Git reuses the object. Only app.py got a new blob. `git diff` computes changes by comparing two snapshots when you ask.' },
                { type: 'check', prompt: 'You edit one line in app.py and commit. Which new objects does Git write?', answer: 'A new blob for app.py, a new tree that points to it (and to the unchanged README blob), and a new commit that points to that tree and to the previous commit.' },
              ],
            },
            // src: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
            {
              id: 'branches-are-pointers', title: 'Branches are movable pointers',
              blocks: [
                { type: 'text', body: 'A branch is a file that holds the 40-character hash of one commit. Creating one writes 41 bytes and copies no files. `HEAD` points to the branch you are on. Each new commit moves that branch forward; other branches stay where they were.' },
                // verified in a throwaway repo
                { type: 'code', lang: 'bash', body: '$ git branch feature\n$ cat .git/refs/heads/feature\n52e0f3c1f79556e77c4115d477003fe097399b02\n$ wc -c < .git/refs/heads/feature\n      41\n$ git log --oneline --decorate\n52e0f3c (HEAD -> main, feature) Change greeting\n2a8642f Add app' },
                { type: 'callout', body: 'A branch is a name for a commit, not a copy of the code. That is why branching in Git is cheap enough to do for every change.' },
                { type: 'check', prompt: 'You are on `main` (HEAD -> main) and commit again. Where do `main` and `feature` point now?', answer: '`main` moves to the new commit, because HEAD points to it. `feature` still points to 52e0f3c.' },
              ],
            },
          ],
        },
        {
          id: 'collaboration', title: 'Pull requests', minutes: 4,
          screens: [
            // src: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
            // anchor: .github/workflows/pr-checks.yml (checks gate the merge)
            {
              id: 'pull-requests', title: 'Pull requests as the unit of review',
              blocks: [
                { type: 'text', body: 'A pull request proposes merging the commits on one branch into another, usually `main`. It collects the description, the diff, review comments, and the results of automated checks in one place, so the team discusses a change before it lands.' },
                {
                  type: 'steps',
                  items: [
                    { title: 'Branch and push', body: 'Commit on a feature branch, such as `add-report-export`, and push it.' },
                    { title: 'Open the PR', body: 'Describe why the change is needed. Open it as a draft if it is not ready; drafts cannot be merged.' },
                    { title: 'Checks and review', body: 'CI runs tests on the branch. Reviewers read the diff and comment or approve.' },
                    { title: 'Merge', body: 'Once checks pass and reviews approve, the branch is merged into the base branch.' },
                  ],
                },
                { type: 'check', prompt: 'Why open a draft pull request instead of waiting until the work is done?', answer: 'A draft lets CI run and teammates see the direction early, while GitHub blocks merging it and does not auto-request code owner reviews until you mark it ready.' },
              ],
            },
            // src: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
            {
              id: 'checks-gate-merge', title: 'Protected branches enforce the rules',
              blocks: [
                { type: 'text', body: 'Branch protection turns team habits into rules GitHub enforces. A protected `main` can require pull requests, a set number of approving reviews, and passing status checks before any merge. It can also dismiss approvals when new commits change the diff.' },
                { type: 'example', title: 'Green on the branch, red on main', body: 'Two PRs each pass CI on their own, but together they conflict. With strict checks, a branch must be up to date with `main` before merging, so the second PR must update and re-run its checks against the first PR’s change.' },
                { type: 'callout', body: 'Required checks are only as good as their freshness: “passed” means passed against the base branch you tested, which strict mode keeps current.' },
              ],
            },
          ],
        },
      ],
      quiz: {
        id: 'version-control-quiz',
        questions: [
          {
            id: 'q1', type: 'mc', prompt: 'What does a Git commit object contain?',
            options: ['The diff from its parent commit', 'A top-level tree, its parent commits, author/committer info, and a message', 'A full copy of every file’s contents', 'The name of the branch it was made on'],
            answer: 1, explanation: 'Per Pro Git (Git Internals – Git Objects), a commit specifies the top-level tree for the snapshot, the parent commits, author/committer information, and the message. File contents live in blobs the tree points to; diffs are computed on demand.',
            review: { lessonId: 'git-model', screenId: 'commits-are-snapshots', title: 'Commits are snapshots' },
          },
          {
            id: 'q2', type: 'tf', prompt: 'Creating a new Git branch copies the project files so the branch has its own version of them.',
            answer: false, explanation: 'Per Pro Git (Branches in a Nutshell), a branch is a file holding the 40-character hash of a commit; creating one writes 41 bytes. No files are copied.',
            review: { lessonId: 'git-model', screenId: 'branches-are-pointers', title: 'Branches are pointers' },
          },
          {
            id: 'q3', type: 'mc', prompt: '`main` and `feature` point to the same commit, and HEAD points to `feature`. You commit. What moves?',
            options: ['Both `main` and `feature`', 'Only `feature`', 'Only `main`, since it is the default branch', 'Neither; HEAD detaches onto the new commit'],
            answer: 1, explanation: 'Per Pro Git, the branch HEAD points to moves forward automatically on each commit. Other branches stay on the commit they named.',
            review: { lessonId: 'git-model', screenId: 'branches-are-pointers', title: 'Branches are pointers' },
          },
          {
            id: 'q4', type: 'mc', prompt: '`main` requires status checks in strict mode. Your PR passed CI, then another PR merged into `main`. What must happen before you can merge?',
            options: ['Nothing; your checks already passed', 'A reviewer must re-approve, but checks do not re-run', 'Your branch must be brought up to date with `main`, and the checks must pass again', 'An admin must disable the rule'],
            answer: 2, explanation: 'Per GitHub’s protected branches docs, strict status checks require the branch to be up to date with the base branch before merging, so the checks run against the latest `main`.',
            review: { lessonId: 'collaboration', screenId: 'checks-gate-merge', title: 'Protected branches' },
          },
          {
            id: 'q5', type: 'tf', prompt: 'A draft pull request can be merged as soon as its checks pass.',
            answer: false, explanation: 'Per GitHub’s pull request docs, draft pull requests cannot be merged. Mark it ready for review first, which also requests reviews from code owners.',
            review: { lessonId: 'collaboration', screenId: 'pull-requests', title: 'Pull requests' },
          },
        ],
      },
    },
  ],
}
