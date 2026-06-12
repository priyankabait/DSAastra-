# DSASTRA V1 – System Architecture

## Overview

DSASTRA is a full-stack visual learning platform for Data Structures and Algorithms. The system follows a modular monolith architecture with clear separation between presentation, application, and data layers.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   React 19  │  │ Three.js /  │  │   Zustand   │  │   TanStack Query    │ │
│  │  + Vite     │  │ R3F Galaxy  │  │   State     │  │   Server Cache      │ │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         └────────────────┴────────────────┴─────────────────────┘           │
│                                    │ HTTPS / WSS                             │
└────────────────────────────────────┼─────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           EDGE / REVERSE PROXY                               │
│                         Nginx (TLS, gzip, static)                            │
└────────────────────────────────────┬─────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          APPLICATION LAYER                                   │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                     FastAPI Application                               │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐ │   │
│  │  │   Auth   │ │ Learning │ │ Progress │ │  Quiz    │ │ AI Tutor   │ │   │
│  │  │  Module  │ │  Module  │ │  Module  │ │  Module  │ │  (Astra)   │ │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘ │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐               │   │
│  │  │ Problems │ │  Games   │ │ Leader-  │ │  Content │               │   │
│  │  │  Module  │ │  Module  │ │  board   │ │  CMS     │               │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘               │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────┬─────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            DATA LAYER                                        │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────────┐  │
│  │    MongoDB      │    │     Redis       │    │   Object Storage (S3)   │  │
│  │  Primary Store  │    │  Sessions,      │    │   Assets, 3D models     │  │
│  │  Users, Topics, │    │  Cache, Rate    │    │                         │  │
│  │  Progress, Quiz │    │  Limiting       │    │                         │  │
│  └─────────────────┘    └─────────────────┘    └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL SERVICES                                    │
│  Google OAuth │ GitHub OAuth │ OpenAI/LLM API (Astra Tutor)                  │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Core Subsystems

### 1. Authentication Service
- JWT access tokens (15 min) + refresh tokens (7 days)
- OAuth2 flows for Google and GitHub
- Redis-backed refresh token rotation
- Role-based access: `student`, `admin`

### 2. Content Delivery
- Topics stored as structured JSON documents in MongoDB
- Each topic: explanation, 10-step visualization config, experiment schema, quiz bank
- CDN-served static assets for 3D models and illustrations

### 3. Visualization Engine (Client-Side)
- Step-based state machine per algorithm/DS
- Three.js for 3D (galaxy, trees, graphs)
- Canvas/SVG for 2D (arrays, sorting bars)
- Real-time metrics computed from visualization state

### 4. Progress & Gamification
- Event-sourced progress updates (quiz completed, step viewed, experiment done)
- XP formula: `base_xp × difficulty_multiplier × accuracy_bonus`
- Mastery score: weighted average of quiz (40%), experiments (25%), problems (25%), time (10%)

### 5. AI Tutor (Astra)
- Floating panel, context-aware (current topic/step)
- Backend proxy to LLM with rate limiting
- Conversation history stored per user/topic

## Data Flow: Learn → Visualize → Experiment → Quiz

```
User selects topic
       │
       ▼
┌──────────────┐     GET /topics/{slug}      ┌──────────────┐
│  Explanation │ ◄────────────────────────── │   MongoDB    │
└──────┬───────┘                             └──────────────┘
       │
       ▼
┌──────────────┐     Step state (client)     ┌──────────────┐
│   Visuals    │ ─── metrics, playback ───► │  Viz Engine  │
└──────┬───────┘                             └──────────────┘
       │ POST /progress/step-completed
       ▼
┌──────────────┐                             ┌──────────────┐
│  Experiment  │ ─── user mutations ───────► │ Local State  │
└──────┬───────┘                             └──────────────┘
       │ POST /progress/experiment
       ▼
┌──────────────┐     POST /quiz/submit      ┌──────────────┐
│    Quizzy    │ ──────────────────────────► │   Scoring    │
└──────┬───────┘                             └──────────────┘
       │ mastery update
       ▼
┌──────────────┐
│   Dashboard  │ ◄── Galaxy unlock, XP, streak
└──────────────┘
```

## Security

| Concern | Mitigation |
|---------|------------|
| XSS | CSP headers, sanitized markdown rendering |
| CSRF | SameSite cookies for refresh tokens |
| Rate limiting | Redis sliding window per IP/user |
| JWT theft | Short-lived access tokens, refresh rotation |
| OAuth | State parameter, PKCE where applicable |

## Scalability (V1 → V2)

- V1: Single FastAPI instance, MongoDB replica set optional
- V2: Horizontal API scaling behind Nginx, read replicas, WebSocket for live leaderboard
- Visualization remains client-side (no server render bottleneck)

## Technology Decisions

| Choice | Rationale |
|--------|-----------|
| MongoDB | Flexible schema for topic content, quiz variants, progress blobs |
| Redis | Session cache, leaderboard sorted sets, rate limits |
| Zustand | Lightweight client state for viz playback without Redux boilerplate |
| TanStack Query | Server state caching, optimistic progress updates |
| R3F | Declarative Three.js, React lifecycle integration |
