import { useLayoutEffect, useMemo, useRef } from 'react'
import { BookOpen, Check, CircleDot, LocateFixed, LockKeyhole } from 'lucide-react'
import ReactFlow, {
  Background,
  BaseEdge,
  ControlButton,
  Controls,
  Handle,
  MarkerType,
  Position,
  useReactFlow,
} from 'reactflow'
import type { Edge, EdgeProps, Node, NodeProps, ReactFlowInstance, XYPosition } from 'reactflow'
import type { Node as SubjectNode } from '../data/content'
import 'reactflow/dist/style.css'

type TopicState = 'locked' | 'available' | 'in-progress' | 'complete'

export type RoadmapTopic = SubjectNode & {
  state: TopicState
  doneSections: number
}

type TopicCardData = {
  topic: RoadmapTopic
  hasDependents: boolean
  active: boolean
  onSelect: (id: string, trigger: HTMLButtonElement) => void
}

const status = {
  locked: { label: 'Locked', Icon: LockKeyhole },
  available: { label: 'Available', Icon: BookOpen },
  'in-progress': { label: 'In progress', Icon: CircleDot },
  complete: { label: 'Complete', Icon: Check },
} satisfies Record<TopicState, { label: string; Icon: typeof BookOpen }>

const cardHeight = 100
const rowGap = 64

function TopicCard({ data }: NodeProps<TopicCardData>) {
  return <TopicButton {...data} />
}

function TopicButton({ topic, active, onSelect, hasDependents, number }: Omit<TopicCardData, 'hasDependents'> & {
  hasDependents?: boolean
  number?: number
}) {
  const { label, Icon } = status[topic.state]

  return (
    <button
      type="button"
      className="roadmap-topic nodrag nopan"
      data-state={topic.state}
      aria-pressed={active}
      aria-controls={active ? 'roadmap-topic-details' : undefined}
      onClick={(event) => onSelect(topic.id, event.currentTarget)}
    >
      {number === undefined && topic.prereqs.length > 0 && <Handle type="target" position={Position.Top} isConnectable={false} />}
      {number !== undefined && <span className="roadmap-topic-number">{String(number).padStart(2, '0')}</span>}
      <span className="roadmap-topic-status"><Icon size={13} aria-hidden="true" />{label}</span>
      <strong>{topic.title}</strong>
      <span className="roadmap-topic-count">{topic.doneSections} / {topic.sections.length} {topic.sections.length === 1 ? 'section' : 'sections'}</span>
      {hasDependents && <Handle type="source" position={Position.Bottom} isConnectable={false} />}
    </button>
  )
}

const nodeTypes = { topic: TopicCard }

function BypassEdge({ id, data, sourceX, sourceY, targetX, targetY, markerEnd, style }: EdgeProps<{ lane: number }>) {
  const path = `M ${sourceX} ${sourceY} V ${sourceY + rowGap / 2} H ${data?.lane} V ${targetY - rowGap / 2} H ${targetX} V ${targetY}`
  return <BaseEdge id={id} path={path} style={style} markerEnd={markerEnd} />
}

const edgeTypes = { bypass: BypassEdge }

function getBypassLane(source: XYPosition, target: XYPosition, positions: XYPosition[], cardWidth: number, columnGap: number) {
  const intermediate = positions.filter(({ y }) => source.y < y && y < target.y)
  const lanes = intermediate.flatMap(({ x }) => [x - columnGap / 2, x + cardWidth + columnGap / 2])
  const middle = (source.x + target.x + cardWidth) / 2
  return lanes
    .filter((lane) => intermediate.every(({ x }) => lane < x - 6 || lane > x + cardWidth + 6))
    .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle))[0]
}

function layoutTopics(topics: RoadmapTopic[], cardWidth: number, columnGap: number) {
  const byId = new Map(topics.map((topic) => [topic.id, topic]))
  const ranks = new Map<string, number>()
  const path = new Set<string>()

  function rankOf(id: string): number {
    const rank = ranks.get(id)
    if (rank !== undefined) return rank
    if (path.has(id)) return 0

    path.add(id)
    const parents = byId.get(id)?.prereqs.filter((parent) => byId.has(parent)) ?? []
    const nextRank = Math.max(0, ...parents.map((parent) => rankOf(parent) + 1))
    path.delete(id)
    ranks.set(id, nextRank)
    return nextRank
  }

  const rows: RoadmapTopic[][] = []
  for (const topic of topics) {
    const rank = rankOf(topic.id)
    const row = rows[rank] ??= []
    row.push(topic)
  }

  const positions = new Map<string, XYPosition>()
  function parentCenter(topic: RoadmapTopic) {
    return topic.prereqs.reduce((sum, id) => sum + (positions.get(id)?.x ?? 0), 0) / Math.max(1, topic.prereqs.length)
  }

  rows.forEach((row, rank) => {
    row.sort((a, b) => parentCenter(a) - parentCenter(b))
    row.forEach((topic, index) => {
      const x = (index - (row.length - 1) / 2) * (cardWidth + columnGap) - cardWidth / 2
      positions.set(topic.id, { x, y: rank * (cardHeight + rowGap) })
    })
  })

  return { ordered: rows.flat(), positions, columns: Math.max(1, ...rows.map((row) => row.length)) }
}

