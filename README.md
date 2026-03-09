# AI-Driven Data Processing Tool

An intelligent demo platform that ingests operational data, detects anomalies, summarizes trends, and generates decision-support insights using a mix of analytics rules and AI-style narrative output.

## Demo Highlights
- Upload or process structured business data
- KPI dashboard for volume, quality, and performance trends
- Anomaly detection for outliers and failed records
- AI-generated summary cards and executive insights
- Recommendation engine for next-best actions
- Clean React frontend + Node/Express backend

## Tech Stack
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, TypeScript
- Charts/UI: Recharts, CSS modules/simple styles
- Data layer: in-memory demo dataset (easy to replace with Postgres or Supabase)
- AI layer: pluggable insight service (swap with OpenAI, Azure OpenAI, or Gemini)

## Project Structure
- `frontend/` React dashboard
- `backend/` Express API
- `data/` sample CSV dataset
- `docs/` project description and solution notes
- `screenshots/` demo images

## Local Setup
### 1) Backend
```bash
cd backend
npm install
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend expects backend at `http://localhost:4000`.

## Example API Endpoints
- `GET /api/health`
- `GET /api/metrics`
- `GET /api/anomalies`
- `GET /api/insights`
- `GET /api/recommendations`

## Production Notes
For a real deployment, replace the in-memory data service with:
- object storage / S3 / Google Drive ingestion
- queue-based processing
- Postgres for record persistence
- vector store + LLM layer for document Q&A
- audit logs and role-based access control
