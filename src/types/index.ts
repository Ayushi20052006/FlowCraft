// ─── Agent node types ───────────────────────────────────────────────────────

export type AgentProvider =
  | 'claude-code'
  | 'github-copilot'
  | 'openai-codex'
  | 'opencode'
  | 'pi'
  | 'custom'

export type AgentStatus = 'idle' | 'running' | 'paused' | 'done' | 'error'

export interface AgentNodeInput {
  label: string
  provider: AgentProvider
  status: AgentStatus
  project: string
  goal: string
}

export interface AgentNodeData extends AgentNodeInput, Record<string, unknown> {
  logs: LogEntry[]
  sessionId: string
}

// ─── Edge types ──────────────────────────────────────────────────────────────

export type EdgeKind = 'handoff' | 'message' | 'spawn'

export interface GraphEdgeData extends Record<string, unknown> {
  kind: EdgeKind
  payload?: string
}

// ─── Log ─────────────────────────────────────────────────────────────────────

export interface LogEntry {
  id: string
  timestamp: Date
  text: string
  level: 'info' | 'warn' | 'error' | 'success'
}

// ─── Graph state ─────────────────────────────────────────────────────────────

export interface GraphConfig {
  id: string
  name: string
  description: string
  createdAt: Date
}
