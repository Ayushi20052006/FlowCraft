import { memo, useCallback } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import {
  Bot,
  Play,
  Pause,
  Square,
  Trash2,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Clock,
  Zap,
} from 'lucide-react'
import type { AgentNodeData, AgentProvider, AgentStatus } from '@/types'
import { useGraphStore } from '@/store/graphStore'

const PROVIDER_LABELS: Record<AgentProvider, string> = {
  'claude-code': 'Claude Code',
  'github-copilot': 'GitHub Copilot',
  'openai-codex': 'OpenAI Codex',
  opencode: 'OpenCode',
  pi: 'Pi',
  custom: 'Custom',
}

const PROVIDER_COLORS: Record<AgentProvider, string> = {
  'claude-code': '#d97706',       // amber
  'github-copilot': '#7c3aed',   // violet
  'openai-codex': '#16a34a',     // green
  opencode: '#0ea5e9',           // sky
  pi: '#db2777',                 // pink
  custom: '#64748b',             // slate
}

const STATUS_ICONS: Record<AgentStatus, React.ReactNode> = {
  idle: <Clock size={12} className="text-slate-400" />,
  running: <Zap size={12} className="text-emerald-400 animate-pulse" />,
  paused: <Pause size={12} className="text-yellow-400" />,
  done: <CheckCircle2 size={12} className="text-emerald-400" />,
  error: <AlertCircle size={12} className="text-red-400" />,
}

const STATUS_RING: Record<AgentStatus, string> = {
  idle: 'ring-slate-600',
  running: 'ring-emerald-500',
  paused: 'ring-yellow-500',
  done: 'ring-emerald-700',
  error: 'ring-red-500',
}

type Props = NodeProps & { data: AgentNodeData }

function AgentNodeComponent({ id, data, selected }: Props) {
  const { updateAgentStatus, removeNode, selectNode, addLog } = useGraphStore()

  const handleStart = useCallback(() => {
    updateAgentStatus(id, 'running')
    addLog(id, `Agent "${data.label}" started.`, 'success')
  }, [id, data.label, updateAgentStatus, addLog])

  const handlePause = useCallback(() => {
    updateAgentStatus(id, 'paused')
    addLog(id, `Agent "${data.label}" paused.`, 'warn')
  }, [id, data.label, updateAgentStatus, addLog])

  const handleStop = useCallback(() => {
    updateAgentStatus(id, 'idle')
    addLog(id, `Agent "${data.label}" stopped.`, 'info')
  }, [id, data.label, updateAgentStatus, addLog])

  const handleDelete = useCallback(() => {
    removeNode(id)
  }, [id, removeNode])

  const accent = PROVIDER_COLORS[data.provider]

  return (
    <div
      onClick={() => selectNode(id)}
      className={`relative bg-[#0f172a] border rounded-xl w-64 cursor-pointer transition-all
        ${selected ? 'border-sky-500 shadow-lg shadow-sky-500/20' : 'border-slate-700 hover:border-slate-500'}
        ring-1 ${STATUS_RING[data.status]}`}
    >
      {/* Top accent bar */}
      <div
        className="h-1 rounded-t-xl"
        style={{ background: accent }}
      />

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!bg-slate-500 !w-3 !h-3 !border-slate-700"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-slate-500 !w-3 !h-3 !border-slate-700"
      />

      {/* Header */}
      <div className="flex items-start gap-2 px-3 pt-3 pb-2">
        <div
          className="flex-shrink-0 rounded-lg p-1.5"
          style={{ background: `${accent}22` }}
        >
          <Bot size={16} style={{ color: accent }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-white text-sm truncate">{data.label}</p>
          <p className="text-xs" style={{ color: accent }}>
            {PROVIDER_LABELS[data.provider]}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {STATUS_ICONS[data.status]}
          <span className="text-[10px] text-slate-400 capitalize">{data.status}</span>
        </div>
      </div>

      {/* Goal */}
      <div className="px-3 pb-2">
        <div className="flex items-start gap-1.5">
          <Terminal size={11} className="text-slate-500 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">{data.goal}</p>
        </div>
      </div>

      {/* Project badge */}
      <div className="px-3 pb-2">
        <span className="inline-block text-[10px] bg-slate-800 text-slate-400 rounded px-2 py-0.5 font-mono">
          📁 {data.project}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1.5 px-3 pb-3 pt-1 border-t border-slate-800">
        <button
          onClick={(e) => { e.stopPropagation(); handleStart() }}
          disabled={data.status === 'running'}
          title="Start"
          className="p-1.5 rounded-md bg-emerald-900/40 hover:bg-emerald-700/50 text-emerald-400 disabled:opacity-30 transition-colors"
        >
          <Play size={12} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handlePause() }}
          disabled={data.status !== 'running'}
          title="Pause"
          className="p-1.5 rounded-md bg-yellow-900/40 hover:bg-yellow-700/50 text-yellow-400 disabled:opacity-30 transition-colors"
        >
          <Pause size={12} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleStop() }}
          disabled={data.status === 'idle'}
          title="Stop"
          className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 disabled:opacity-30 transition-colors"
        >
          <Square size={12} />
        </button>
        <div className="flex-1" />
        <button
          onClick={(e) => { e.stopPropagation(); handleDelete() }}
          title="Remove node"
          className="p-1.5 rounded-md bg-red-900/20 hover:bg-red-700/30 text-red-400 transition-colors"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  )
}

export const AgentNode = memo(AgentNodeComponent)
