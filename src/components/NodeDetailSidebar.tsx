import { useState } from 'react'
import { X, Terminal, Edit3, Save } from 'lucide-react'
import { useGraphStore } from '@/store/graphStore'
import type { LogEntry } from '@/types'

const LOG_COLORS: Record<LogEntry['level'], string> = {
  info: 'text-slate-400',
  warn: 'text-yellow-400',
  error: 'text-red-400',
  success: 'text-emerald-400',
}

export function NodeDetailSidebar() {
  const { selectedNodeId, nodes, selectNode, updateAgentGoal, updateAgentLabel, addLog } = useGraphStore()
  const node = nodes.find((n) => n.id === selectedNodeId)

  const [editingGoal, setEditingGoal] = useState(false)
  const [goalDraft, setGoalDraft] = useState('')
  const [editingLabel, setEditingLabel] = useState(false)
  const [labelDraft, setLabelDraft] = useState('')
  const [logInput, setLogInput] = useState('')

  if (!node) return null
  const { data } = node

  const startGoalEdit = () => {
    setGoalDraft(data.goal)
    setEditingGoal(true)
  }
  const saveGoal = () => {
    updateAgentGoal(node.id, goalDraft)
    setEditingGoal(false)
  }
  const startLabelEdit = () => {
    setLabelDraft(data.label)
    setEditingLabel(true)
  }
  const saveLabel = () => {
    updateAgentLabel(node.id, labelDraft)
    setEditingLabel(false)
  }
  const sendLog = () => {
    if (!logInput.trim()) return
    addLog(node.id, logInput.trim(), 'info')
    setLogInput('')
  }

  return (
    <aside className="absolute right-0 top-0 h-full w-72 bg-[#0d1424]/95 backdrop-blur border-l border-slate-800 z-20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-sky-400" />
          {editingLabel ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                value={labelDraft}
                onChange={(e) => setLabelDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && saveLabel()}
                className="bg-slate-800 border border-sky-500 text-white text-sm rounded px-2 py-0.5 w-32 focus:outline-none"
              />
              <button onClick={saveLabel} className="text-sky-400 hover:text-sky-300">
                <Save size={12} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <span className="text-white text-sm font-semibold">{data.label}</span>
              <button onClick={startLabelEdit} className="text-slate-500 hover:text-slate-300 transition-colors">
                <Edit3 size={11} />
              </button>
            </div>
          )}
        </div>
        <button onClick={() => selectNode(null)} className="text-slate-500 hover:text-white transition-colors">
          <X size={15} />
        </button>
      </div>

      {/* Meta */}
      <div className="px-4 py-3 border-b border-slate-800 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Provider</span>
          <span className="text-slate-300 font-mono">{data.provider}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Status</span>
          <span className={`capitalize font-mono ${
            data.status === 'running' ? 'text-emerald-400' :
            data.status === 'error' ? 'text-red-400' :
            data.status === 'done' ? 'text-emerald-600' :
            'text-slate-400'
          }`}>{data.status}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Project</span>
          <span className="text-slate-300 font-mono truncate max-w-[140px]">{data.project}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Session ID</span>
          <span className="text-slate-500 font-mono">{data.sessionId.slice(0, 8)}</span>
        </div>
      </div>

      {/* Goal */}
      <div className="px-4 py-3 border-b border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-500">Goal</span>
          {!editingGoal && (
            <button onClick={startGoalEdit} className="text-slate-500 hover:text-slate-300 transition-colors">
              <Edit3 size={11} />
            </button>
          )}
        </div>
        {editingGoal ? (
          <div className="space-y-2">
            <textarea
              autoFocus
              value={goalDraft}
              onChange={(e) => setGoalDraft(e.target.value)}
              rows={3}
              className="w-full bg-slate-900 border border-sky-500 text-white text-xs rounded-lg px-2 py-1.5 resize-none focus:outline-none"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setEditingGoal(false)}
                className="flex-1 py-1 rounded text-slate-400 border border-slate-700 text-xs hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveGoal}
                className="flex-1 py-1 rounded bg-sky-600 text-white text-xs hover:bg-sky-500 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-300 leading-relaxed">{data.goal}</p>
        )}
      </div>

      {/* Logs */}
      <div className="flex-1 flex flex-col overflow-hidden px-4 py-3">
        <span className="text-xs text-slate-500 mb-2">Session Logs</span>
        <div className="flex-1 overflow-y-auto space-y-1 font-mono">
          {data.logs.length === 0 && (
            <p className="text-xs text-slate-600 italic">No logs yet...</p>
          )}
          {[...data.logs].reverse().map((log) => (
            <div key={log.id} className="text-[11px] leading-tight">
              <span className="text-slate-600">{log.timestamp.toLocaleTimeString()} </span>
              <span className={LOG_COLORS[log.level]}>{log.text}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-2 pt-2 border-t border-slate-800">
          <input
            value={logInput}
            onChange={(e) => setLogInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendLog()}
            placeholder="Inject log entry..."
            className="flex-1 bg-slate-900 border border-slate-700 text-white text-xs rounded px-2 py-1 focus:outline-none focus:border-sky-500 transition-colors placeholder-slate-600"
          />
          <button
            onClick={sendLog}
            className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs hover:bg-slate-700 transition-colors"
          >
            ↵
          </button>
        </div>
      </div>
    </aside>
  )
}
