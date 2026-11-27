import { Plus, Download, Upload, Play, Square, GitGraph } from 'lucide-react'
import { useGraphStore } from '@/store/graphStore'

export function Toolbar() {
  const { toggleAddNodePanel, exportGraph, importGraph, updateAgentStatus, nodes } = useGraphStore()

  const startAll = () => {
    nodes.forEach((n) => {
      if (n.data.status === 'idle' || n.data.status === 'paused') {
        updateAgentStatus(n.id, 'running')
      }
    })
  }

  const stopAll = () => {
    nodes.forEach((n) => {
      if (n.data.status === 'running' || n.data.status === 'paused') {
        updateAgentStatus(n.id, 'idle')
      }
    })
  }

  const handleExport = () => {
    const json = exportGraph()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'flowcraft-graph.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => importGraph(ev.target?.result as string)
      reader.readAsText(file)
    }
    input.click()
  }

  const runningCount = nodes.filter((n) => n.data.status === 'running').length

  return (
    <header className="absolute top-0 left-0 right-0 z-30 flex items-center gap-3 px-5 py-3 bg-[#060d1a]/90 backdrop-blur border-b border-slate-800">
      {/* Brand */}
      <div className="flex items-center gap-2 mr-4">
        <div className="w-7 h-7 rounded-lg bg-sky-600 flex items-center justify-center">
          <GitGraph size={15} className="text-white" />
        </div>
        <div>
          <span className="text-white font-bold text-sm">FlowCraft</span>
          <span className="text-slate-500 text-xs ml-1">dashboard</span>
        </div>
      </div>

      {/* Running badge */}
      {runningCount > 0 && (
        <div className="flex items-center gap-1.5 bg-emerald-900/40 border border-emerald-700/50 rounded-full px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-medium">
            {runningCount} agent{runningCount > 1 ? 's' : ''} running
          </span>
        </div>
      )}

      <div className="flex-1" />

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={startAll}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800/40 hover:bg-emerald-700/50 border border-emerald-700/50 text-emerald-300 text-xs font-medium transition-colors"
        >
          <Play size={12} /> Start All
        </button>
        <button
          onClick={stopAll}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium transition-colors"
        >
          <Square size={12} /> Stop All
        </button>

        <div className="w-px h-5 bg-slate-700 mx-1" />

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium transition-colors"
          title="Export graph JSON"
        >
          <Download size={12} /> Export
        </button>
        <button
          onClick={handleImport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium transition-colors"
          title="Import graph JSON"
        >
          <Upload size={12} /> Import
        </button>

        <div className="w-px h-5 bg-slate-700 mx-1" />

        <button
          onClick={toggleAddNodePanel}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition-colors"
        >
          <Plus size={13} /> Add Agent
        </button>
      </div>
    </header>
  )
}