function StartControl({ resetView }: { resetView: (flow: ReactFlowInstance) => void }) {
  const flow = useReactFlow()
  return (
    <ControlButton title="Back to start" aria-label="Back to start" onClick={() => resetView(flow)}>
      <LocateFixed aria-hidden="true" />
    </ControlButton>
  )
}

type SubjectRoadmapProps = {
  topics: RoadmapTopic[]
  selectedId: string | null
  onSelect: TopicCardData['onSelect']
  accent: string
  compact: boolean
  title: string
}

export function TopicCollection({ topics, selectedId, onSelect, view, title }: Pick<SubjectRoadmapProps,
  'topics' | 'selectedId' | 'onSelect' | 'title'> & { view: 'list' | 'grid' }) {
  const collection = useRef<HTMLOListElement>(null)
  useLayoutEffect(() => {
    collection.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [view, selectedId])

  return (
    <ol ref={collection} className="roadmap-collection" data-view={view} aria-label={title + ' topics'}>
      {topics.map((topic, index) => (
        <li key={topic.id}>
          <TopicButton topic={topic} active={topic.id === selectedId} onSelect={onSelect} number={index + 1} />
        </li>
      ))}
    </ol>
  )
}

export function SubjectRoadmap({ topics, selectedId, onSelect, accent, compact, title }: SubjectRoadmapProps) {
  const container = useRef<HTMLDivElement>(null)
  const flow = useRef<ReactFlowInstance | null>(null)
  const cardWidth = compact ? 148 : 212
  const columnGap = compact ? 22 : 40
  const { ordered, positions, columns } = useMemo(
    () => layoutTopics(topics, cardWidth, columnGap),
    [topics, cardWidth, columnGap],
  )
  const edgePairs = ordered.flatMap((topic) => topic.prereqs
    .filter((source) => positions.has(source))
    .map((source) => ({ source, target: topic.id })))
  const hasDependents = new Set(edgePairs.map(({ source }) => source))
  const complete = new Set(topics.filter((topic) => topic.state === 'complete').map((topic) => topic.id))
  const cardPositions = [...positions.values()]

  const nodes: Node<TopicCardData>[] = ordered.map((topic) => ({
    id: topic.id,
    position: positions.get(topic.id)!,
    type: 'topic',
    style: { width: cardWidth, height: cardHeight },
    data: { topic, active: selectedId === topic.id, hasDependents: hasDependents.has(topic.id), onSelect },
  }))

  const edges: Edge[] = edgePairs.map(({ source, target }) => {
    const selected = source === selectedId || target === selectedId
    const color = selected ? accent : complete.has(source) ? '#4B9470' : '#A6A4B6'
    const lane = getBypassLane(positions.get(source)!, positions.get(target)!, cardPositions, cardWidth, columnGap)
    return {
      id: `${source}:${target}`,
      source,
      target,
      type: lane === undefined ? 'smoothstep' : 'bypass',
      data: lane === undefined ? undefined : { lane },
      style: { stroke: color, strokeWidth: selected ? 2.5 : 1.6 },
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 13, height: 13 },
      zIndex: selected ? 1 : 0,
    }
  })

  function resetView(instance: ReactFlowInstance) {
    if (!container.current) return
    const { clientWidth } = container.current
    const mapWidth = columns * (cardWidth + columnGap) - columnGap
    const zoom = columns <= 2 ? Math.max(0.15, Math.min(1, (clientWidth - 24) / mapWidth)) : 1
    const first = nodes[0]?.position.x ?? -cardWidth / 2
    const center = columns <= 2 ? 0 : first + cardWidth / 2
    void instance.setViewport({ x: clientWidth / 2 - center * zoom, y: compact ? 36 : 48, zoom })
  }

  return (
    <div
      ref={container}
      className="subject-roadmap-map"
      role="region"
      aria-label={`${title} prerequisite map`}
      onFocus={(event) => {
        const button = event.target
        const instance = flow.current
        if (!(button instanceof HTMLButtonElement) || !instance || !button.matches('.roadmap-topic:focus-visible')) return
        const canvas = event.currentTarget.getBoundingClientRect()
        const card = button.getBoundingClientRect()
        if (card.top >= canvas.top && card.bottom <= canvas.bottom && card.left >= canvas.left && card.right <= canvas.right) return
        const viewport = instance.getViewport()
        void instance.setViewport({
          ...viewport,
          x: viewport.x + canvas.left + (canvas.width - card.width) / 2 - card.left,
          y: viewport.y + canvas.top + (canvas.height - card.height) / 2 - card.top,
        })
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onInit={(instance) => {
          flow.current = instance
          resetView(instance)
        }}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        deleteKeyCode={null}
        panOnScroll
        zoomOnScroll={false}
        zoomOnDoubleClick={false}
        minZoom={0.15}
        maxZoom={1.5}
      >
        <Background gap={22} size={1.2} color="#E0DCED" />
        <Controls position="top-right" showInteractive={false} fitViewOptions={{ padding: 0.16, maxZoom: 1 }}>
          <StartControl resetView={resetView} />
        </Controls>
      </ReactFlow>
    </div>
  )
}
