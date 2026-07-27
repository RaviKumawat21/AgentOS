# AgentOS

**An AI Operating System where specialized agents collaborate to complete business tasks.**

AgentOS allows users to submit high-level goals. An orchestrator analyzes the request, creates a multi-agent plan, and routes work to specialized agents (Sales, Support, Research, etc.).

> Built for the AI First Hackathon – Summer School '26  
> Team: **Hack Smash** (IIIT Vadodara)

## Features (Current MVP)

- Multi-tenant foundation (Organizations + Users)
- Agent Planner with intelligent routing
- Real LLM-powered output generation (via Groq)
- Clean dark-themed frontend
- FastAPI backend with async SQLAlchemy
- PostgreSQL + Redis + Qdrant + MinIO (infrastructure ready)

## Tech Stack

**Backend**
- FastAPI
- SQLAlchemy 2.0 (async)
- Alembic
- PostgreSQL
- Pydantic v2
- Groq (Llama 3.3 70B)

**Frontend**
- React + TypeScript
- Vite
- Tailwind CSS
- Axios

**Infrastructure**
- Docker Compose
- Redis
- Qdrant
- MinIO

## Project Structure

    AgentOS/
    ├── apps/
    │   └── backend/
    ├── frontend/
    ├── infrastructure/
    └── docker-compose.yml

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker Desktop

### 1. Clone the repository

    git clone https://github.com/RaviKumawat21/AgentOS.git
    cd AgentOS

### 2. Environment Setup
Create a `.env` file in the root with database, Docker and GROQ_API_KEY variables.

### 3. Start Infrastructure

    docker network create agentos-network
    docker compose up -d

### 4. Backend Setup

    cd apps/backend
    python -m venv .venv
    source .venv/Scripts/activate
    pip install -r requirements/base.txt
    pip install openai
    alembic upgrade head
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

Backend: http://localhost:8000  
Swagger: http://localhost:8000/docs

### 5. Frontend Setup

    cd frontend
    npm install
    npm run dev

Frontend: http://localhost:5173

## API Overview

| Method | Endpoint                    | Description                |
|--------|-----------------------------|----------------------------|
| GET    | /api/v1/health              | Health check               |
| GET    | /api/v1/organizations       | List organizations         |
| POST   | /api/v1/organizations       | Create organization        |
| GET    | /api/v1/users               | List users                 |
| POST   | /api/v1/users               | Create user                |
| POST   | /api/v1/agents/plan         | Generate multi-agent plan  |

## How the Agent Planner Works

1. User submits a high-level business goal
2. Orchestrator analyzes the goal and selects relevant agents
3. A structured multi-agent plan is created
4. Specialized agents generate a concrete output
5. Human approval flag is set when needed

## Team

| Name              | Role                     |
|-------------------|--------------------------|
| Sangramjeet Kumar | Team Lead & Backend      |
| Ravi Kumawat      | Frontend & AI Engineer   |

## License

Built for the AI First Hackathon – Summer School '26.