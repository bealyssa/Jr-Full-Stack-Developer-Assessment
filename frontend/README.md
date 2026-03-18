# Task Management Frontend (React + TypeScript)

Minimal React + TypeScript frontend for the practical exam.

## Setup

From this folder:

```bash
npm install
```

## Run (dev)

1) Start the backend first (from the backend folder):

```bash
npm run dev
```

2) Start the frontend (from this folder):

```bash
npm run dev
```

## API integration

This Vite app proxies:

- `/tasks` → `http://localhost:4000`
- `/health` → `http://localhost:4000`

So the frontend code can call `fetch('/tasks')` without CORS configuration.
