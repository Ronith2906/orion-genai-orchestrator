# 🌌 Orion: Autonomous GenAI Orchestrator

[![CI](https://github.com/Ronith2906/orion-genai-orchestrator/actions/workflows/ci.yml/badge.svg)](https://github.com/Ronith2906/orion-genai-orchestrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)

> **A self-directing, multimodal AI agent system that autonomously reasons, plans, executes, and learns.**

Orion orchestrates specialized agents (Planner, Analyst, Writer, Memory Manager, Evaluator) over a task graph, integrates RAG for long-term memory, and exposes a real-time web UI. The MVP demonstrates a research → analysis → written summary loop with stubs for speech and evaluation.

---

## ✨ Features

- 🤖 **Autonomous Agent Orchestration** - Multi-agent system with specialized roles
- 🧠 **Long-term Memory (RAG)** - Vector database integration for persistent knowledge
- 📊 **Task Graph Planning** - LangGraph-powered workflow management
- 🎯 **Goal-Driven Execution** - Natural language task input with automated breakdown
- 🔄 **Real-time Streaming** - WebSocket-based live updates
- 🎨 **Modern Web UI** - Next.js + Tailwind CSS interface
- 🐳 **Containerized** - Docker Compose for easy deployment
- 🔧 **Extensible Architecture** - Plugin-ready tools and agents

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Web UI (Next.js)                      │
│                    http://localhost:3000                     │
└───────────────────────────┬─────────────────────────────────┘
                            │
                    REST API / WebSocket
                            │
┌───────────────────────────┴─────────────────────────────────┐
│                    FastAPI Backend                          │
│                  http://localhost:8000                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Planner   │→ │   Analyst    │→ │    Writer    │      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
│         ↓                ↓                  ↓               │
│  ┌─────────────────────────────────────────────────┐       │
│  │           Memory Manager (RAG)                   │       │
│  └─────────────────────────────────────────────────┘       │
│         ↓                                                    │
│  ┌─────────────────────────────────────────────────┐       │
│  │              Evaluator                           │       │
│  └─────────────────────────────────────────────────┘       │
├─────────────────────────────────────────────────────────────┤
│  Tools: Web Search, RAG Retriever, Code Executor           │
└─────────────────────────────────────────────────────────────┘
```

![Architecture Diagram](docs/architecture.png)

---

## 🚀 Tech Stack

### Backend
- **FastAPI** - High-performance async API
- **Python 3.11+** - Modern Python features
- **LangChain/LangGraph** - Agent orchestration framework
- **Pydantic** - Data validation and settings
- **Pinecone** - Vector database for RAG

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client

### DevOps
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD pipeline
- **pnpm** - Fast, efficient package manager

---

## 🏃 Quick Start

### Prerequisites
- **Python 3.11+**
- **Node.js 20+**
- **pnpm 9+** (or npm)
- **Docker** (optional)

### Local Development

#### 1. Clone the repository
```bash
git clone https://github.com/Ronith2906/orion-genai-orchestrator.git
cd orion-genai-orchestrator
```

#### 2. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your API keys
```

#### 3. Install dependencies
```bash
# Install Node.js dependencies
pnpm install

# Install Python dependencies
pip install -r apps/api/requirements.txt
```

#### 4. Run the development servers
```bash
# Option 1: Run both servers concurrently
pnpm dev

# Option 2: Run separately in different terminals
# Terminal 1 - API
cd apps/api
uvicorn app.main:app --reload --port 8000

# Terminal 2 - Web
cd apps/web
pnpm dev
```

#### 5. Open your browser
- **Frontend:** http://localhost:3000
- **API Docs:** http://localhost:8000/docs

---

### Docker Deployment

```bash
# Build and run all services
docker compose up --build

# Run in detached mode
docker compose up -d

# View logs
docker compose logs -f

# Stop services
docker compose down
```

---

## 📖 Usage

### Basic Task Execution

1. Navigate to http://localhost:3000
2. Enter your goal in natural language:
   ```
   Research the top 10 AI startups in healthcare and generate a 3-slide summary
   ```
3. Click **Run Task**
4. Orion will:
   - Break down the goal into subtasks (Planner)
   - Research and gather information (Analyst + Web Search)
   - Generate the summary (Writer)
   - Evaluate quality (Evaluator)

### API Usage

```python
import requests

# Submit a task
response = requests.post("http://localhost:8000/run", json={
    "goal": "Analyze the latest trends in quantum computing"
})
print(response.json())
```

```bash
# Health check
curl http://localhost:8000/health
```

---

## 🗂️ Project Structure

```
orion-genai-orchestrator/
├── apps/
│   ├── api/                    # FastAPI backend
│   │   ├── app/
│   │   │   ├── agents/         # Specialized AI agents
│   │   │   ├── tools/          # External integrations
│   │   │   ├── core/           # Settings, graph logic
│   │   │   └── main.py         # API entrypoint
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   └── web/                    # Next.js frontend
│       ├── app/                # Pages and layouts
│       ├── components/         # React components
│       ├── lib/                # Utilities
│       ├── package.json
│       └── Dockerfile
├── packages/
│   └── shared/                 # Shared types/utils
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI
├── docs/                       # Documentation
├── docker-compose.yml
├── package.json                # Workspace root
├── pnpm-workspace.yaml
└── README.md
```

---

## 🛣️ Roadmap

### Phase 1: MVP (Current)
- [x] Basic agent scaffolding
- [x] FastAPI backend with WebSocket
- [x] Next.js frontend with Tailwind
- [x] Docker Compose setup
- [x] CI/CD pipeline

### Phase 2: Core Functionality
- [ ] LangGraph task orchestration
- [ ] Pinecone RAG integration
- [ ] OpenAI/Anthropic LLM integration
- [ ] Web search tool (Tavily/SerpAPI)
- [ ] Streaming responses

### Phase 3: Advanced Features
- [ ] ElevenLabs speech synthesis
- [ ] Multi-modal input (images, PDFs)
- [ ] Agent memory persistence
- [ ] Custom tool creation
- [ ] Fine-tuned evaluation models

### Phase 4: Production
- [ ] Authentication & authorization
- [ ] Rate limiting & caching
- [ ] Monitoring (Prometheus/Grafana)
- [ ] Kubernetes deployment
- [ ] API versioning

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Contact

**Sylvester Ronith Reagan**

- 📍 Location: San Francisco, CA
- 📧 Email: [ronith.reagan@gmail.com](mailto:ronith.reagan@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/ronithreagan](https://linkedin.com/in/ronithreagan)
- 🐙 GitHub: [@Ronith2906](https://github.com/Ronith2906)

---

## 🙏 Acknowledgments

- **LangChain** - Agent orchestration framework
- **FastAPI** - Modern Python web framework
- **Next.js** - React framework
- **Vercel** - Deployment platform

---

<p align="center">Made with ❤️ by Ronith Reagan | ⭐ Star this repo if you find it useful!</p>



