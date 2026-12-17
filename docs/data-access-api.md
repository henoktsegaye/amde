# Atlas read-only API

Atlas exposes one application route for reading the signed-in learner’s saved progress. Choose a collection with the required `kind` parameter.

| Request | Returns | Cursor key |
| --- | --- | --- |
| `GET /api/progress?kind=events` | Individual lesson reads and quiz attempts | Event ID |
| `GET /api/progress?kind=checkpoints` | The last saved screen for each lesson with a checkpoint | Lesson ID |

Course content ships with the app. Atlas exposes no separate read routes for paths, course content, notes, or settings.

## Before calling

Set `ATLAS_URL` to the app origin without a trailing slash and `ACCESS_TOKEN` to the learner’s Supabase session access token. Both requests require an `Authorization: Bearer <access_token>` header and take no body. The server derives the user ID from the verified session. Responses are JSON with `Cache-Control: private, no-store`. The examples use fictional records.

## 1. Read lesson and quiz history

Use this query to calculate study time or review quiz attempts. A record with `lessonId` reports minutes spent on a lesson. A record with `sectionId` reports the percentage score and the number of correct answers out of the total. Quiz `details` may be absent, so use the summary fields even when no answers are available.

```sh
curl -sS "$ATLAS_URL/api/progress?kind=events" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

**200 OK**

```json
{
  "events": [
    {
      "eventId": "evt-001",
      "at": "2026-12-14T09:12:00.000Z",
      "lessonId": "tokens",
      "minutes": 8
    },
    {
      "eventId": "evt-002",
      "at": "2026-12-14T09:15:00.000Z",
      "sectionId": "llm-basics",
      "score": 50,
      "correct": 1,
      "total": 2,
      "details": {
        "quizId": "llm-basics-quiz",
        "version": 1,
        "answers": [
          { "questionId": "q1", "selected": 2, "correct": true },
          { "questionId": "q2", "selected": 0, "correct": false }
        ]
      }
    }
  ],
  "next": null
}
```

## 2. Read saved lesson positions

Use this query to resume a lesson at its saved `screenId`. The response array is still named `events`. Match the lesson using `checkpointLessonId`. The timestamp `at` records when the checkpoint was updated.

```sh
curl -sS "$ATLAS_URL/api/progress?kind=checkpoints" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

**200 OK**

```json
{
  "events": [
    {
      "eventId": "checkpoint:tokens",
      "at": "2026-12-14T09:10:00.000Z",
      "checkpointLessonId": "tokens",
      "screenId": "screen-2"
    }
  ],
  "next": null
}
```

## Read every page

Omit `after` on the first request. Each page holds up to 100 records in ascending ID order. For chronological history, sort by `at` after collecting every page.

When `next` is a string, pass it unchanged as the URL-encoded `after` parameter for the same collection. The server excludes that ID from the next page. For example, if a full checkpoint page returns `"next": "tokens"`, request the following page with

```sh
curl -sS -G "$ATLAS_URL/api/progress" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  --data-urlencode "kind=checkpoints" \
  --data-urlencode "after=tokens"
```

Stop when `next` is null. A full final page requires one more request, which returns the same result as an empty collection.

```json
{ "events": [], "next": null }
```

Start each fresh sync from the first page. Reusing an old cursor can skip changes to earlier IDs, including updated checkpoints.

## Error responses

| HTTP status | Example JSON body | What to check |
| --- | --- | --- |
| 400 | `{"error":"Invalid progress collection"}` | Supply exactly `events` or `checkpoints` as `kind`. |
| 401 | `{"error":"Sign in to sync progress"}` | Include a correctly formatted bearer header. |
| 401 | `{"error":"Could not verify session"}` | Refresh the session or sign in again. |
| 405 | `{"error":"Method not allowed"}` | Use GET for reads. |
| 503 | `{"error":"Could not verify session"}` | Session verification failed upstream. Retry later. |
| 503 | `{"error":"Progress sync unavailable"}` | Retry later. Check server logs if the failure persists. |

## Implementation references

[Route and authentication](../api/progress.ts) · [Response schema](../src/data/progressDto.ts) · [Prisma queries](../server/progressRepository.ts) · [Supabase queries](../server/supabaseProgress.ts) · [Client pagination](../src/lib/cloudProgress.ts)
