# DSASTRA V1 – Folder Structure

```
dsastra/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Lint, test, build
│       └── deploy.yml             # Docker deploy
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── FOLDER_STRUCTURE.md
│   ├── COMPONENT_TREE.md
│   ├── WIREFRAMES.md
│   └── ROADMAP.md
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                # FastAPI app entry
│   │   ├── core/
│   │   │   ├── config.py          # Settings (pydantic)
│   │   │   ├── security.py        # JWT, password hashing
│   │   │   ├── database.py        # MongoDB connection
│   │   │   └── redis.py           # Redis connection
│   │   ├── models/                # MongoDB document models
│   │   │   ├── user.py
│   │   │   ├── topic.py
│   │   │   ├── progress.py
│   │   │   └── quiz.py
│   │   ├── schemas/               # Pydantic request/response
│   │   │   ├── auth.py
│   │   │   ├── user.py
│   │   │   ├── topic.py
│   │   │   └── progress.py
│   │   ├── api/
│   │   │   ├── deps.py            # Dependencies (get_current_user)
│   │   │   └── v1/
│   │   │       ├── router.py
│   │   │       ├── auth.py
│   │   │       ├── users.py
│   │   │       ├── modules.py
│   │   │       ├── topics.py
│   │   │       ├── progress.py
│   │   │       ├── quiz.py
│   │   │       ├── problems.py
│   │   │       ├── challenges.py
│   │   │       ├── games.py
│   │   │       ├── ai.py
│   │   │       └── galaxy.py
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   ├── progress_service.py
│   │   │   ├── gamification_service.py
│   │   │   └── ai_service.py
│   │   └── seed/
│   │       └── seed_data.py       # Initial topics, quizzes
│   ├── tests/
│   ├── requirements.txt
│   ├── Dockerfile
│   └── pyproject.toml
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── index.css              # Tailwind + design tokens
│   │   ├── components/
│   │   │   ├── ui/                # Button, Card, Input, Badge...
│   │   │   ├── layout/            # Navbar, Sidebar, Footer, PageTransition
│   │   │   ├── home/              # ModuleCards, HeroSection
│   │   │   ├── topic/             # TopicTabs, ExplanationPanel
│   │   │   ├── visualization/     # VizLayout, Controls, MetricsPanel
│   │   │   ├── experiment/        # ExperimentCanvas
│   │   │   ├── quiz/              # QuizEngine, QuestionTypes
│   │   │   ├── dashboard/         # StatsCards, Roadmap, Heatmap
│   │   │   ├── galaxy/            # KnowledgeGalaxy (R3F)
│   │   │   ├── ai/                # AstraTutor floating panel
│   │   │   └── games/             # Game shells
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── GalaxyPage.tsx
│   │   │   ├── ModulePage.tsx
│   │   │   ├── TopicPage.tsx
│   │   │   ├── ProblemPage.tsx
│   │   │   ├── GamesPage.tsx
│   │   │   ├── ChallengesPage.tsx
│   │   │   ├── LeaderboardPage.tsx
│   │   │   └── auth/
│   │   │       ├── LoginPage.tsx
│   │   │       └── RegisterPage.tsx
│   │   ├── visualizations/
│   │   │   ├── engines/
│   │   │   │   ├── ArrayViz.tsx
│   │   │   │   ├── SortingViz.tsx
│   │   │   │   ├── TreeViz.tsx
│   │   │   │   ├── GraphViz.tsx
│   │   │   │   └── BinarySearchViz.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useVisualizationStep.ts
│   │   │   └── types.ts
│   │   ├── three/
│   │   │   ├── GalaxyScene.tsx
│   │   │   ├── Planet.tsx
│   │   │   ├── NebulaBackground.tsx
│   │   │   └── HomeCardScene.tsx
│   │   ├── stores/
│   │   │   ├── authStore.ts
│   │   │   ├── visualizationStore.ts
│   │   │   ├── progressStore.ts
│   │   │   └── aiStore.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useProgress.ts
│   │   │   └── useReducedMotion.ts
│   │   ├── lib/
│   │   │   ├── api.ts             # Axios/fetch client
│   │   │   ├── constants.ts
│   │   │   └── utils.ts
│   │   ├── data/                  # Static seed content (dev fallback)
│   │   │   ├── topics/
│   │   │   └── modules.ts
│   │   └── types/
│   │       └── index.ts
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── package.json
│   └── Dockerfile
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
└── README.md
```
