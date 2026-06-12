# DSASTRA V1 – Database Design

## MongoDB Collections

### `users`

```javascript
{
  _id: ObjectId,
  email: String,              // unique, indexed
  username: String,             // unique, indexed
  display_name: String,
  avatar_url: String | null,
  auth_provider: "local" | "google" | "github",
  password_hash: String | null,
  oauth_ids: { google: String, github: String },
  role: "student" | "admin",
  gamification: {
    xp: Number,                 // default 0
    level: Number,              // default 1
    coins: Number,              // default 0
    current_streak: Number,
    longest_streak: Number,
    last_activity_date: ISODate
  },
  settings: {
    reduced_motion: Boolean,
    theme: "dark",
    notifications_enabled: Boolean
  },
  created_at: ISODate,
  updated_at: ISODate
}
```

**Indexes:** `email` (unique), `username` (unique), `oauth_ids.google`, `oauth_ids.github`

---

### `refresh_tokens`

```javascript
{
  _id: ObjectId,
  user_id: ObjectId,            // indexed
  token_hash: String,           // indexed
  expires_at: ISODate,
  revoked: Boolean,
  created_at: ISODate
}
```

---

### `modules`

Top-level learning modules (Data Structures, Algorithms, Games).

```javascript
{
  _id: ObjectId,
  slug: String,                 // "data-structures", unique
  title: String,
  description: String,
  icon: String,
  order: Number,
  topic_ids: [ObjectId],
  created_at: ISODate
}
```

---

### `topics`

Individual learning topics (Arrays, Binary Search, etc.).

```javascript
{
  _id: ObjectId,
  slug: String,                 // "binary-search", unique indexed
  module_slug: String,          // indexed
  category: String,             // "sorting" | "searching" | "graph" | ...
  title: String,
  description: String,
  difficulty: "beginner" | "intermediate" | "advanced",
  order: Number,
  prerequisites: [String],      // topic slugs
  galaxy: {
    planet_name: String,
    position: { x: Number, y: Number, z: Number },
    color: String,
    size: Number
  },
  explanation: {
    what_is_it: String,
    why_it_exists: String,
    real_world_analogy: String,
    how_it_works: String,
    time_complexity: String,
    space_complexity: String,
    advantages: [String],
    disadvantages: [String],
    applications: [String],
    interview_notes: [String]
  },
  visualization: {
    type: "array" | "tree" | "graph" | "sorting" | "generic",
    total_steps: 10,
    steps: [{
      step_number: Number,
      title: String,
      description: String,
      learning_notes: [String],
      state: Object,            // viz-specific initial state
      metrics: Object           // default metric values
    }]
  },
  experiment: {
    allowed_operations: [String],
    initial_state: Object,
    constraints: Object
  },
  xp_reward: Number,
  created_at: ISODate,
  updated_at: ISODate
}
```

---

### `quizzes`

Quiz questions per topic, grouped by difficulty.

```javascript
{
  _id: ObjectId,
  topic_slug: String,           // indexed
  difficulty: "easy" | "medium" | "hard",
  questions: [{
    id: String,
    type: "mcq" | "fill_blank" | "drag_drop" | "visualization" | "predict_step",
    question: String,
    options: [String] | null,
    correct_answer: String | [String],
    explanation: String,
    xp_value: Number
  }],
  created_at: ISODate
}
```

---

### `problems`

Coding/practice problems per topic.

```javascript
{
  _id: ObjectId,
  topic_slug: String,
  slug: String,
  title: String,
  difficulty: "easy" | "medium" | "hard",
  statement: String,
  examples: [{ input: String, output: String, explanation: String }],
  constraints: [String],
  hints: [String],
  solution_approach: String,
  starter_code: String,
  test_cases: [{ input: String, expected: String }],
  xp_reward: Number,
  created_at: ISODate
}
```

---

### `user_progress`

Per-user, per-topic progress tracking.

