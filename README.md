# GraphCode Dashboard

> **Graph Engineering, Simplified** — a web dashboard inspired by [GraphCode](https://github.com/scgopi/GraphCode) that lets you visually orchestrate multi-agent AI coding workflows on an interactive canvas.

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black)
![React Flow](https://img.shields.io/badge/@xyflow/react-12-ff4785)
![Zustand](https://img.shields.io/badge/Zustand-5-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white)

---

## ✨ Features

| Feature | Description |
|---|---|
| **Visual Canvas** | Drag-and-drop agent nodes on an infinite React Flow canvas |
| **Multi-Provider Nodes** | Claude Code, GitHub Copilot, OpenAI Codex, OpenCode, Pi, Custom |
| **Edge Handoffs** | Configure Handoff / Message / Spawn edges between agents |
| **Orchestration Controls** | Per-node Start / Pause / Stop + global Start All / Stop All |
| **Session Logs** | Per-node log stream with inject-from-UI capability |
| **Detail Sidebar** | Edit agent name, goal, and inspect session logs inline |
| **Export / Import** | Save and reload your entire graph as portable JSON |
| **Running Indicator** | Live badge in the toolbar showing active agent count |

---

## 🏗 Project Structure

```
graphcode-dashboard/
├── src/
│   ├── components/
│   │   ├── AgentNode.tsx        # Custom React Flow node
│   │   ├── GraphEdge.tsx        # Custom animated edge with labels
│   │   ├── GraphCanvas.tsx      # Main ReactFlow canvas
│   │   ├── Toolbar.tsx          # Top navigation bar
│   │   ├── NodeDetailSidebar.tsx # Right-side detail panel
│   │   ├── HandoffPanel.tsx     # Modal to configure edges
│   │   └── AddNodePanel.tsx     # Modal to add agent nodes
│   ├── store/
│   │   └── graphStore.ts        # Zustand global state
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── favicon.svg
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

Open **http://localhost:5173** in your browser.

---

## 🎨 How to Use

### Adding an Agent Node
Click **+ Add Agent** in the toolbar → fill in name, provider, project path, and goal → click **Add Agent**.

### Connecting Agents
Drag from the right handle of one node to the left handle of another. A modal will appear to configure the **edge type** and **payload**.

| Edge Type | Meaning |
|---|---|
| **Handoff** | Pass completed output/context to the next agent |
| **Message** | Send a structured instruction into the target agent |
| **Spawn** | Trigger a new agent sub-loop when this node completes |

### Controlling Agents
Use the **▶ / ⏸ / ■** buttons on each node, or **Start All / Stop All** in the toolbar.

### Viewing Details
Click any node to open the **right sidebar** — edit the goal, rename the agent, or inject log entries.

### Exporting / Importing
Use **Export** to save the graph as `graphcode-graph.json`. Use **Import** to reload any previously exported graph.

---

## 🔗 Inspired By

- [GraphCode](https://github.com/scgopi/GraphCode) by [@scgopi](https://github.com/scgopi) — the macOS multi-agent canvas and daemon
- [React Flow / @xyflow](https://reactflow.dev/) — the graph canvas library
- [Zustand](https://zustand-demo.pmnd.rs/) — global state management
- [Lucide Icons](https://lucide.dev/) — icon set
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
