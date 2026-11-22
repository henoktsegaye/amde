# Amde

Visual-first learning app. Currently shipping: AI Engineering.

## Dev

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```

**Stack:** Vite + React + TypeScript + Tailwind · Supabase Auth and Postgres · Vercel

---

## Writing or editing a course

> **Read [`COURSE_GUIDE.md`](./COURSE_GUIDE.md) before touching any content.**
>
> Writing a course here requires the same rigour as publishing a technical book.
> Every claim must be verified against a primary source. Every concept that can be
> visualised must have an interactive component. Writing from memory is not acceptable.

Courses live in `src/data/content.ts`. Structure:

```
Subject → Node → Section → Lesson (screens + blocks) + Quiz
```

The guide covers source hierarchy (roadmap.sh → Toptal → MDN → GeeksForGeeks), screen
structure, interactive visualizer patterns (compiler step-through, sorting animations,
embedding scatter plots, etc.), accuracy checklist, and the quality bar you must clear
before marking a lesson ready.

---

## Sign-in and progress sync

1. Create a Supabase project. In the SQL Editor, run [the learning progress migration](./supabase/migrations/20261122000000_learning_progress.sql), followed by [quiz answers and lesson checkpoints](./supabase/migrations/20261122010000_quiz_answers_and_checkpoints.sql). Run each once. If the first migration has already run, apply only the second. Existing projects with both migrations applied are ready. Supabase SQL migrations own the schema, including row-level security and the trigger that keeps the newest lesson checkpoint.
2. Create a **Web application** OAuth client in Google Cloud and enable the Google provider in Supabase. Add your Vercel origin and `http://localhost:5173` to the client's **Authorized JavaScript origins** for production and local testing. Use the callback shown in the Supabase Google provider settings as Google's **Authorized redirect URI**. It looks like `https://<project-ref>.supabase.co/auth/v1/callback`. Enter the Google client ID and client secret in Supabase. For a Google app in testing mode, add your test users before signing in.
3. In **Supabase → Authentication → URL Configuration**, set **Site URL** to your production Vercel origin. Add `http://localhost:5173/auth/callback` and `https://<your-vercel-domain>/auth/callback` as **Redirect URLs**. Add any preview callback URLs you need for testing.
4. Copy [`.env.example`](./.env.example) to `.env.local` and set the following values. Add the same variables to **Vercel → Project → Settings → Environment Variables**, then redeploy. The publishable key is intended for the browser. Keep Google credentials and Supabase secret keys out of the frontend.

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
DATABASE_URL=postgresql://postgres.<project-ref>:<encoded-password>@<pooler-host>:6543/postgres?sslmode=require
```

Copy the transaction pooler URI from the same Supabase project's **Connect** dialog for `DATABASE_URL`. Keep this variable server-only. The database login must be able to `SET ROLE authenticated`. The progress endpoint verifies the Supabase access token, then runs Prisma queries under that role with the user's ID scoped to the transaction. Run `npm run dev` for the UI and local API together. The build generates Prisma Client from `prisma/schema.prisma`. When changing tables, apply a new Supabase SQL migration and update the Prisma model to match.

The frontend `Progress` class owns a per-account Zustand store. Lesson reads, quiz attempts and screen changes update the store immediately and are queued in browser storage. On first sign-in the app fetches account history. While open, it uploads queued changes and pulls both collections every two hours. An overdue sync runs on reopening or returning to the tab. Failed syncs retry with backoff and on reconnect. Use **Account → Sync now** to sync before switching devices. Guest progress stays in the browser until **Import guest progress** is selected. The browser schedules sync, so no Vercel cron is needed.

New quiz attempts include the selected answer and correctness for each question. Review links missed questions to the explainer when one exists. Keep published screen IDs stable, and increment the quiz version when question meaning, choices, or correct answers change. Earlier scores remain available as totals. Each unfinished lesson also saves its last screen for cross-device resume.

To verify the deployment, complete a lesson or quiz on one browser, select **Account → Sync now**, then sign in with the same Google account in a private window and confirm that Progress shows the same activity.
