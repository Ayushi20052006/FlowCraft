import { create } from 'zustand'
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from '@xyflow/react'
import type { AgentNodeData, AgentNodeInput, AgentStatus, EdgeKind, GraphEdgeData, LogEntry } from '@/types'

export type AgentNode = Node<AgentNodeData>
export type GraphEdge = Edge<GraphEdgeData>

interface GraphStore {
  // Graph state
  nodes: AgentNode[]
  edges: GraphEdge[]
  selectedNodeId: string | null

  // Panel state
  showAddNodePanel: boolean
  showHandoffPanel: boolean
  pendingHandoff: { sourceId: string; targetId: string } | null

  // Actions – graph
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  addAgentNode: (data: AgentNodeInput, position?: { x: number; y: number }) => void
  removeNode: (id: string) => void
  selectNode: (id: string | null) => void

  // Actions – agent
  updateAgentStatus: (id: string, status: AgentStatus) => void
  addLog: (id: string, text: string, level?: LogEntry['level']) => void
  updateAgentGoal: (id: string, goal: string) => void
  updateAgentLabel: (id: string, label: string) => void

  // Actions – edges
  openHandoffPanel: (sourceId: string, targetId: string) => void
  closeHandoffPanel: () => void
  finaliseHandoff: (payload: string, kind: EdgeKind) => void

  // Panel toggle
  toggleAddNodePanel: () => void

  // Export / import
  exportGraph: () => string
  importGraph: (json: string) => void
}

const makeId = () => Math.random().toString(36).slice(2, 10)

const DEFAULT_NODES: AgentNode[] = [
  {
    id: 'node-1',
    type: 'agentNode',
    position: { x: 180, y: 220 },
    data: {
      label: 'Orchestrator',
      provider: 'claude-code',
      status: 'idle',
      project: 'my-project',
      goal: 'Break down the feature spec and delegate sub-tasks.',
      logs: [],
      sessionId: makeId(),
    },
  },
  {
    id: 'node-2',
    type: 'agentNode',
    position: { x: 620, y: 100 },
    data: {
      label: 'Frontend Agent',
      provider: 'github-copilot',
      status: 'idle',
      project: 'my-project',
      goal: 'Implement the React UI components.',
      logs: [],
      sessionId: makeId(),
    },
  },
  {
    id: 'node-3',
    type: 'agentNode',
    position: { x: 620, y: 360 },
    data: {
      label: 'Backend Agent',
      provider: 'openai-codex',
      status: 'idle',
      project: 'my-project',
      goal: 'Build the API and database layer.',
      logs: [],
      sessionId: makeId(),
    },
  },
]

const DEFAULT_EDGES: GraphEdge[] = [
  {
    id: 'e1-2',
    source: 'node-1',
    target: 'node-2',
    type: 'graphEdge',
    data: { kind: 'handoff', payload: 'UI task spec' },
    animated: true,
  },
  {
    id: 'e1-3',
    source: 'node-1',
    target: 'node-3',
    type: 'graphEdge',
    data: { kind: 'handoff', payload: 'API task spec' },
    animated: true,
  },
]

export const useGraphStore = create<GraphStore>((set, get) => ({
  nodes: DEFAULT_NODES,
  edges: DEFAULT_EDGES,
  selectedNodeId: null,
  showAddNodePanel: false,
  showHandoffPanel: false,
  pendingHandoff: null,

  onNodesChange: (changes) =>
    set((s) => ({ nodes: applyNodeChanges(changes, s.nodes) as AgentNode[] })),

  onEdgesChange: (changes) =>
    set((s) => ({ edges: applyEdgeChanges(changes, s.edges) as GraphEdge[] })),

  onConnect: (connection) => {
    // Open the handoff panel to let the user configure the edge
    if (connection.source && connection.target) {
      set({ pendingHandoff: { sourceId: connection.source, targetId: connection.target }, showHandoffPanel: true })
    }
  },

  addAgentNode: (data: AgentNodeInput, position = { x: 300 + Math.random() * 200, y: 300 + Math.random() * 200 }) => {
    const id = `node-${makeId()}`
    const fullData: AgentNodeData = {
      label: data.label,
      provider: data.provider,
      status: data.status,
      project: data.project,
      goal: data.goal,
      logs: [],
      sessionId: makeId(),
    }
    const node: AgentNode = {
      id,
      type: 'agentNode',
      position,
      data: fullData,
    }
    set((s) => ({ nodes: [...s.nodes, node] }))
  },

  removeNode: (id) =>
    set((s) => ({
      nodes: s.nodes.filter((n) => n.id !== id),
      edges: s.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
    })),

  selectNode: (id) => set({ selectedNodeId: id }),

  updateAgentStatus: (id, status) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, status } } : n
      ),
    })),

  addLog: (id, text, level = 'info') =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id
          ? {
              ...n,
              data: {
                ...n.data,
                logs: [
                  ...n.data.logs,
                  { id: makeId(), timestamp: new Date(), text, level },
                ],
              },
            }
          : n
      ),
    })),

  updateAgentGoal: (id, goal) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, goal } } : n
      ),
    })),

  updateAgentLabel: (id, label) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, label } } : n
      ),
    })),

  openHandoffPanel: (sourceId, targetId) =>
    set({ pendingHandoff: { sourceId, targetId }, showHandoffPanel: true }),

  closeHandoffPanel: () =>
    set({ showHandoffPanel: false, pendingHandoff: null }),

  finaliseHandoff: (payload, kind) => {
    const { pendingHandoff } = get()
    if (!pendingHandoff) return
    const newEdge: GraphEdge = {
      id: `e-${makeId()}`,
      source: pendingHandoff.sourceId,
      target: pendingHandoff.targetId,
      type: 'graphEdge',
      data: { kind, payload },
      animated: kind === 'spawn',
    }
    set((s) => ({
      edges: addEdge(newEdge, s.edges) as GraphEdge[],
      showHandoffPanel: false,
      pendingHandoff: null,
    }))
  },

  toggleAddNodePanel: () => set((s) => ({ showAddNodePanel: !s.showAddNodePanel })),

  exportGraph: () => {
    const { nodes, edges } = get()
    return JSON.stringify({ nodes, edges }, null, 2)
  },

  importGraph: (json) => {
    try {
      const { nodes, edges } = JSON.parse(json)
      set({ nodes, edges, selectedNodeId: null })
    } catch {
      console.error('Invalid graph JSON')
    }
  },
}))
