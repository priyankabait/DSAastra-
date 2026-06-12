export interface Gamification {
  xp: number
  level: number
  coins: number
  current_streak: number
  longest_streak: number
}

export interface User {
  id: string
  email: string
  username: string
  display_name: string
  avatar_url?: string
  gamification: Gamification
}

export interface TopicSummary {
  slug: string
  title: string
  description: string
  difficulty: string
  module_slug: string
  category: string
  order: number
  xp_reward: number
}

export interface HowItWorksStep {
  title: string
  body: string
}

export interface ExplanationContent {
  what_is_it: string
  why_it_exists: string
  real_world_analogy: string
  how_it_works: string
  time_complexity: string
  space_complexity: string
  advantages: string[]
  disadvantages: string[]
  applications: string[]
  interview_notes: string[]
  /** Rich content — merged from topic packs when present */
  hook?: string
  deep_dive?: string
  fun_fact?: string
  key_takeaway?: string
  pro_tip?: string
  how_it_works_steps?: HowItWorksStep[]
  memory_trick?: string
}

export interface VizStep {
  step_number: number
  title: string
  description: string
  learning_notes: string[]
  state: Record<string, unknown>
  metrics: Record<string, unknown>
}

export interface TopicDetail extends TopicSummary {
  prerequisites: string[]
  explanation: ExplanationContent
  visualization: {
    type: string
    total_steps: number
    steps: VizStep[]
  }
  experiment: {
    allowed_operations: string[]
    initial_state: Record<string, unknown>
  }
}

export interface CompletionStatus {
  explanation: boolean
  visuals: boolean
  experiment: boolean
  quizzy: boolean
  completed: boolean
}

export interface ProgressData {
  topic_slug: string
  completion: CompletionStatus
  visualization_progress: {
    current_step: number
    steps_completed: number[]
    time_spent_seconds: number
  }
  mastery_score: number
}

export interface Planet {
  topic_slug: string
  name: string
  position: { x: number; y: number; z: number }
  color: string
  size: number
  unlocked: boolean
  mastery: number
  completed: boolean
}

export interface DashboardData {
  xp: number
  level: number
  level_title: string
  current_streak: number
  mastery_percentage: number
  topics_completed: number
  total_topics: number
  quiz_accuracy: number
  roadmap: { slug: string; title: string; completed: boolean; mastery: number }[]
}
