import { useState } from 'react'
import { X, Bot } from 'lucide-react'
import type { AgentNodeInput, AgentProvider } from '@/types'
import { useGraphStore } from '@/store/graphStore'

const PROVIDERS: { value: AgentProvider; label: string; color: string }[] = [
  { value: 'claude-code', label: 'Claude Code', color: '#d97706' },
  { value: 'github-copilot', label: 'GitHub Copilot', color: '#7c3aed' },
  { value: 'openai-codex', label: 'OpenAI Codex', color: '#16a34a' },
  { value: 'opencode', label: 'OpenCode', color: '#0ea5e9' },
  { value: 'pi', label: 'Pi', color: '#db2777' },
  { value: 'custom', label: 'Custom', color: '#64748b' },
]

export function AddNodePanel() {
  const { showAddNodePanel, toggleAddNodePanel, addAgentNode } = useGraphStore()
  const [label, setLabel] = useState('')
  const [provider, setProvider] = useState<AgentProvider>('claude-code')
  const [project, setProject] = useState('')
  const [goal, setGoal] = useState('')

  if (!showAddNodePanel) return null

  const handleAdd = () => {
    if (!label.trim()) return
    addAgentNode({
      label: label.trim(),
      provider,
      status: 'idle',
      project: project.trim() || 'my-project',
      goal: goal.trim() || 'No goal specified.',
    } satisfies AgentNodeInput)
    setLabel('')
    setGoal('')
    toggleAddNodePanel()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-[420px] shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-sky-400" />
            <h2 className="text-white font-semibold text-sm">Add Agent Node</h2>
          </div>
          <button onClick={toggleAddNodePanel} className="text-slate-500 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Agent Name *</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Test Runner"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-2 block">Provider</label>
            <div className="grid grid-cols-3 gap-2">
              {PROVIDERS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setProvider(p.value)}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all
                    ${provider === p.value
                      ? 'border-current text-white'
                      : 'border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  style={provider === p.value ? { borderColor: p.color, color: p.color, background: `${p.color}18` } : {}}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Project Path</label>
            <input
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="~/projects/my-app"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Agent Goal</label>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              rows={2}
              placeholder="What should this agent accomplish?"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex gap-3 px-5 pb-5">
          <button
            onClick={toggleAddNodePanel}
            className="flex-1 py-2 rounded-xl border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={!label.trim()}
            className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
          >
            Add Agent
          </button>
        </div>
      </div>
    </div>
  )
}
