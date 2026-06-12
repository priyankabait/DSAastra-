# DSASTRA V1 – API Specifications

Base URL: `/api/v1`

All authenticated endpoints require: `Authorization: Bearer <access_token>`

---

## Authentication

### POST `/auth/register`
Register with email/password.

**Body:**
```json
{
  "email": "user@example.com",
  "username": "learner",
  "password": "securePass123",
  "display_name": "Learner"
}
```

**Response:** `201` – `{ user, access_token, refresh_token }`

---

### POST `/auth/login`
**Body:** `{ "email", "password" }`  
**Response:** `200` – `{ user, access_token, refresh_token }`

---

### POST `/auth/refresh`
**Body:** `{ "refresh_token" }`  
**Response:** `200` – `{ access_token, refresh_token }`

---

### POST `/auth/logout`
**Body:** `{ "refresh_token" }`  
**Response:** `204`

---

### GET `/auth/google`
Redirect to Google OAuth.

### GET `/auth/google/callback`
OAuth callback, returns tokens.

### GET `/auth/github`
Redirect to GitHub OAuth.

### GET `/auth/github/callback`
OAuth callback, returns tokens.

---

## Users

### GET `/users/me`
Current user profile + gamification stats.

### PATCH `/users/me`
Update profile/settings.

**Body:** `{ display_name?, avatar_url?, settings? }`

### GET `/users/me/dashboard`
Aggregated dashboard data.

**Response:**
```json
{
  "xp": 1250,
  "level": 5,
  "level_title": "Beginner",
  "current_streak": 12,
  "mastery_percentage": 34,
  "topics_completed": 8,
  "total_topics": 42,
  "quiz_accuracy": 78.5,
  "recent_activity": [],
  "roadmap": [],
  "badges": []
}
```

### GET `/users/me/activity-heatmap`
GitHub-style activity data.

**Query:** `?year=2026`  
**Response:** `{ dates: [{ date, count, xp }] }`

---

## Modules & Topics

### GET `/modules`
List all modules with topic counts.

### GET `/modules/{slug}`
Module detail with ordered topics.

### GET `/topics`
List topics. Query: `?module=data-structures&category=sorting`

### GET `/topics/{slug}`
Full topic content (explanation, visualization config, experiment).

### GET `/topics/{slug}/quiz`
Quiz questions. Query: `?difficulty=easy`

### GET `/topics/{slug}/problems`
Problems list. Query: `?difficulty=medium`

### GET `/problems/{slug}`
Full problem detail.

---

## Progress

### GET `/progress`
All user progress. Query: `?module=data-structures`

### GET `/progress/{topic_slug}`
Progress for single topic.

### POST `/progress/{topic_slug}/explanation`
Mark explanation as completed.

### POST `/progress/{topic_slug}/visualization`
Update visualization progress.

**Body:**
```json
{
  "current_step": 4,
  "step_completed": 4,
  "time_spent_seconds": 120
}
```

### POST `/progress/{topic_slug}/experiment`
Record experiment session.

**Body:**
```json
{
  "operations_count": 15,
  "duration_seconds": 300
}
```

### POST `/progress/{topic_slug}/complete`
Mark topic fully completed, award XP.

---

## Quiz

### POST `/quiz/{topic_slug}/submit`
**Body:**
```json
{
  "difficulty": "medium",
  "answers": [
    { "question_id": "q1", "answer": "O(log n)" }
  ],
  "time_seconds": 180
}
```

**Response:**
```json
{
  "score": 85,
  "accuracy": 85,
  "xp_earned": 120,
  "correct_answers": [],
  "mastery_delta": 5,
  "badges_earned": []
}
```

---

## Problems

### POST `/problems/{slug}/submit`
Submit solution (Monaco editor code).

**Body:** `{ "code": "...", "language": "python" }`  
**Response:** `{ passed, test_results, xp_earned }`

### GET `/problems/{slug}/hints`
Get hints (may cost coins in V2).

---

## Challenges & Leaderboard

### GET `/challenges`
Active challenges. Query: `?type=daily`

### GET `/challenges/{id}`
Challenge detail with problems.

### POST `/challenges/{id}/submit`
Submit challenge attempt.

### GET `/leaderboard`
Global or challenge leaderboard. Query: `?challenge_id=&limit=50`

---

## Games

### GET `/games`
List available DSA games.

### GET `/games/{slug}`
Game config and rules.

### POST `/games/{slug}/score`
Submit game score.

**Body:** `{ "score", "time_seconds", "metadata" }`

---

## AI Tutor (Astra)

### POST `/ai/chat`
**Body:**
```json
{
  "message": "Explain binary search step 3",
  "topic_slug": "binary-search",
  "context": { "current_step": 3 }
}
```

**Response:** `{ "reply", "conversation_id" }`

### GET `/ai/conversations`
List user's conversations.

### GET `/ai/conversations/{id}`
Conversation history.

---

## Galaxy

### GET `/galaxy`
Knowledge galaxy map – all planets with lock/unlock status for current user.

**Response:**
```json
{
  "planets": [{
    "topic_slug": "arrays",
    "name": "Arrays Planet",
    "position": { "x": 0, "y": 0, "z": -5 },
    "unlocked": true,
    "mastery": 82,
    "completed": true
  }]
}
```

---

## Health

### GET `/health`
**Response:** `{ "status": "ok", "mongodb": "connected", "redis": "connected" }`

---

## Error Format

```json
{
  "detail": "Human readable message",
  "code": "TOPIC_NOT_FOUND",
  "status": 404
}
```

## Rate Limits

| Endpoint | Limit |
|----------|-------|
| `/auth/*` | 10/min per IP |
| `/ai/chat` | 20/hour per user |
| General API | 100/min per user |
