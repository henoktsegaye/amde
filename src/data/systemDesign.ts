import { systemDesignOpening, systemDesignProject } from './introductions/systemDesign.ts'
import { introduce } from './introductions/chapter.ts'
import { systemDesignCases } from './practice/systemDesign.ts'
import { withPractice } from './practice/expand.ts'
import type { ReadingLinkBlock, Subject } from './content'

// Curriculum reference: https://roadmap.sh/system-design
// Group the fundamentals, scaling patterns and reliability topics around one export service.
const readings = {
  objectives: { type: 'reading-link', title: 'Google SRE · Service level objectives', href: 'https://sre.google/sre-book/service-level-objectives/' },
  monitoring: { type: 'reading-link', title: 'Google SRE · Monitoring distributed systems', href: 'https://sre.google/sre-book/monitoring-distributed-systems/' },
  loadBalancer: { type: 'reading-link', title: 'AWS · How an application load balancer routes requests', href: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html' },
  cache: { type: 'reading-link', title: 'Azure Architecture Center · Cache-aside', href: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside' },
  replication: { type: 'reading-link', title: 'PostgreSQL · Streaming and synchronous replication', href: 'https://www.postgresql.org/docs/current/warm-standby.html' },
  sharding: { type: 'reading-link', title: 'Azure Architecture Center · Shard key selection', href: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding' },
  queue: { type: 'reading-link', title: 'Azure Architecture Center · Queue-based load leveling', href: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling' },
  async: { type: 'reading-link', title: 'Azure Architecture Center · Asynchronous request-reply', href: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply' },
  delivery: { type: 'reading-link', title: 'Amazon SQS · At-least-once delivery', href: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html' },
  idempotency: { type: 'reading-link', title: 'AWS Builders’ Library · Making retries safe', href: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/' },
  overload: { type: 'reading-link', title: 'Google SRE · Addressing cascading failures', href: 'https://sre.google/sre-book/addressing-cascading-failures/' },
} satisfies Record<string, ReadingLinkBlock>

const systemDesignBase: Subject = {
  id: 'system-design',
  title: 'System Design',
  accent: '#075985',
  tint: 'rgba(7,89,133,0.12)',
  description: 'Design a report-export service, from capacity estimates and data placement to recovery under load.',
  nodes: [
    {
      id: 'sd-foundations', title: 'Requirements & capacity', prereqs: [],
      sections: [{
        id: 'sd-sizing', title: 'Define and size the workload',
        lessons: [
          {
            id: 'sd-objectives', title: 'Define success for the user', minutes: 3,
            screens: [{
              id: 'success-window', title: 'Give “fast” a deadline',
              blocks: [
                { type: 'text', body: 'A team wants to export monthly reports. Before choosing storage or workers, ask what a customer should be able to do. They need to submit a report, close the tab, and return to a finished file. Capturing that sequence exposes two separate waits.' },
                { type: 'compare', left: { title: 'Submission', points: ['Measure from clicking Export to receiving a job ID.', 'A quick acknowledgement lets the customer leave the page.'] }, right: { title: 'Completion', points: ['Measure from acceptance to a downloadable file.', 'Count accepted jobs that fail or miss their deadline.'] } },
                { type: 'example', title: 'Set a completion objective', body: 'Suppose the team promises that 99% of accepted jobs finish within two minutes over a 30-day window. After all 10,000 jobs in one cohort have had two minutes to finish, up to 100 can miss that deadline while the team still meets the objective.' },
                { type: 'check', prompt: 'Would measuring only successful downloads reveal stuck jobs?', answer: 'A stuck job never produces a download. Start with all accepted jobs and check how many had a file ready by their deadline.' },
                readings.objectives,
              ],
            }],
          },
          {
            id: 'sd-rates', title: 'Estimate the busiest minute', minutes: 4,
            screens: [{
              id: 'peak-rate', title: 'Convert totals into rates',
              blocks: [
                { type: 'text', body: 'A daily total hides the morning rush. Estimate arrivals over the busiest interval your service must handle. Size submission requests, status reads, and output bytes separately because each consumes a different resource.' },
                { type: 'example', title: 'The 9 a.m. reporting window', body: 'Suppose 24,000 jobs arrive each day and one quarter arrive in ten minutes. That interval averages 10 new jobs per second, versus about 0.28 across the day. Shorter spikes within those ten minutes can still exceed 10 per second.' },
                { type: 'code', lang: 'javascript', body: 'const jobsPerDay = 24_000\nconst burstSeconds = 10 * 60\nconst burstRate = jobsPerDay * 0.25 / burstSeconds\nconst activeClients = 600\nconst pollsPerSecond = activeClients / 5\nconsole.log(burstRate, pollsPerSecond) // 10, 120' },
                { type: 'check', prompt: 'Each output is 2 MB and stays for seven days. How much space should the first estimate allow?', answer: '24,000 × 2 MB × 7 gives 336,000 MB (336 GB in decimal units). Replication, metadata, variation in file sizes, and temporary files need separate allowances.' },
                readings.monitoring,
              ],
            }],
          },
        ],
        quiz: { id: 'sd-sizing-quiz', questions: [
          { id: 'population', type: 'mc', prompt: 'Which denominator captures a report that was accepted but never finished?', options: ['All completed downloads', 'All accepted jobs whose deadlines have passed', 'All status requests'], answer: 1, explanation: 'Starting with accepted jobs keeps stuck and failed work visible after its deadline.', review: { lessonId: 'sd-objectives', screenId: 'success-window', title: 'The completion objective' } },
          { id: 'budget', type: 'mc', prompt: 'For a 99% objective across 2,000 accepted jobs, how many may miss the deadline?', options: ['2', '20', '200'], answer: 1, explanation: 'One percent of 2,000 is 20. The other 1,980 jobs need to finish in time.', review: { lessonId: 'sd-objectives', screenId: 'success-window', title: 'The completion objective' } },
          { id: 'burst', type: 'tf', prompt: 'An average of 10 arrivals per second over ten minutes places an upper bound of 10 on each second.', answer: false, explanation: 'Arrivals can cluster within the measurement window.', review: { lessonId: 'sd-rates', screenId: 'peak-rate', title: 'Burst rates' } },
          { id: 'polls', type: 'mc', prompt: 'If 600 clients each poll every ten seconds, what average read rate should you budget?', options: ['6 reads/s', '600 reads/s', '60 reads/s'], answer: 2, explanation: 'Each ten-second interval contains 600 reads. Dividing gives 60 reads per second on average.', review: { lessonId: 'sd-rates', screenId: 'peak-rate', title: 'Polling traffic' } },
        ] },
      }],
    },
    {
      id: 'sd-serving', title: 'Load balancing & caching', prereqs: ['sd-foundations'],
      sections: [{
        id: 'sd-read-path', title: 'Scale the request path',
        lessons: [
          {
            id: 'sd-routing', title: 'Serve a request from any instance', minutes: 3,
            screens: [{
              id: 'shared-state', title: 'Make API instances interchangeable',
              blocks: [
                { type: 'text', body: 'A load balancer chooses an application instance for each request. If the instance taking a submission keeps the job status in its own memory, the next poll can land on a different instance that has never seen the job.' },
                { type: 'steps', items: [
                  { title: 'Accept on instance A', body: 'Write the new job to a shared durable store and return its ID after commit.' },
                  { title: 'Poll through instance B', body: 'Look up the same job in the shared store. B can answer even after A restarts.' },
                  { title: 'Measure the next limit', body: 'Adding API instances can absorb more HTTP work. If all instances wait on the same saturated database, investigate that dependency before adding another instance.' },
                ] },
                { type: 'check', prompt: 'Would routing each client back to A make its in-memory status durable?', answer: 'A restart still erases in-memory state. Affinity changes request routing. Durability requires storing the job beyond the life of A.' },
                readings.loadBalancer,
                { type: 'simulation', id: 'hashing', title: 'Simulation · Follow a key around a consistent hash ring' },
                { type: 'simulation', id: 'load-balancing', title: 'Open the load balancing simulation · Trace a request through three routing strategies' },
              ],
            }],
          },
          {
            id: 'sd-caching', title: 'Trace two reads of one report', minutes: 3,
            screens: [{
              id: 'cache-miss', title: 'Which store answered the visitor?',
              blocks: [
                { type: 'text', body: 'Two visitors open report 17 in the same workspace. Both may read it. The database holds its title, “Q1 sales”. The API can also keep a short-lived copy in a shared cache. Trace the two requests and count the database reads.' },
                { type: 'simulation', id: 'caching', title: 'Simulation · Reproduce a stale cache hit and invalidate it' },
                { type: 'walkthrough', label: 'Follow the title through the API', frames: [
                  { title: 'First visitor', body: 'Instance A checks access, then looks up the workspace and report ID in the cache. The entry is absent. This is a miss. A reads “Q1 sales” from the database. Database reads so far: 1.' },
                  { title: 'Save the copy', body: 'A stores “Q1 sales” under that key with a 60-second expiry and returns the title to the visitor. The database still owns the original.' },
                  { title: 'Second visitor', body: 'Ten seconds later, instance B checks access and looks up the same key. The copy is still there. This is a hit. B returns “Q1 sales” directly. Database reads across both requests: 1.' },
                ] },
                { type: 'check', prompt: 'A third visitor arrives after the entry expires. The report still exists. What does the API return, and how many database reads have the three visitors caused?', answer: 'The expired entry produces a miss. The API reads “Q1 sales” from the database, saves a fresh copy, and returns it. The first and third visitors each caused a database read, for a total of two.' },
                { type: 'check', prompt: 'What if the second visitor opens report 17 in another workspace that has never loaded it?', answer: 'The workspace forms part of the key. After checking access, B looks up a different entry and misses. The identical report number alone cannot identify which title to return.' },
              ],
            }],
          },
          {
            id: 'sd-cache-rename', title: 'Diagnose a stale title after a rename', minutes: 5,
            screens: [{
              id: 'rename-order', title: 'When should the writer clear the copy?',
              blocks: [
                { type: 'text', body: 'At noon an editor renames report 17 from “Q1 sales” to “Q2 sales”. Saving the new title in the database leaves the old cached copy in place. Clearing that entry is called invalidation.' },
                { type: 'example', title: 'Try clearing the cache first', body: 'The writer deletes the entry. Before the rename commits, a visitor misses, reads “Q1 sales” from the database, and caches it. The writer then commits “Q2 sales”. A second visitor hits the old copy.' },
                { type: 'check', prompt: 'Both writer operations finish before either visitor starts. If the writer commits the rename and then clears the entry, what do the visitors see?', answer: 'The first visitor misses, reads the committed “Q2 sales”, and caches it. The second hits that copy. Committing first closes the gap in the example above. A reader already in flight introduces another possible order.' },
              ],
            }, {
              id: 'paused-reader', title: 'What can an in-flight reader put back?',
              blocks: [
                { type: 'walkthrough', label: 'Track the database, the cache, and the reader’s copy', frames: [
                  { title: 'Reader pauses', body: 'The cache is empty. Reader A misses and fetches “Q1 sales” from the database. A pauses before filling the cache. A now holds its own copy of “Q1 sales”.' },
                  { title: 'Writer finishes', body: 'Writer B commits “Q2 sales” and clears the cache entry. The database now holds “Q2 sales”. The cache is empty. Reader A still holds its earlier result.' },
                  { title: 'Predict the next hit', body: 'A resumes at its cache-write step. A third visitor arrives just after that write, before expiry. Which title will the visitor see? Identify the operation that supplied it.' },
                ] },
                { type: 'check', prompt: 'Reveal the title and trace it back to its source', answer: 'The visitor hits “Q1 sales”. A filled the cache after B cleared it, using the value A had already read. A cache deletion cannot erase a value held inside a running request.' },
                { type: 'check', prompt: 'Move the pause one line earlier. A misses and pauses before its database read. B commits and clears the entry. A resumes. Predict the title and explain which step changed the outcome.', answer: 'A now reads “Q2 sales” and caches it. Both sequences begin with a miss and end with A filling the cache. The database read moved across the commit, changing the value available to fill it.' },
                readings.cache,
              ],
            }],
          },
          {
            id: 'sd-cache-load', title: 'Estimate database traffic from cache misses', minutes: 5,
            screens: [{
              id: 'hit-rate', title: 'How many requests reach the database?',
              blocks: [
                { type: 'text', body: 'A hit rate measures the fraction of lookups served by the cache during a particular interval. Suppose each dashboard request looks up one title and each miss reads the database once. For every 100 requests at a 95% hit rate, 95 stop at the cache and five reach the database.' },
                { type: 'example', title: 'Size the warm database traffic', body: 'At 1,000 requests per second, ten groups of 100 arrive each second. Five misses in each group give 50 database reads per second. In general, multiply requests per second by (100 − hit percentage) / 100.' },
                { type: 'check', prompt: 'The cache restarts. The first 40 requests each ask for a different title. How many database reads should you expect? Why would yesterday’s 95% hit rate mislead you?', answer: 'All 40 miss. Each asks for a key that nobody has refilled since the restart. If the next 40 repeat those keys before expiry, all 40 can hit. The hit rate depends on the keys requested in that interval.' },
                { type: 'code-exercise', id: 'cacheLoad' },
              ],
            }, {
              id: 'cache-incident', title: 'Your turn: explain a dashboard incident',
              blocks: [
                { type: 'text', body: 'Write a short incident note for the on-call engineer. At 09:00 a reader misses and fetches “Draft”. At 09:01 an editor commits “Final” and clears the entry. At 09:02 the reader fills the cache. At 09:03 a visitor opens the same dashboard before expiry. No other writes occur.' },
                { type: 'text', body: 'Give the title the visitor sees and the two events that explain it. Later, traffic stabilizes at 600 lookups per second with 80% hits. Estimate database reads per second. Finally, the cache restarts and its first 60 requests all use distinct keys. Predict the database read count for that batch.' },
                { type: 'check', prompt: 'Compare your incident note with the trace', answer: 'The visitor sees “Draft”. The reader fetched it before the commit and filled the cache after invalidation. During the stable interval, 20% of 600 lookups miss, giving 120 database reads per second. After the restart each of the 60 distinct keys misses once, giving 60 reads for that batch. The batch duration is unknown, so those 60 reads alone cannot tell us a rate.' },
              ],
            }],
          },
        ],
        quiz: { id: 'sd-read-path-quiz', version: 2, questions: [
          { id: 'state', type: 'mc', prompt: 'A restart must preserve job status. Where should the API write it before acknowledging?', options: ['The submitting instance’s heap', 'The load balancer’s affinity cookie', 'A shared durable job store'], answer: 2, explanation: 'A durable record survives the instance and can be read by another instance.', review: { lessonId: 'sd-routing', screenId: 'shared-state', title: 'Shared job state' } },
          { id: 'bottleneck', type: 'tf', prompt: 'Doubling API instances guarantees twice the throughput when every request waits on one saturated database.', answer: false, explanation: 'The dependency can still limit the rate of completed requests.', review: { lessonId: 'sd-routing', screenId: 'shared-state', title: 'The next bottleneck' } },
          { id: 'shared-hit', type: 'mc', prompt: 'A fills the shared cache. A second authorized request for the same workspace and title reaches B before expiry. Nothing has changed. Where does B get the title?', options: ['From A’s memory', 'From the shared cache', 'From a new database read'], answer: 1, explanation: 'B can look up the same key and use the copy A stored.', review: { lessonId: 'sd-caching', screenId: 'cache-miss', title: 'Two visitors, one cached title' } },
          { id: 'invalidate', type: 'mc', prompt: 'A writer clears the entry before it commits a rename. Which event in that gap can leave an old title cached after the commit?', options: ['A reader refills the empty entry from the database', 'A reader checks whether the visitor has access', 'The load balancer sends a request to another instance'], answer: 0, explanation: 'A reader can still fetch the old committed title and cache it. The later database commit leaves that copy in place.', review: { lessonId: 'sd-cache-rename', screenId: 'rename-order', title: 'When to invalidate a copy' } },
          { id: 'reader-order', type: 'mc', prompt: 'Two readers miss before a rename. One fetches the old title before the commit, the other fetches the new title after it. Both fill the cache after invalidation. What determines the next hit?', options: ['Which reader missed first', 'Which reader first reached the database', 'Which reader wrote its copy into the cache last'], answer: 2, explanation: 'Each reader writes the value it fetched. The last cache write determines which copy remains for the next hit.', review: { lessonId: 'sd-cache-rename', screenId: 'paused-reader', title: 'Follow an in-flight reader' } },
          { id: 'misses', type: 'mc', prompt: 'At 400 title reads per second and a 75% hit rate, how many database reads occur per second if each miss needs one?', options: ['100', '300', '400'], answer: 0, explanation: 'The remaining 25% of 400 reads miss the cache, giving 100 database reads per second.', review: { lessonId: 'sd-cache-load', screenId: 'hit-rate', title: 'Calculate database traffic' } },
          { id: 'cold-batch', type: 'mc', prompt: 'Start with an empty cache. Four requests finish one at a time for keys A, B, A, A. Each miss fills its entry and nothing expires. How many database reads occur?', options: ['1', '2', '4'], answer: 1, explanation: 'The first A and B each miss. Both later A requests hit the copy saved by the first one.', review: { lessonId: 'sd-cache-load', screenId: 'hit-rate', title: 'Trace the first requests after restart' } },
        ] },
      }],
    },
    {
      id: 'sd-storage', title: 'Replication & partitioning', prereqs: ['sd-foundations'],
      sections: [{
        id: 'sd-data-placement', title: 'Decide where records live',
        lessons: [
          {
            id: 'sd-replicas', title: 'Read your own writes', minutes: 4,
            screens: [{
              id: 'replica-lag', title: 'Trace a stale read',
              blocks: [
                { type: 'text', body: 'A PostgreSQL primary records changes and streams them to a standby. With asynchronous replication, the primary can acknowledge a commit before the standby has applied it. A healthy replica can therefore return an older view.' },
                { type: 'example', title: 'The missing export', body: 'At 09:00:00 the primary commits job 42. At 09:00:01 the browser polls a standby that has replayed only earlier writes and receives “unknown job”. At 09:00:02 replay catches up and the job appears. Both reads reflect the state visible on that standby.' },
                { type: 'compare', left: { title: 'Read the primary', points: ['Use for the first poll when a just-created job must be visible.', 'This traffic consumes primary capacity.'] }, right: { title: 'Read a standby', points: ['Use for a history view that tolerates lag.', 'For a fresh read, wait for the required commit to be replayed or route elsewhere.'] } },
                readings.replication,
                { type: 'simulation', id: 'replication', title: 'Simulation · Route reads during replication lag' },
              ],
            }],
          },
          {
            id: 'sd-shards', title: 'Choose a partition key', minutes: 4,
            screens: [{
              id: 'shard-key', title: 'Place related records together',
              blocks: [
                { type: 'text', body: 'Replication copies records. Sharding divides them among stores. A useful shard key reflects how the service finds records and how much work each key generates. Work through both questions before splitting the database.' },
                { type: 'example', title: 'List exports for one workspace', body: 'Hashing the workspace ID gives the router one shard for that list. Hashing the job ID can spread a large workspace across shards, but a workspace-wide list then needs a separate index or a query across shards.' },
                { type: 'check', prompt: 'One workspace generates 60% of all writes. Will hashing its workspace ID across sixteen shards spread those writes?', answer: 'The same workspace ID always routes to one shard in this design. Splitting that workspace across buckets can spread its writes, at the cost of gathering results from several buckets for its history.' },
                readings.sharding,
                { type: 'simulation', id: 'sharding', title: 'Simulation · Experiment with shard placement' },
              ],
            }],
          },
        ],
        quiz: { id: 'sd-data-placement-quiz', questions: [
          { id: 'lag', type: 'mc', prompt: 'A new row exists on the primary but a standby cannot see it yet. Which observation explains this?', options: ['The standby has replayed past the commit', 'The standby has yet to replay the commit', 'The row’s shard key is unique'], answer: 1, explanation: 'A standby serves the changes it has replayed. Asynchronous commit allows a gap.', review: { lessonId: 'sd-replicas', screenId: 'replica-lag', title: 'Replica lag' } },
          { id: 'fresh', type: 'mc', prompt: 'A new request begins after a successful commit. Which simple route gives it a fresh view in this single-primary example?', options: ['An arbitrary asynchronous standby', 'The least busy standby', 'The primary that accepted the write'], answer: 2, explanation: 'A fresh query on the same primary avoids waiting for replica replay.', review: { lessonId: 'sd-replicas', screenId: 'replica-lag', title: 'Fresh status reads' } },
          { id: 'hot-key', type: 'tf', prompt: 'Hashing only a workspace ID spreads one busy workspace’s writes across every shard.', answer: false, explanation: 'All rows for that ID follow the same routing decision.', review: { lessonId: 'sd-shards', screenId: 'shard-key', title: 'Hot keys' } },
          { id: 'locality', type: 'mc', prompt: 'With workspace-based sharding, which query naturally stays on one shard?', options: ['All exports for one known workspace', 'The ten largest exports across all workspaces', 'Total exports across all workspaces'], answer: 0, explanation: 'The router can compute the shard from that workspace ID alone.', review: { lessonId: 'sd-shards', screenId: 'shard-key', title: 'Query locality' } },
        ] },
      }],
    },
    {
      id: 'sd-async', title: 'Queues & background work', prereqs: ['sd-serving'],
      sections: [{
        id: 'sd-job-lifecycle', title: 'Run work after the request',
        lessons: [
          {
            id: 'sd-job-api', title: 'Design the export contract', minutes: 4,
            screens: [{
              id: 'accept-poll-download', title: 'Follow one export request',
              blocks: [
                { type: 'text', body: 'An export can outlive a browser connection. Give the operation a durable identity so the customer can refresh the page, see failures, and retrieve the finished file later.' },
                { type: 'steps', items: [
                  { title: 'Submit the export', body: 'POST /exports validates the request and durably records the work. Return HTTP 202 and a Location such as /exports/42 for status.' },
                  { title: 'Poll for progress', body: 'GET /exports/42 returns queued, running, succeeded, or failed. Suggest a polling interval so a waiting browser can limit its requests.' },
                  { title: 'Publish the result', body: 'A worker writes the complete file before marking the job succeeded. On success, the status response can point the authorized customer to the download.' },
                ] },
                { type: 'check', prompt: 'The browser receives 202 and closes. What should it be able to discover tomorrow?', answer: 'Using the job ID, it can find the outcome, including a failure. Acknowledging submission alone tells the customer nothing about whether a file was produced.' },
                readings.async,
              ],
            }],
          },
          {
            id: 'sd-worker-capacity', title: 'Size the worker pool', minutes: 4,
            screens: [{
              id: 'queue-growth', title: 'Predict the waiting work',
              blocks: [
                { type: 'text', body: 'A durable queue can absorb a short burst. Workers still have to finish every accepted job. Model a fixed processing rate first, then test whether extra workers contend for the same database or storage bandwidth.' },
                { type: 'example', title: 'Three workers at month-end', body: 'At 120 arrivals per minute and 90 completions per minute, 30 jobs accumulate each minute. After ten minutes, 300 remain. If arrivals then stop, the pool needs 300 ÷ 90 minutes, or about three minutes and twenty seconds, to finish.' },
                { type: 'queue-capacity' },
                { type: 'check', prompt: 'How many workers keep up at 120 jobs per minute in this model? What does that assume?', answer: 'Four workers at 30 jobs per minute match arrivals exactly. This assumes steady arrivals, identical job costs, and independent capacity. Real workloads need room for variation and failures.' },
                readings.queue,
              ],
            }],
          },
        ],
        quiz: { id: 'sd-job-lifecycle-quiz', questions: [
          { id: 'accepted', type: 'tf', prompt: 'Receiving HTTP 202 for an export proves that the file is ready.', answer: false, explanation: '202 acknowledges acceptance. Use the status resource to discover completion or failure.', review: { lessonId: 'sd-job-api', screenId: 'accept-poll-download', title: 'Asynchronous submission' } },
          { id: 'publish', type: 'mc', prompt: 'When should a worker mark the export ready for download?', options: ['When it receives the message', 'When the complete file is available', 'When it starts writing the first bytes'], answer: 1, explanation: 'A successful status invites the customer to fetch the file immediately.', review: { lessonId: 'sd-job-api', screenId: 'accept-poll-download', title: 'Publish the result' } },
          { id: 'backlog', type: 'mc', prompt: 'Starting empty, a queue receives 100 jobs/minute while workers finish 80/minute. How many remain after five minutes?', options: ['20', '400', '100'], answer: 2, explanation: 'The pool falls behind by 20 jobs each minute. Five such intervals leave 100 waiting.', review: { lessonId: 'sd-worker-capacity', screenId: 'queue-growth', title: 'Queue growth' } },
          { id: 'drain', type: 'mc', prompt: 'With 240 jobs left and no new arrivals, how long will workers take at 80 completions/minute?', options: ['3 minutes', '2 minutes', '4 minutes'], answer: 0, explanation: 'Drain time is remaining work divided by total service rate, or 240 ÷ 80.', review: { lessonId: 'sd-worker-capacity', screenId: 'queue-growth', title: 'Draining a backlog' } },
        ] },
      }],
    },
    {
      id: 'sd-reliability', title: 'Retries & recovery', prereqs: ['sd-async', 'sd-storage'],
      sections: [{
        id: 'sd-safe-retries', title: 'Keep retries safe',
        lessons: [
          {
            id: 'sd-idempotency', title: 'Handle a lost acknowledgement', minutes: 4,
            screens: [{
              id: 'same-intent', title: 'Preserve the original intent',
              blocks: [
                { type: 'example', title: 'The server commits, then the train enters a tunnel', body: 'The browser never receives the job ID. From the browser’s perspective, a dropped reply looks like a failed submission. Retrying with a new identity could create two exports for one click.' },
                { type: 'text', body: 'Have the client create a request key per intended export and reuse it on retries. Use a unique constraint on caller and key. Record the key, parameters, and job creation atomically. A repeated request with matching parameters can then return the original job ID.' },
                { type: 'check', prompt: 'A customer intentionally exports the same report twice an hour apart. Should matching parameters collapse the second submission?', answer: 'Each intentional submission gets a new key. Within the advertised retry window, reject a reused key with changed parameters, since that key already identifies an earlier operation.' },
                readings.idempotency,
              ],
            }],
          },
          {
            id: 'sd-redelivery', title: 'Recover after a worker crash', minutes: 4,
            screens: [{
              id: 'worker-replay', title: 'Expect a second delivery',
              blocks: [
                { type: 'text', body: 'With at-least-once delivery, a worker can receive a job again after it has published a result. Acknowledge the message after recording the outcome. Give repeated attempts a way to recognize the one result that won.' },
                { type: 'example', title: 'Publish once, even with overlapping attempts', body: 'Let each attempt write a separate temporary file. It then conditionally sets the job’s result pointer only if no result exists. The winner’s pointer is authoritative. A losing attempt leaves the winner intact and its unused file can be cleaned up.' },
                { type: 'check', prompt: 'A worker commits the winning pointer and crashes before acknowledging the message. What should the next worker do?', answer: 'Read the published result, keep that pointer, and acknowledge the duplicate. The customer sees the same file even if two workers handled the same job.' },
                readings.delivery,
              ],
            }, {
              id: 'retry-load', title: 'Limit the retry traffic',
              blocks: [
                { type: 'text', body: 'During an outage, immediate retries can add load when a dependency has the least spare capacity. Bound the retry count, increase the delay between attempts, and add random variation (jitter) so clients recovering together spread out their next calls.' },
                { type: 'example', title: 'Two layers both retry', body: 'Suppose the API calls a worker service, which calls storage. If both layers make up to three attempts per call, one client operation can trigger nine storage attempts. Choose the retry owner and account for the caller’s overall deadline.' },
                readings.overload,
              ],
            }],
          },
        ],
        quiz: { id: 'sd-safe-retries-quiz', questions: [
          { id: 'key', type: 'mc', prompt: 'A browser retries after losing the response. Which key identifies the original export?', options: ['A fresh key on each transmission', 'The report title for all users', 'The original caller-scoped request key'], answer: 2, explanation: 'A stable key lets the service recover the first job while keeping separate user intentions distinct.', review: { lessonId: 'sd-idempotency', screenId: 'same-intent', title: 'Request identity' } },
          { id: 'atomic', type: 'tf', prompt: 'Committing the job and its request key in separate transactions leaves a failure window.', answer: true, explanation: 'A crash between commits can leave a job without its key or a key without its job.', review: { lessonId: 'sd-idempotency', screenId: 'same-intent', title: 'Atomic creation' } },
          { id: 'redelivered', type: 'mc', prompt: 'A redelivered job already has a completed result pointer. Which action respects that outcome?', options: ['Keep the result and acknowledge the message', 'Replace the result with the latest attempt', 'Clear the pointer and requeue the job'], answer: 0, explanation: 'Publication already succeeded. Keeping the winner makes this delivery safe to repeat.', review: { lessonId: 'sd-redelivery', screenId: 'worker-replay', title: 'Duplicate delivery' } },
          { id: 'amplify', type: 'mc', prompt: 'Two nested calls each allow three total attempts. What is the maximum number of calls to the innermost dependency?', options: ['3', '9', '6'], answer: 1, explanation: 'Each of the three outer attempts can invoke all three inner attempts.', review: { lessonId: 'sd-redelivery', screenId: 'retry-load', title: 'Retry amplification' } },
        ] },
      }],
    },
    {
      id: 'sd-case-study', title: 'Design review · Report exports', prereqs: ['sd-reliability'],
      sections: [{
        id: 'sd-export-review', title: 'Defend the end-to-end design',
        lessons: [
          {
            id: 'sd-durable-handoff', title: 'Find the missing handoff', minutes: 5,
            screens: [{
              id: 'outbox', title: 'Close the dual-write gap',
              blocks: [
                { type: 'check', prompt: 'Sketch what happens if the API commits job 42, then crashes before it sends the queue message. Which component knows it should run?', answer: 'The job exists but the queue has no message. Without a durable handoff or a recovery scan, the accepted job can stay queued forever.' },
                { type: 'steps', items: [
                  { title: 'Commit the job and dispatch intent', body: 'Insert the job row, caller request key, and an outbox row in one database transaction. A committed outbox row means the job still needs to be announced.' },
                  { title: 'Relay to the queue', body: 'A relay reads pending outbox rows and publishes job IDs. Mark a row sent only after the broker acknowledges publication. A crash between publish and mark can cause a duplicate.' },
                  { title: 'Finish asynchronously', body: 'A worker stores the file and conditionally publishes its result pointer. Polling the status resource exposes that outcome. Duplicate messages reuse the published outcome.' },
                ] },
                { type: 'check', prompt: 'Could sending the message before committing the job solve the handoff?', answer: 'The transaction could still roll back after publication. The worker would receive a message for a job that never existed. A transactional outbox gives the relay only committed work.' },
                { type: 'reading-link', title: 'AWS Prescriptive Guidance · Transactional outbox', href: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html' },
              ],
            }],
          },
          {
            id: 'sd-design-review', title: 'Diagnose a missed deadline', minutes: 5,
            screens: [{
              id: 'incident', title: 'Test the launch decision',
              blocks: [
                { type: 'example', title: 'The API dashboard stays green', body: 'At month-end the API acknowledges almost every job within 100 ms. Meanwhile, only 93% of accepted exports finish inside the promised two minutes. Arrivals hold at 120 jobs/minute, completions at 90, and the oldest waiting job gets older.' },
                { type: 'text', body: 'The completion objective captures the symptom. Queue depth and age show where time accumulates. Break total time into waiting and processing, then inspect worker utilization and storage latency. Adding consumers helps only while downstream resources have room.' },
                { type: 'check', prompt: 'Design review: storage is already saturated. What would you change, and how would you judge the result?', answer: 'Bound concurrent writes and measure storage latency and completion rate. Test a storage improvement or reduce work per export. During overload, cap intake explicitly and track rejected requests separately. Compare completion within two minutes at the same offered load.' },
                { type: 'callout', body: 'For your design review, draw the submission, status, and worker paths. Mark each durable write, circle the operation that can run twice, and name the customer-facing measure you would check after recovery.' },
                readings.monitoring,
                readings.queue,
              ],
            }],
          },
        ],
        quiz: { id: 'sd-export-review-quiz', questions: [
          { id: 'tx', type: 'mc', prompt: 'Which records must share a transaction to close the job-to-queue handoff gap with an outbox?', options: ['The job and its outbox row', 'The queue acknowledgement and browser response', 'The cached title and download'], answer: 0, explanation: 'A committed job carries a durable instruction for the relay to publish its ID.', review: { lessonId: 'sd-durable-handoff', screenId: 'outbox', title: 'The transactional outbox' } },
          { id: 'duplicate', type: 'tf', prompt: 'An outbox relay can publish the same committed job ID twice.', answer: true, explanation: 'The relay can crash after the broker accepts the message and before it marks the outbox row sent.', review: { lessonId: 'sd-durable-handoff', screenId: 'outbox', title: 'The relay crash window' } },
          { id: 'indicator', type: 'mc', prompt: 'Which measure directly shows whether customers receive reports within the promised time?', options: ['Median submission latency', 'Queue depth at midnight', 'Fraction of accepted jobs ready within two minutes'], answer: 2, explanation: 'This measure spans acceptance, waiting, processing, and file publication.', review: { lessonId: 'sd-design-review', screenId: 'incident', title: 'The completion deadline' } },
          { id: 'limit', type: 'mc', prompt: 'More workers increase storage latency with no gain in completions. What should the team test next?', options: ['Increase retries on every storage timeout', 'Bound concurrent writes and measure storage capacity', 'Increase the maximum queue length'], answer: 1, explanation: 'The observation points to a shared storage limit. A controlled concurrency test checks how much work storage can sustain.', review: { lessonId: 'sd-design-review', screenId: 'incident', title: 'Investigate saturation' } },
        ] },
      }],
    },
  ],
}

export const systemDesign = introduce(withPractice(systemDesignBase, systemDesignCases), systemDesignOpening, systemDesignProject)
