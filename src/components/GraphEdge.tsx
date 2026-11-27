import { memo } from 'react'
import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type EdgeProps,
} from '@xyflow/react'
import type { GraphEdgeData, EdgeKind } from '@/types'

const KIND_COLOR: Record<EdgeKind, string> = {
  handoff: '#38bdf8',   // sky
  message: '#a78bfa',  // violet
  spawn: '#34d399',    // emerald
}

const KIND_LABEL: Record<EdgeKind, string> = {
  handoff: '⇒ handoff',
  message: '✉ message',
  spawn: '⊕ spawn',
}

type Props = EdgeProps & { data?: GraphEdgeData }

function GraphEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  markerEnd,
}: Props) {
  const kind: EdgeKind = data?.kind ?? 'handoff'
  const color = KIND_COLOR[kind]

  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{ stroke: color, strokeWidth: 2, opacity: 0.8 }}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
            style={{
              color,
              borderColor: color,
              backgroundColor: '#0f172a',
              opacity: 0.95,
            }}
          >
            {KIND_LABEL[kind]}
          </span>
          {data?.payload && (
            <div
              className="mt-0.5 text-[9px] font-mono text-center text-slate-400 max-w-[120px] truncate"
            >
              {data.payload}
            </div>
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  )
}

export const GraphEdge = memo(GraphEdgeComponent)
