import { securityLabs, type SecurityLabId } from "./securityLabs"
import { ShieldCheck, Network, Timer, DatabaseZap, ListOrdered, Copy, Orbit, Unplug, Split } from 'lucide-react'

const securityCards = Object.fromEntries(Object.entries(securityLabs).map(([id, lab]) =>
  [id, { title: lab.title, description: lab.description, icon: ShieldCheck }]
)) as Record<SecurityLabId, { title: string; description: string; icon: typeof ShieldCheck }>

export const labs = {
  'load-balancing': { title: 'Load balancing', icon: Network, description: 'Follow one request, then keep a slow server from filling its queue.' },
  'rate-limiting': { title: 'Rate limiting', icon: Timer, description: 'Spend a user’s tokens and see when the next request gets through.' },
  caching: { title: 'Caching & invalidation', icon: DatabaseZap, description: 'Rename a report and find out why a reader still sees the old title.' },
  queues: { title: 'Queues & backpressure', icon: ListOrdered, description: 'Fill a queue, pause a producer and retry a job when space opens.' },
  replication: { title: 'Database replication', icon: Copy, description: 'Read a freshly updated order before the replica catches up.' },
  hashing: { title: 'Consistent hashing', icon: Orbit, description: 'Add a node to the ring and see which keys change owners.' },
  breaker: { title: 'Circuit breakers', icon: Unplug, description: 'Stop calls to a failing service and test when it can recover.' },
  sharding: { title: 'Database sharding', icon: Split, description: 'Compare shard keys and trace a busy store’s orders across databases.' },
  ...securityCards,
}

export type LabId = keyof typeof labs
export function isLab(id: string): id is LabId {
  return Object.hasOwn(labs, id)
}

export function isSecurityLab(id: string): id is SecurityLabId {
  return Object.hasOwn(securityLabs, id)
}

export function labSource(id: LabId) {
  if (isSecurityLab(id)) return '/labs/' + id
  return id === 'load-balancing' || id === 'rate-limiting'
    ? `/simulations/${id}.html`
    : `/simulations/lab.html?topic=${id}`
}