```javascript
{
  _id: ObjectId,
  user_id: ObjectId,            // compound index with topic_slug
  topic_slug: String,
  completion: {
    explanation: Boolean,
    visuals: Boolean,
    experiment: Boolean,
    quizzy: Boolean,
    completed: Boolean
  },
  visualization_progress: {
    current_step: Number,
    steps_completed: [Number],
    time_spent_seconds: Number
  },
  quiz_stats: {
    attempts: Number,
    best_accuracy: Number,
    total_xp_earned: Number
  },
  experiment_stats: {
    sessions: Number,
    operations_count: Number
  },
  problems_solved: [String],    // problem slugs
  mastery_score: Number,        // 0-100
  last_accessed: ISODate,
  completed_at: ISODate | null
}
```

**Index:** `{ user_id: 1, topic_slug: 1 }` (unique)

---

### `user_activity`

Daily activity for streak heatmap.

```javascript
{
  _id: ObjectId,
  user_id: ObjectId,
  date: String,                 // "2026-05-31", indexed
  activities: [{
    type: "lesson" | "quiz" | "problem" | "game" | "challenge",
    topic_slug: String | null,
    xp_earned: Number,
    timestamp: ISODate
  }],
  total_xp: Number
}
```

**Index:** `{ user_id: 1, date: 1 }` (unique)

---

### `badges` / `user_badges`

```javascript
// badges (catalog)
{
  _id: ObjectId,
  slug: String,
  name: String,
  description: String,
  icon: String,
  criteria: Object
}

// user_badges
{
  user_id: ObjectId,
  badge_slug: String,
  earned_at: ISODate
}
```

---

### `challenges`

Daily/weekly/timed challenges.

```javascript
{
  _id: ObjectId,
  type: "daily" | "weekly" | "timed" | "topic",
  title: String,
  problem_ids: [ObjectId],
  topic_slug: String | null,
  starts_at: ISODate,
  ends_at: ISODate,
  xp_multiplier: Number
}
```

---

### `leaderboard_entries`

```javascript
{
  _id: ObjectId,
  challenge_id: ObjectId,
  user_id: ObjectId,
  score: Number,
  time_seconds: Number,
  submitted_at: ISODate
}
```

**Index:** `{ challenge_id: 1, score: -1 }`

---

### `ai_conversations`

Astra tutor conversations.

```javascript
{
  _id: ObjectId,
  user_id: ObjectId,
  topic_slug: String | null,
  messages: [{
    role: "user" | "assistant",
    content: String,
    timestamp: ISODate
  }],
  created_at: ISODate,
  updated_at: ISODate
}
```

---

## Redis Keys

| Key Pattern | Type | Purpose |
|-------------|------|---------|
| `refresh:{hash}` | String | Refresh token metadata |
| `ratelimit:{user_id}:{endpoint}` | String | Rate limit counter |
| `leaderboard:{challenge_id}` | Sorted Set | Live leaderboard scores |
| `session:{user_id}` | Hash | Cached user profile |
| `streak:{user_id}` | String | Current streak cache |

---

## Entity Relationship Diagram

```
users ─────────────┬──────────── user_progress ──────── topics
                   │
                   ├──────────── user_activity
                   │
                   ├──────────── user_badges ──────── badges
                   │
                   ├──────────── ai_conversations
                   │
                   └──────────── leaderboard_entries ── challenges

modules ────────── topic_ids ────── topics
topics ─────────── topic_slug ───── quizzes
topics ─────────── topic_slug ───── problems
```

---

## Mastery Score Formula

```
mastery = (
  quiz_best_accuracy × 0.40 +
  experiment_completion × 0.25 +
  problems_solved_ratio × 0.25 +
  min(time_spent / recommended_time, 1) × 0.10
) × 100
```

## XP Level Thresholds

| Level | XP Required | Title |
|-------|-------------|-------|
| 1 | 0 | Beginner |
| 10 | 2,500 | Array Master |
| 25 | 10,000 | Tree Explorer |
| 50 | 35,000 | Algorithm Wizard |
| 100 | 100,000 | DSA Master |
