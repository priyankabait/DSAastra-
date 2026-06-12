# DSASTRA

> Make Data Structures and Algorithms easy, visual, interactive, and enjoyable.

DSASTRA is a premium visual learning platform for Data Structures, Algorithms, Problem Solving, and Competitive Programming fundamentals.

## Features (V1)

- **Learn → Visualize → Experiment → Quiz → Master** learning flow
- **10-step guided visualizations** for every topic
- **Knowledge Galaxy** — 3D Three.js planet navigation
- **Dashboard** with XP, streaks, mastery roadmap, activity heatmap
- **AI Tutor (Astra)** — context-aware floating assistant
- **Gamification** — XP, levels, badges, topic mastery
- **DSA Games** — educational game modules
- **Challenges & Leaderboard** — daily/weekly CP challenges

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, React Three Fiber, Zustand, TanStack Query |
| Backend | FastAPI, MongoDB, Redis |
| Auth | JWT + Refresh Tokens (Google/GitHub OAuth ready) |
| Deploy | Docker, Nginx, GitHub Actions |

## Quick Start

### Prerequisites

- Node.js 22+
- Python 3.12+
- MongoDB & Redis (or use Docker)

### Development

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Mobile (Expo Go + QR code)

```bash
cd mobile
cp .env.example .env   # set EXPO_PUBLIC_API_URL to your PC LAN IP
npm install
npm start              # scan QR with Expo Go app
```

See [mobile/README.md](mobile/README.md) for full setup.

### Firebase Authentication

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** → Sign-in methods: **Email/Password**, **Google**, **GitHub**
3. Register a **Web app** and copy the config values
4. Create `frontend/.env` from `frontend/.env.example` and paste your keys:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

5. (Optional, for API auth) Download a **service account JSON** and set `FIREBASE_SERVICE_ACCOUNT_PATH` in backend `.env`

Restart the frontend after adding `.env`.

API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### Docker

```bash
cp .env.example .env
docker compose up --build
```

Access via [http://localhost](http://localhost)

## Project Structure

```
dsastra/
├── docs/           # Architecture, API, DB design, wireframes, roadmap
├── backend/        # FastAPI application
├── frontend/       # React 19 web application
├── mobile/         # Expo / React Native (Expo Go QR)
├── nginx/          # Reverse proxy config
└── docker-compose.yml
```

## Documentation

| Document | Description |
|----------|-------------|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System architecture diagram & subsystems |
| [DATABASE.md](docs/DATABASE.md) | MongoDB schemas & Redis keys |
| [API.md](docs/API.md) | REST API specifications |
| [FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md) | Complete folder layout |
| [COMPONENT_TREE.md](docs/COMPONENT_TREE.md) | UI component hierarchy |
| [WIREFRAMES.md](docs/WIREFRAMES.md) | Page-by-page wireframes |
| [ROADMAP.md](docs/ROADMAP.md) | Development roadmap |

## Seed Topics (V1)

- **Arrays** — full explanation, 10-step viz, experiment, quiz
- **Binary Search** — complete guided visualization
- **Bubble Sort** — sorting bar visualization

## Deployment Guide

1. Set production env vars (`JWT_SECRET_KEY`, `MONGODB_URL`, OAuth keys)
2. Build: `docker compose -f docker-compose.yml build`
3. Deploy behind Nginx with TLS (Let's Encrypt)
4. Enable GitHub Actions CI on push to `main`
5. Monitor `/health` endpoint

## License

Proprietary — DSASTRA V1
