import type { CaseStudy } from './expand'

export const systemDesignCases = {
  "sd-objectives": {
    "question": "What does a fast report mean to the person waiting?",
    "mechanism": "Start a timer when the user requests a report and stop when the first useful result is visible. A server can finish its own work quickly while the user waits for a queue, a download or a slow render.",
    "example": "Of 1,000 reports, 940 finish within two seconds, forty more within four and twenty take ten. A goal of 95% within two seconds permits fifty slow reports. Sixty missed the deadline, so ten more must meet it. Improving the fastest hundred does nothing for this goal.",
    "prompt": "The team removes two seconds from the twenty slowest requests. Does the goal pass?",
    "feedback": "Those twenty still take eight seconds. The fraction within two seconds remains 94%. Investigate the cases near the deadline as well as severe delays."
  },
  "sd-rates": {
    "question": "Will the morning rush fit on one server?",
    "mechanism": "Convert totals into a rate over the interval that matters. A day has 86,400 seconds, but payroll users may all open the same dashboard within minutes of a notification.",
    "example": "A service handles 864,000 daily reads, averaging ten per second. If 60,000 arrive in five minutes, that window averages 200 per second. With a stable mean service time of 0.25 seconds, roughly fifty requests are in service on average at that rate. Provisioning exactly fifty slots leaves little room for bursts.",
    "prompt": "Mean service time doubles during a database slowdown. What changes?",
    "feedback": "At the same throughput demand, average concurrency needed rises to 100. If slots stay fixed, requests wait and the observed end-to-end latency grows further."
  },
  "sd-routing": {
    "question": "Why does equal request count produce unequal work?",
    "mechanism": "A router can distribute arrivals evenly while one destination receives longer jobs. Compare active work and queue time alongside the count of requests sent.",
    "example": "Two instances each receive ten requests at once. One receives ten 50 ms reads. The other receives nine such reads and one five-second export. Their total requested service times are 0.5 and 5.45 seconds. With a single serial worker on each instance, the order of that export determines how many reads wait behind it.",
    "prompt": "Would adding a third instance guarantee fast reads?",
    "feedback": "It adds capacity but can still mix slow exports with reads. Separate queues or reserved read capacity address interference directly."
  },
  "sd-caching": {
    "question": "When does a second server see the first server’s work?",
    "mechanism": "A cache hit requires the right key in the store consulted by the current request. Follow the request through the router before assuming a previous read warmed its cache.",
    "example": "Two instances alternate serving six reads of the same title. Starting empty, separate local caches produce two database reads as each instance warms once. A shared cache needs just one if reads happen in sequence and entries remain valid. A shared store also adds a network dependency to each lookup.",
    "prompt": "What if all six reads begin before the first fill completes?",
    "feedback": "All six may miss. Coordinating concurrent fills for the same key can reduce duplicate work, but that coordination must cover the instances sharing the load."
  },
  "sd-cache-rename": {
    "question": "When is an old value allowed back in?",
    "mechanism": "Attach a revision number to each title. A cache that remembers the newest committed revision can reject a late fill carrying an older revision, provided the comparison and write happen together.",
    "example": "A reader fetches revision seven. An editor commits eight and publishes a minimum acceptable revision of eight. The late reader offers seven. The store compares seven with eight and rejects the write. If invalidation simply deleted all version information, this protection would disappear.",
    "prompt": "What if the revision marker expires before a slow reader returns?",
    "feedback": "The store loses its lower bound. Bound the lifetime of stale work or validate against an authoritative revision before accepting a fill. Account for delays in publishing new revisions too."
  },
  "sd-cache-load": {
    "question": "How many misses can the database tolerate?",
    "mechanism": "Reserve database capacity for writes and other traffic before allocating the remainder to cache misses. Work backwards from the remaining budget to the hit rate required.",
    "example": "A database sustains 300 operations per second under a test workload. Reserve 100 for other work. At 2,000 report reads per second and one database operation per miss, at most 200 can miss. Divide 200 by 2,000 to get a 10% miss allowance. The hit rate must reach at least 90% just to stay within that estimate.",
    "prompt": "Each miss now makes two queries. What rate is needed?",
    "feedback": "Only 100 misses fit, or 5% of reads. A 95% hit rate consumes the entire remaining budget, leaving no extra margin."
  },
  "sd-replicas": {
    "question": "Why did a saved title appear to revert?",
    "mechanism": "A successful primary write and a replica applying that write are separate events. A read routed between them can show an older version even while replication is healthy.",
    "example": "At 10:00:00 the primary acknowledges revision 42. At 10:00:01 a replica still serves 41. At 10:00:03 it applies 42. Carrying the required revision with the editor’s next request lets the service wait briefly for a sufficiently current replica or read from the primary.",
    "prompt": "Would a fixed one-second delay guarantee the new title?",
    "feedback": "No. This replica took three seconds and future lag can differ. Use evidence about the applied revision when freshness is required."
  },
  "sd-shards": {
    "question": "Can equal storage hide an overloaded shard?",
    "mechanism": "A partition key determines which requests compete for the same capacity. Count work per key as well as bytes stored per machine.",
    "example": "Four shards hold equal row counts. One large workspace sends 700 of 1,000 reads each second and its data lives on shard one. The remaining traffic spreads equally across the other three. Each machine can serve 400 reads per second. Total capacity looks generous while the first shard receives 300 more than it can serve.",
    "prompt": "Will adding an empty fifth shard fix the hot workspace?",
    "feedback": "Only if work moves. Consider isolating or subdividing the hot key and account for any queries that must combine its partitions."
  },
  "sd-job-api": {
    "question": "What does an accepted export promise?",
    "mechanism": "A long operation needs a durable identity. Return an acceptance response only after the system can find the job again, and distinguish that response from evidence of completion.",
    "example": "The service saves job 73 as queued and returns a status location. A worker marks it running, uploads the finished file and then records success. If upload fails, the status must not promise a downloadable file. A client reopening the page can recover the result from the job record.",
    "prompt": "The response disappears after the job is saved. What should a retry return?",
    "feedback": "Use a stable request identity scoped to the caller to recover job 73. Creating another job would repeat work the user requested once."
  },
  "sd-worker-capacity": {
    "question": "How long until this queue empties?",
    "mechanism": "Workers spend part of their capacity on arriving jobs. Only the remaining throughput can reduce the existing backlog. Use the same time unit for both quantities.",
    "example": "Eight workers finish one export every four seconds each. Together they complete two per second. New exports arrive at 1.5 per second, leaving half a job per second to reduce a backlog of 300. Dividing by 0.5 gives 600 seconds, or ten minutes, under steady conditions.",
    "prompt": "Two workers stop. When will the backlog disappear?",
    "feedback": "Six workers complete 1.5 per second, exactly matching arrivals. The backlog stays level on average. A drain requires extra throughput or fewer arrivals."
  },
  "sd-idempotency": {
    "question": "Which operation must happen only once?",
    "mechanism": "Define the business effect separately from message delivery. Multiple requests can represent the same purchase while two identical purchases may be intentional.",
    "example": "A customer submits order 39. The service commits its receipt but the network drops the reply. The same customer retries with the original operation key. A uniqueness rule and stored result allow the second request to return the first receipt. A different cart under that key must be rejected as inconsistent.",
    "prompt": "Why avoid deduplicating only by cart contents?",
    "feedback": "A customer may buy the same items tomorrow. A new intent deserves a new key even if the contents match."
  },
  "sd-redelivery": {
    "question": "Where can a worker crash safely?",
    "mechanism": "Mark the instant the business change commits and the later instant the queue receives acknowledgement. A crash between them can cause a second delivery after a successful change.",
    "example": "A worker grants ten credits and records the event ID in one database transaction. It exits before acknowledgement. A replacement worker receives the same event and sees the committed ID, so it acknowledges without granting more credits. If the record had been saved separately before the grant, a crash could lose the credit entirely.",
    "prompt": "What changes if the effect is an external email?",
    "feedback": "A local transaction cannot commit an external send. Use a durable send request and provider deduplication where available, and document what happens when delivery is uncertain."
  },
  "sd-durable-handoff": {
    "question": "Why can a saved order have no shipping job?",
    "mechanism": "A database write and publishing to a queue are separate operations. Writing a pending event alongside the order gives a relay something durable to retry.",
    "example": "The checkout transaction saves order 51 and an outbox row describing its shipment. The broker is unavailable for ten minutes. Once it recovers, a relay reads the pending row and sends it. A crash after sending but before marking the row delivered can still produce a duplicate.",
    "prompt": "What would you monitor besides the total pending count?",
    "feedback": "The age of the oldest pending event reveals one stuck order even when newer rows keep moving. Consumers should also recognize a repeated event ID."
  },
  "sd-design-review": {
    "question": "Would this design survive a cold start?",
    "mechanism": "Review the proposed system one dependency at a time. Write down a measurable promise, the first saturated resource and what users experience while that resource recovers.",
    "example": "At 800 reads per second and a 95% hit rate, forty reads reach storage. Storage can handle 160. A cache restart can raise demand to 800, five times that capacity. Reserve room for writes, limit concurrent fills and prefer an explicit delay for nonessential reports over exhausting the database pool.",
    "prompt": "If forty storage slots per second are reserved for writes, what steady hit rate is necessary?",
    "feedback": "Only 120 misses per second fit. Divide 120 by 800 to get 15% misses, requiring at least 85% hits with one read per miss. Test the recovery period separately from this steady estimate."
  }
} satisfies Record<string, CaseStudy>
