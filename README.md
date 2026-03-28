# Lumina

A scalable full-stack AI platform — React + Vite frontend, FastAPI backend.

## Project Structure

```
lumina/
├── frontend/               # React + Vite
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── src/
│       ├── app/            # Routing setup
│       ├── pages/          # Home, Checkout, Success
│       ├── components/     # Navbar, Hero, Features, Demo, Pricing, Footer
│       ├── hooks/          # Custom React hooks
│       ├── services/       # API calls (axios)
│       ├── store/          # State management (zustand)
│       ├── utils/          # Utility functions
│       ├── App.tsx         # Root component + router
│       ├── main.tsx        # Entry point
│       └── index.css       # Global styles (Tailwind v4)
│
├── backend/                # FastAPI
│   ├── main.py
│   └── requirements.txt
│
├── ai-engines/             # AI/ML model integrations
├── data_pipelines/         # Data ingestion & processing
└── packages/               # Shared packages
```

## Tech Stack

- **Frontend**: React 19, Vite 6, TypeScript, Tailwind CSS v4, React Router v7, Zustand, Axios
- **Backend**: FastAPI, Uvicorn, JWT auth
- **Routing**: React Router (replaces Next.js App Router)

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev -- --port 3000
```

Runs at http://localhost:3000

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs at http://localhost:8000

## Key Migrations from Next.js

| Next.js | Vite/React |
|---|---|
| `app/page.tsx` | `src/pages/Home.tsx` |
| `layout.tsx` | `src/App.tsx` |
| `next/link` | `react-router-dom` Link |
| `useRouter` | `useNavigate` |
| API routes | FastAPI backend |
