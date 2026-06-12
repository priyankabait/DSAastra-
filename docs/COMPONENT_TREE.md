# DSASTRA V1 – UI Component Tree

```
App
├── RouterProvider
│   ├── PageTransition (layout wrapper)
│   │   ├── Navbar
│   │   │   ├── Logo
│   │   │   ├── NavLinks (Home, Learn, Galaxy, Games, Challenges)
│   │   │   ├── StreakBadge
│   │   │   ├── XPIndicator
│   │   │   └── UserMenu / AuthButtons
│   │   │
│   │   ├── [Routes]
│   │   │   │
│   │   │   ├── HomePage
│   │   │   │   ├── AuroraBackground
│   │   │   │   ├── HeroSection
│   │   │   │   │   ├── Headline
│   │   │   │   │   └── CTAButtons
│   │   │   │   └── ModuleCardGrid
│   │   │   │       ├── ModuleCard (Data Structures)
│   │   │   │       │   ├── CardGlow
│   │   │   │       │   ├── Mini3DPreview (R3F)
│   │   │   │       │   └── TopicPreviewList
│   │   │   │       ├── ModuleCard (Algorithms)
│   │   │   │       └── ModuleCard (DSA Games)
│   │   │   │
│   │   │   ├── DashboardPage
│   │   │   │   ├── DashboardHeader
│   │   │   │   ├── StatsGrid
│   │   │   │   │   ├── StatCard (XP)
│   │   │   │   │   ├── StatCard (Level)
│   │   │   │   │   ├── StatCard (Streak)
│   │   │   │   │   └── StatCard (Mastery)
│   │   │   │   ├── MasteryRoadmap
│   │   │   │   │   └── RoadmapNode (×N)
│   │   │   │   ├── ActivityHeatmap
│   │   │   │   ├── RecentProgress
│   │   │   │   └── BadgeShowcase
│   │   │   │
│   │   │   ├── GalaxyPage
│   │   │   │   ├── GalaxyCanvas (R3F)
│   │   │   │   │   ├── NebulaBackground
│   │   │   │   │   ├── StarField
│   │   │   │   │   └── Planet (×topics)
│   │   │   │   │       ├── PlanetMesh
│   │   │   │   │       ├── OrbitRing
│   │   │   │   │       └── PlanetLabel
│   │   │   │   ├── GalaxyHUD
│   │   │   │   │   ├── PlanetInfoPanel
│   │   │   │   │   └── NavigationControls
│   │   │   │   └── GalaxyLegend
│   │   │   │
│   │   │   ├── ModulePage
│   │   │   │   ├── ModuleHeader
│   │   │   │   └── TopicGrid
│   │   │   │       └── TopicCard (×N)
│   │   │   │           ├── ProgressRing
│   │   │   │           ├── MasteryBar
│   │   │   │           └── CompletionChecklist
│   │   │   │
│   │   │   ├── TopicPage
│   │   │   │   ├── TopicHeader
│   │   │   │   │   ├── Breadcrumb
│   │   │   │   │   ├── Title + DifficultyBadge
│   │   │   │   │   └── TopicProgressTracker
│   │   │   │   │       ├── TabCompletion (Explanation ✓)
│   │   │   │   │       ├── TabCompletion (Visuals)
│   │   │   │   │       ├── TabCompletion (Experiment)
│   │   │   │   │       └── TabCompletion (Quizzy)
│   │   │   │   │
│   │   │   │   └── TopicTabs
│   │   │   │       │
│   │   │   │       ├── [Explanation Tab]
│   │   │   │       │   └── ExplanationPanel
│   │   │   │       │       ├── SectionCard (What Is It)
│   │   │   │       │       ├── SectionCard (Why It Exists)
│   │   │   │       │       ├── AnalogyCard
│   │   │   │       │       ├── HowItWorksCard
│   │   │   │       │       ├── ComplexityCards
│   │   │   │       │       ├── ProsConsGrid
│   │   │   │       │       ├── ApplicationsList
│   │   │   │       │       └── InterviewNotesCard
│   │   │   │       │
│   │   │   │       ├── [Visuals Tab] ★ Core
│   │   │   │       │   └── VisualizationLayout
│   │   │   │       │       ├── LeftPanel
│   │   │   │       │       │   ├── StepIndicator
│   │   │   │       │       │   ├── StepTitle
│   │   │   │       │       │   ├── StepDescription
│   │   │   │       │       │   └── LearningNotes
│   │   │   │       │       ├── CenterPanel
│   │   │   │       │       │   ├── VizCanvas (dynamic)
│   │   │   │       │       │   └── VizControls
│   │   │   │       │       │       ├── PrevButton
│   │   │   │       │       │       ├── NextButton
│   │   │   │       │       │       ├── ReplayButton
│   │   │   │       │       │       ├── AutoPlayToggle
│   │   │   │       │       │       └── ProgressRing (Step 4/10)
│   │   │   │       │       └── RightPanel
│   │   │   │       │           └── LiveMetrics
│   │   │   │       │               ├── MetricRow (Comparisons)
│   │   │   │       │               ├── MetricRow (Swaps)
│   │   │   │       │               └── MetricRow (Complexity)
│   │   │   │       │
│   │   │   │       ├── [Experiment Tab]
│   │   │   │       │   └── ExperimentPanel
│   │   │   │       │       ├── OperationToolbar
│   │   │   │       │       ├── InteractiveCanvas
│   │   │   │       │       └── ExperimentStats
│   │   │   │       │
│   │   │   │       └── [Quizzy Tab]
│   │   │   │           └── QuizEngine
│   │   │   │               ├── DifficultySelector
│   │   │   │               ├── QuestionRenderer
│   │   │   │               │   ├── MCQQuestion
│   │   │   │               │   ├── FillBlankQuestion
│   │   │   │               │   ├── DragDropQuestion
│   │   │   │               │   └── PredictStepQuestion
│   │   │   │               ├── QuizProgress
│   │   │   │               └── QuizResults
│   │   │   │                   ├── AccuracyDisplay
│   │   │   │                   ├── XPEarned
│   │   │   │                   └── MasteryUpdate
│   │   │   │
│   │   │   ├── ProblemPage
│   │   │   │   ├── ProblemStatement
│   │   │   │   ├── ExamplesPanel
│   │   │   │   ├── ConstraintsPanel
│   │   │   │   ├── HintsAccordion
│   │   │   │   ├── MonacoEditor
│   │   │   │   └── ProblemVisualization
│   │   │   │
│   │   │   ├── GamesPage
│   │   │   │   └── GameCardGrid
│   │   │   │
│   │   │   ├── ChallengesPage
│   │   │   │   ├── DailyChallenge
│   │   │   │   ├── WeeklyChallenge
│   │   │   │   └── TimedChallenge
│   │   │   │
│   │   │   └── LeaderboardPage
│   │   │       └── LeaderboardTable
│   │   │
│   │   ├── AstraTutor (global floating)
│   │   │   ├── TutorFAB
│   │   │   ├── TutorPanel
│   │   │   │   ├── ChatMessages
│   │   │   │   ├── QuickActions
│   │   │   │   └── ChatInput
│   │   │   └── ContextBadge (current topic)
│   │   │
│   │   └── Footer (minimal)
│   │
│   └── ToastProvider
```

## Shared UI Primitives (`components/ui/`)

| Component | Purpose |
|-----------|---------|
| `Button` | Primary, secondary, ghost variants with glow |
| `Card` | Glassmorphism surface |
| `Badge` | Difficulty, XP, level badges |
| `Input` | Form inputs |
| `ProgressRing` | Circular step progress |
| `MasteryBar` | Horizontal mastery indicator |
| `Tabs` | Topic tab navigation |
| `Tooltip` | Hover hints |
| `Skeleton` | Loading states |
| `AuroraBackground` | Page aurora effect |

## Design Token Usage

All components consume CSS variables from `index.css`:
- `--color-bg-primary`, `--color-accent-purple`, etc.
- Framer Motion variants in `lib/motion.ts`
