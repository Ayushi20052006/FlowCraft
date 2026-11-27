import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { useGraphStore } from '@/store/graphStore'
import { AgentNode } from './AgentNode'
import { GraphEdge } from './GraphEdge'
import { NodeDetailSidebar } from './NodeDetailSidebar'
import { HandoffPanel } from './HandoffPanel'
import { AddNodePanel } from './AddNodePanel'
import { Toolbar } from './Toolbar'

const nodeTypes: NodeTypes = {
  agentNode: AgentNode as unknown as NodeTypes['agentNode'],
}

const edgeTypes: EdgeTypes = {
  graphEdge: GraphEdge as unknown as EdgeTypes['graphEdge'],
}

export function GraphCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useGraphStore()

  return (
    <div className="w-screen h-screen bg-[#060d1a] relative">
      <Toolbar />
      <div className="pt-14 h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          defaultEdgeOptions={{
            type: 'graphEdge',
          }}
          proOptions={{ hideAttribution: false }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#1e293b"
          />
          <Controls
            className="!bg-[#0f172a] !border-slate-700 !text-slate-300"
          />
          <MiniMap
            className="!bg-[#0f172a] !border-slate-700"
            nodeColor="#1e3a5f"
            maskColor="rgba(6,13,26,0.7)"
          />
        </ReactFlow>
      </div>
      <NodeDetailSidebar />
      <HandoffPanel />
      <AddNodePanel />
    </div>
  )
}
