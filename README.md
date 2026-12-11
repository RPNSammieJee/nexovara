# NEXOVARA

**Research intelligence, reimagined.**

NEXOVARA is an AI research workspace for exploring documents, investigating complex
questions and generating evidence-backed insights.

> **Status: Phase 1 (frontend foundation) is complete. Backend, document ingestion,
> retrieval and real AI answers are NOT built yet.** Every number, document, project,
> answer and agent run in the app is demo data or a simulation.

## What exists today

- Responsive app shell with sidebar navigation and a mobile drawer
- Dashboard: hero, stat cards, activity chart (custom SVG), assistant panel,
  recent projects and latest activity
- Research Workspace: chat UI with mock answers, numbered citations and a sources panel
- Knowledge Library: document cards with search and file-type filters (upload is a placeholder)
- Projects: cards with status filters, search and sorting
- AI Agents: workflow cards with simulated step-by-step runs
- Settings: profile, accent color and reduce-motion, saved in the browser only
- Analytics: a "planned" page, nothing is measured yet
- Loading, empty and error states throughout

## What is not built yet

Backend (FastAPI), database, authentication, document upload and parsing, retrieval,
LLM integration, real agents, evaluation and deployment. See the roadmap below.

## Tech stack

React, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React.
No paid services or API keys are required.

## Run locally

Requires Node.js (LTS).

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Checks:

```bash
npm run build
npm run lint
```

## Architecture notes

- Components never import mock data directly. They call functions in `src/services/`,
  so connecting the real backend later means changing that folder, not every page.
- TypeScript types in `src/types/` are designed to map onto future API schemas.

## Roadmap

1. Frontend foundation (done)
2. FastAPI backend: config, health endpoint, typed schemas
3. Persistence and authentication
4. Document ingestion: upload validation, PDF extraction, chunking, metadata
5. Retrieval and citations
6. Research assistant connected to retrieval
7. Agent workflows
8. Evaluation: retrieval quality, citation accuracy, faithfulness
9. Docker, CI and deployment
10. Portfolio release