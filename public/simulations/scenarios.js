// Each scenario owns its state. A decision records the values at the time of the request.
const step = (heading, fields, answer) => ({heading, fields, answer})
const route = (dest, result, first, second, blocked=false) => ({dest,result,first,second,blocked})
const total = values => values.reduce((a,b)=>a+b,0)
const nodes = ['A','B','C']
const distribution = (counts,label) => counts.map((n,i)=>[nodes[i],n+' '+label])
const scenarios = {
  caching: {
    title:'Caching & invalidation', hub:'Cache lookup', verb:'Read report',
    intro:'A cache keeps a temporary copy of a result. Two people can read report 17 with just one database lookup. What if someone edits the original while the copy is still valid?',
    rules:{ttl:'Expiry only', invalidate:'Invalidate on write'},
    actions:['Rename report','+30 s','+60 s'],
    goal:'Read twice, rename the report, then read the old title. Get the fresh title back without resetting.',
    hint:'Start with Expiry only. After a stale read, advance 60 seconds and read again.',
    lesson:'A hit avoids a database read. A miss fetches the current title and starts a 60-second lifetime. Hits do not extend that deadline. Expiry limits the life of this copy, but a recent edit can remain invisible until the deadline.',
    compare:'Repeat with Invalidate on write. Editing removes the copy immediately, so the next visitor pays for a database read and gets the latest version. This model assumes writes and invalidations succeed in order. In a real service an older read can finish late and put stale data back.',
    initial:()=>({version:1,copy:0,expires:0,reads:0,hits:0}),
    action(s,i) {
      if(i){s.now+=i*30;return 'Clock at '+s.now+' s. '+(s.now>=s.expires?'The next read needs the database.':'The cached copy is still valid.')}
      s.version++
      if(s.rule==='invalidate') s.copy=0
      return 'Saved title v'+s.version+'. '+(s.copy && s.expires>s.now?'The old copy is still available.':'No valid copy remains.')
    },
    endpoints:s=>[['Cache',s.copy && s.expires>s.now?'Title v'+s.copy:'Empty',s.hits+' hits'],['Database','Title v'+s.version,s.reads+' reads']],
    metrics:s=>[['Clock',s.now+' s'],['Life left',s.copy?Math.max(0,s.expires-s.now)+' s':'—'],['DB reads saved',s.hits]],
    send(s){
      const hit=!!s.copy && s.now<s.expires
      const first=step('Can the copy answer?',{Copy:s.copy?'v'+s.copy:'None',Clock:s.now+' s',Expiry:s.copy?s.expires+' s':'—'},hit?'The copy is valid by time. The cache does not check the database version on a hit.':'The copy is missing or expired. Read the database and keep the result for 60 seconds.')
      if(hit) s.hits++
      else {s.reads++;s.copy=s.version;s.expires=s.now+60}
      const stale=s.copy!==s.version
      if(stale) s.sawStale=true
      if(!stale && s.sawStale) s.solved=true
      return route(hit?0:1,(hit?'Hit':'Miss')+' · v'+s.copy+(stale?' stale':''),first,
        step('Which title does the visitor see?',{Stored:'v'+s.version,Returned:'v'+s.copy,Result:stale?'Stale':'Fresh'},stale?'The database changed while the old copy was still valid. Advance the clock past expiry to force a fresh lookup.':hit?'The visitor gets the current title from cache. No database read was needed.':'The database returned the latest title and filled the cache.'))
    }
  },
  queues: {
    title:'Message queues & backpressure',hub:'Queue gate',verb:'Submit job',
    intro:'A queue holds work until a worker can take it. Here the queue has three places. Each worker can finish one job when you run a tick. Watch what happens when producers send faster than workers drain the queue.',
    rules:{pause:'Pause producer',reject:'Reject overflow'},
    actions:['Run one tick','Toggle 1 / 2 workers'],
    goal:'Fill all three slots, try a fourth job, then drain the queue and get another job accepted.',
    hint:'Submit four jobs before running a tick. In pause mode, click the same producer again after making room.',
    lesson:'This queue is first in, first out. A full queue signals backpressure. In pause mode the producer keeps one unsent job and retries it on the next click. In reject mode the job fails immediately. This lab has no automatic retry or durable storage.',
    compare:'Compare one worker with two. Submitting two jobs for every tick and finishing only one grows the backlog by one per tick until the queue fills. More slots delay the first rejection. More processing capacity changes the rate at which the queue drains.',
    initial:()=>({pending:[],held:{},workers:1,done:0,next:1,failed:0}),
    action(s,i){
      if(i){s.workers=3-s.workers;return s.workers+' worker(s) will run on the next tick.'}
      const batch=s.pending.splice(0,s.workers)
      s.done+=batch.length;s.now++
      return batch.length?'Completed '+batch.join(', ')+'. The oldest jobs leave first.':'No queued work this tick.'
    },
    endpoints:s=>[['FIFO queue',s.pending.length+' / 3 slots',s.done+' finished']],
    metrics:s=>[...Array.from({length:3},(_,i)=>[i?'Slot '+(i+1):'Next out',s.pending[i]||'Empty']),['Workers',s.workers],['Rejected',s.failed]],
    button:(s,i)=>s.held[i]?'Retry '+s.held[i]:'Submit job',
    send(s,i){
      const id=s.held[i] || 'J'+s.next++
      const count=s.pending.length,full=count===3,wait=s.rule==='pause'
      if(full){s.full=true;if(wait)s.held[i]=id;else s.failed++}
      else {s.pending.push(id);delete s.held[i];if(s.full)s.solved=true}
      return route(0,full?(wait?'Wait':'Rejected'):'Queued '+id,
        step('Is there room for '+id+'?',{Queued:count,Capacity:3,Free:3-count},'Only a worker tick removes jobs. Time spent watching this explanation leaves the queue unchanged.'),
        step('Who owns the job now?',{Job:id,Depth:s.pending.length,Owner:full?(wait?'Sender':'None'):'Queue'},full?(wait?'The producer holds this job. Run a tick and retry it before creating another job for this user.':'The queue rejected this job. The next click creates a new job.'):'The job joins the tail. Acceptance means queued, not completed.'),full)
    }
  },
  replication: {
    title:'Database replication',hub:'Read router',verb:'Read order',
    intro:'Replication keeps copies of the same data on different machines. A primary can confirm a write before a replica applies it. Route an order lookup and see how two healthy machines can give different answers.',
    rules:{replica:'Read replica',primary:'Read primary',session:'Read your writes'},
    actions:['Maya writes','Apply one change','Catch up replica'],
    goal:'Read an older version from the replica, then bring it up to date and confirm a fresh read.',
    hint:'Choose Read replica, let Maya write, then read. Apply the change and read once more.',
    lesson:'Versions stand for committed changes in order. This asynchronous replica applies one version per step. The gap counts outstanding changes, not seconds. Routing every read to the primary avoids this lag in our model, but adds load there.',
    compare:'With Read your writes, Maya remembers her latest acknowledged version. If the replica is behind that version, she reads the primary. Noah did not make that write, so his read can still be stale. A session guarantee is different from always seeing the newest global version.',
    initial:()=>({primary:1,replica:1,seen:1}),
    action(s,i){
      if(!i){s.seen=++s.primary;return 'Maya received confirmation for v'+s.primary+'. The replica has not applied it yet.'}
      s.replica=Math.min(s.primary,s.replica+(i===1?1:s.primary))
      return 'Replica now serves v'+s.replica+'. '+(s.primary-s.replica)+' changes remain.'
    },
    endpoints:s=>[['Primary','Order v'+s.primary,'Accepts writes'],['Replica','Order v'+s.replica,'Read only']],
    metrics:s=>[['Primary','v'+s.primary],['Replica','v'+s.replica],['Changes behind',s.primary-s.replica]],
    send(s,i){
      const need=s.rule==='session' && i===0?s.seen:1
      const main=s.rule==='primary'||s.replica<need
      const version=main?s.primary:s.replica, stale=version<s.primary
      if(stale)s.stale=true
      else if(s.stale)s.solved=true
      return route(main?0:1,'v'+version+(stale?' stale':' fresh'),
        step('Which copy can serve this read?',{Minimum:'v'+need,Replica:'v'+s.replica,Route:main?'Primary':'Replica'},s.rule==='primary'?'All reads go to the writer.':s.rule==='session'?'The replica must have applied at least this user’s last confirmed write. Otherwise the request goes to the primary.':'This policy reads the replica even if the writer is ahead.'),
        step('Did the reader see the latest write?',{Latest:'v'+s.primary,Read:'v'+version,Result:stale?'Stale':'Fresh'},stale?'The read succeeded, but the replica is behind. Apply the missing changes and try again.':'This read matches the primary’s latest committed version.'))
    }
  },
  hashing: {
    title:'Consistent hashing',hub:'Key router',verb:'Find key',
    intro:'A hash maps a key to a number. Consistent hashing places keys and nodes on a circle. Walk clockwise from the key to the first node. When membership changes, only part of the circle changes owner.',
    rules:{ring:'Consistent hash ring',mod:'Modulo hashing'},
    actions:['Add / remove C','Next key'],
    goal:'Find a key that moves to C and another that stays in place when C joins.',
    hint:'On the ring, look up position 72 before and after adding C. Then compare position 95 with and without C.',
    lesson:'The circle has 100 positions. A owns the arc ending at 15 and B the one ending at 55. Adding C at 85 transfers positions 56 through 85 from A to C. Positions above 85 still wrap around to A. We use fixed sample hashes so you can check every decision by hand.',
    compare:'Modulo hashing uses hash % node count. Adding a node changes that divisor for every key. The movement counter compares the same 100 sample positions with two and three nodes. Real rings often give each machine multiple virtual positions to even out ownership. Changing a mapping does not migrate stored data automatically.',
    initial:()=>({size:2,key:72,observed:{}}),
    action(s,i){
      if(i){const keys=[72,95,34,15,60];s.key=keys[(keys.indexOf(s.key)+1)%keys.length];return 'Selected hash '+s.key+'. Any user can look up this same key.'}
      s.size=5-s.size
      return s.size===3?'C joined at 85. Look up the same key again.':'C left. Compare the route with the three-node pool.'
    },
    endpoints:s=>nodes.slice(0,s.size).map((n,i)=>['Node '+n,s.rule==='ring'?'Position '+[15,55,85][i]:'Index '+i,Array.from({length:100},(_,k)=>owner(s.rule,k,s.size)).filter(o=>o===i).length+' keys']),
    metrics:s=>[['Hash',s.key],['Nodes',s.size],['Moved if C toggles',Array.from({length:100},(_,k)=>owner(s.rule,k,2)!==owner(s.rule,k,3)).filter(Boolean).length+' / 100']],
    send(s){
      const key=s.key, dest=owner(s.rule,key,s.size), other=owner(s.rule,key,5-s.size),ring=s.rule==='ring'
      if(s.observed[key] && s.observed[key]!==s.size){if(other===dest)s.stayed=true;else if([dest,other].includes(2))s.moved=true}
      s.observed[key]=s.size
      s.solved=s.stayed&&s.moved
      return route(dest,'Node '+nodes[dest],
        step(ring?'Where does the clockwise walk stop?':'What is the remainder?',{Hash:key,Nodes:s.size,Owner:nodes[dest]},ring?'Start at '+key+' and take the first position at or above it. '+(key>[15,55,85][s.size-1]?'Wrap past 99 to A at 15.':'Stop at '+[15,55,85][dest]+'.'):key+' % '+s.size+' = '+dest+'. Use that zero-based index.'),
        step('What if C changes membership?',{'2 nodes':nodes[owner(s.rule,key,2)],'3 nodes':nodes[owner(s.rule,key,3)],Change:dest===other?'Stays':'Moves'},'This key '+(dest===other?'keeps its owner':'moves between nodes')+'. The active pool sends it to '+nodes[dest]+'.'))
    }
  },
  breaker: {
    title:'Circuit breakers',hub:'Circuit breaker',verb:'Call service',
    intro:'A circuit breaker stops calling a failing dependency for a while. Here a product page can still load without recommendations. Watch the breaker distinguish a failed call from a call it never attempts.',
    rules:{two:'Open after 2 failures',three:'Open after 3 failures'},
    actions:['Toggle service health','+5 s'],
    goal:'Open the breaker, skip a call, then recover with a successful probe.',
    hint:'Call twice while the service is down, then call once more. Restore health, advance five seconds and send the probe.',
    lesson:'Closed means calls pass through. Open means the breaker immediately uses a fallback. Once the five-second cooldown expires, the next request tests the service in the half-open state. A failed probe starts another cooldown.',
    compare:'Try three consecutive failures instead of two. The higher threshold tolerates a longer transient problem before it opens, at the cost of more failed calls during a sustained outage. This model serializes probes. A real service can also bound concurrent probes and use a rolling error rate.',
    initial:rule=>({threshold:rule==='two'?2:3,up:false,failures:0,until:null,calls:0,skips:0}),
    action(s,i){
      if(i){s.now+=5;return 'Time '+s.now+' s. State is '+breakerState(s)+'. Only a request can test recovery.'}
      s.up=!s.up
      return 'Recommendations are '+(s.up?'healthy':'down')+'. The breaker learns about health only through a call.'
    },
    endpoints:s=>[['Provider',s.up?'Healthy':'Down',s.calls+' calls']],
    metrics:s=>[['Breaker',breakerState(s)],['Failures',s.failures],['Cooldown',Math.max(0,s.until-s.now)+' s'],['Skipped',s.skips]],
    send(s){
      const state=breakerState(s), skip=state==='Open', before=s.failures
      if(skip)s.skips++
      else {
        s.calls++
        if(s.up){s.until=null;s.failures=0;if(state==='Half-open'&&s.skips)s.solved=true}
        else if(++s.failures>=s.threshold)s.until=s.now+5
      }
      const result=skip?'Skipped':s.up?'Success':'Failed'
      return route(0,result,
        step('May this call leave the gateway?',{State:state,Failures:before,Action:skip?'Skip':state==='Half-open'?'Probe':'Call'},skip?'The cooldown is active. Return the product page without recommendations.':state==='Half-open'?'The cooldown expired. One test call can check the provider.':'Closed permits a call even if the last one failed.'),
        step('What state follows this decision?',{Result:result,Calls:s.calls,State:breakerState(s)},skip?'No upstream request was sent. Skips do not extend the cooldown.':s.up?'The provider answered. Clear the consecutive failure count.':s.until!==null?'The call failed. Open for five seconds and serve the fallback.':'The provider failed. Serve a fallback and count the failure.'),skip)
    }
  },
  sharding: {
    title:'Database sharding',hub:'Shard router',verb:'Write order',
    intro:'Sharding divides a dataset among databases. The shard key determines which database owns each record. Try placing orders from one busy store and see how the key affects both writes and later reports.',
    rules:{shop:'By store ID',order:'By order ID',range:'By order range'},
    actions:['Write 6 Maya orders','Inspect Maya’s report'],
    goal:'Spread one store’s orders across all three shards, then inspect its report.',
    hint:'Choose By order ID, write six Maya orders, then inspect the report. Compare with By store ID.',
    lesson:'Each user represents one store. Store IDs start at 1. Orders start at 1 and increase globally. For clarity, the two ID rules use the raw ID modulo three. Range routing puts IDs 1–4 on A, 5–8 on B and all later IDs on C.',
    compare:'Routing by store keeps a store report local, but one popular store can dominate a shard. Routing by order ID spreads consecutive writes. Without a separate store index, a report filtered only by store must ask every shard. Range routing makes the newest range a potential hotspot.',
    initial:()=>({counts:[0,0,0],maya:[0,0,0]}),
    action(s,i){
      if(!i){for(let n=0;n<6;n++) writeOrder(s,0);return 'Six new orders from Maya. Her counts on A, B and C are '+s.maya.join(', ')+'.'}
      s.solved=s.maya.every(n=>n>0)
      return (s.rule==='shop'?'Read B only.':'Query A, B and C for store 1, then combine the results.')+' Maya has '+total(s.maya)+' orders.'
    },
    endpoints:s=>distribution(s.counts,'orders').map(([n,v],i)=>['Shard '+n,v,s.maya[i]+' from Maya']),
    metrics:s=>[['Orders',total(s.counts)],['Busiest shard',Math.max(...s.counts)],['Report fan-out',s.rule==='shop'?1:3]],
    send(s,i){
      const {id,dest}=writeOrder(s,i)
      const key=s.rule==='shop'?i+1:id
      return route(dest,'Shard '+nodes[dest],
        step('Which value determines the owner?',{Store:i+1,Order:id,Key:key},s.rule==='shop'?'Every order from this store uses the same key.':'The new order ID determines its location, regardless of the store.'),
        step('Where will the row be stored?',{Key:key,Shard:nodes[dest],Rows:s.counts[dest]},s.rule==='range'?'The order falls in the '+['1–4','5–8','9 and above'][dest]+' range.':key+' % 3 = '+dest+'. Index 0 maps to A, 1 to B and 2 to C.'))
    }
  }
}
function owner(rule,key,size){
  if(rule==='mod')return key%size
  const found=[15,55,85].slice(0,size).findIndex(position=>position>=key)
  return found<0?0:found
}
function breakerState(s){
  return s.until===null?'Closed':s.now<s.until?'Open':'Half-open'
}
function writeOrder(s,user){
  const id=total(s.counts)+1
  const dest=s.rule==='shop'?(user+1)%3:s.rule==='order'?id%3:id<=4?0:id<=8?1:2
  s.counts[dest]++
  if(user===0)s.maya[dest]++
  return {id,dest}
}
