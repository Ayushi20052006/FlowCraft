import { useState } from 'react'
import { X, ArrowRightLeft, Mail, Zap } from 'lucide-react'
import type { EdgeKind } from '@/types'
import { useGraphStore } from '@/store/graphStore'

const KIND_OPTIONS: { kind: EdgeKind; label: string; icon: React.ReactNode; desc: string }[] = [
  {
    kind: 'handoff',
    label: 'Handoff',
    icon: <ArrowRightLeft size={14} />,
    desc: 'Pass completed output or context to the next agent.',
  },
  {
    kind: 'message',
    label: 'Message',
    icon: <Mail size={14} />,
    desc: 'Send a structured instruction into the target agent session.',
  },
  {
    kind: 'spawn',
    label: 'Spawn',
    icon: <Zap size={14} />,
    desc: 'Trigger a new sub-agent loop when this node completes.',
  },
]

export function HandoffPanel() {
  const { showHandoffPanel, pendingHandoff, closeHandoffPanel, finaliseHandoff, nodes } = useGraphStore()
  const [kind, setKind] = useState<EdgeKind>('handoff')
  const [payload, setPayload] = useState('')

  if (!showHandoffPanel || !pendingHandoff) return null

  const source = nodes.find((n) => n.id === pendingHandoff.sourceId)
  const target = nodes.find((n) => n.id === pendingHandoff.targetId)

  const handleConfirm = () => {
    finaliseHandoff(payload, kind)
    setPayload('')
    setKind('handoff')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-[420px] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div>
            <h2 className="text-white font-semibold text-sm">Configure Edge</h2>
            <p className="text-slate-400 text-xs mt-0.5">
              {source?.data.label ?? '?'} → {target?.data.label ?? '?'}
            </p>
          </div>
          <button
            onClick={closeHandoffPanel}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Edge kind */}
          <div>
            <label className="text-xs text-slate-400 mb-2 block">Edge Type</label>
            <div className="grid grid-cols-3 gap-2">
              {KIND_OPTIONS.map((opt) => (
                <button
                  key={opt.kind}
                  onClick={() => setKind(opt.kind)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs transition-all
                    ${kind === opt.kind
                      ? 'border-sky-500 bg-sky-900/30 text-sky-300'
                      : 'border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                >
                  {opt.icon}
                  <span className="font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              {KIND_OPTIONS.find((o) => o.kind === kind)?.desc}
            </p>
          </div>

          {/* Payload */}
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Payload / Instructions</label>
            <textarea
              value={payload}
              onChange={(e) => setPayload(e.target.value)}
              rows={3}
              placeholder="e.g. 'Implement the login form component with validation'"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-5 pb-5">
          <button
            onClick={closeHandoffPanel}
            className="flex-1 py-2 rounded-xl border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium transition-colors"
          >
            Create Edge
          </button>
        </div>
      </div>
    </div>
  )
}
