# sk-ui-agent: Agent-User Interaction Framework

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/drskai20/sk-ui-agent1)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
sk-ui-agent is a production-grade framework designed to bridge the gap between LLM-powered Agents and Modern Web Applications. It provides a unified, bi-directional event stream to enable **Generative UI**, **Human-in-the-Loop (HITL)** interactions, and **Subagent Orchestration** within a standard React/Next.js stack.

---

## 🏗 Architecture Overview

The sk-ui-agent architecture is built on the principle of **Atomic Interaction Events**. Unlike traditional request-response cycles, sk-ui-agent treats every agent thought, tool call, or UI change as an event in a continuous stream.

### Core Components
- **Transport Layer**: Powered by **Server-Sent Events (SSE)** via Next.js Edge Runtime. Provides persistent, low-latency communication for streaming text and dynamic UI components.
- **Protocol Engine**: A JSON-based schema that encapsulates:
  - `Messages`: Textual content and metadata.
  ies.
  - `Actions`: Non-textual triggers (Render UI, Request Approval, Subagent Task).
- **Component Registry**: A mapping system where the LLM can request specific UI components by ID, which the frontend renders dynamically.
- **State Synchronizer**: A shared-state layer (using Nanostores) that ensures consistency across multiple chat windows or subagent tabs.

---

## 🔄 Project Workflow: The Lifecycle of a Request

sk-ui-agent follows a 5-stage lifecycle for every user interaction.

### Stage 1: Intent Extraction (Client $\rightarrow$ Gateway)
The user submits a prompt. The frontend validates the input and establishes a persistent SSE connection. The request is wrapped in a `TaskContext` and sent to the protocol gateway.

### Stage 2: Agent Reasoning & Context Retrieval
The Agent identifies the user's goal. It queries the **Context Store** (Vector DB or RAG) to gather relevant facts. The framework ensures that the Agent's "thinking" can be streamed back to the user in real-time.

### Stage 3: Action Dispatch (Generative UI)
When the Agent decides a tool or a UI update is needed, it emits an `Action` event.
- **Generative UI**: The framework injects a specific component (e.g., a Data Table or Approval Modal) into the chat stream.
- **Subagent Task**: The framework spawns a secondary agent task for complex, multi-step operations.

### Stage 4: Human-in-the-Loop (HITL) Gate
For high-stakes actions (e.g., "Delete Database", "Pay Invoice"), the protocol halts the agent's execution and triggers an **Approval Request**. The action remains pending until the human provides a signed authorization token.

### Stage 5: State Synchronization & Finalization
Once the action is completed, the final state is synced across all active components, and the event loop is closed or returned to a "listening" state.

---

## 🛠 Open-Source & Free Production Stack

This project is built entirely using open-source and free-tier friendly technologies to ensure zero-cost scaling for developers.

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | Full-stack React framework |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| **Communication** | [Server-Sent Events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) | Real-time streaming |
| **State Management** | [Nanostores](https://github.com/szuo-tomop/nanostores) | Ultra-lightweight state sync |
| **Deployment** | [Vercel](https://vercel.com/) / [Netlify](https://www.netlify.com/) | Free-tier hosting & Edge Functions |
| **Database/Auth** | [Supabase](https://supabase.com/) | Open-source Firebase alternative |
| **CI/CD** | [GitHub Actions](https://github.com/features/actions) | Automated testing and deployment |

---

## 🚀 Production Deployment Guide

Follow these steps to deploy the sk-ui-agent framework to a production environment.

### 1. Version Control & CI/CD
- **Repository**: Initialize a Git repository and connect to GitHub.
- **Workflow**: Every `push` to the `main` branch triggers a GitHub Action to run `npm run lint` and `npm run build`.

### 2. Environment Configuration
Create a `.env.local` file with the following production-ready keys:
```bash
NEXT_PUBLIC_APP_URL=https://your-app-domain.com
OPENAI_API_KEY=your_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_secret_key
```

### 3. Deployment (Vercel/Netlify)
1. Connect your GitHub repository to the Vercel Dashboard.
2. Set the **Framework Preset** to `Next.js`.
3. Add the **Environment Variables** from your local setup.
4. Deploy. Vercel will automatically handle the deployment of the **Edge Runtime** for your SSE endpoints.

### 4. Production Monitoring
- **Logs**: Use Vercel's built-in log streaming for debugging SSE connections.
- **Performance**: Monitor "Time to First Token" (TTFT) to ensure the Agent's stream is not being delayed by network overhead.

---

## 📝 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
