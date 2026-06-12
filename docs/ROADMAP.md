# DSASTRA V1 – Development Roadmap

## Phase 1: Foundation (Week 1–2) ✅ Current

- [x] Architecture documentation
- [x] Database design & MongoDB schemas
- [x] API specifications
- [x] Project scaffolding (frontend + backend)
- [x] Design system (colors, typography, components)
- [x] Docker & CI/CD setup
- [x] Authentication (JWT + OAuth stubs)

## Phase 2: Core Learning Experience (Week 3–5)

- [x] Home page with 3 module cards + 3D previews
- [x] Module & topic listing pages
- [x] Topic page with 4 tabs (Explanation, Visuals, Experiment, Quizzy)
- [x] 10-step visualization engine (generic step machine)
- [x] First complete topic: **Binary Search** (all 4 tabs)
- [x] Second topic: **Arrays**
- [x] Third topic: **Bubble Sort**
- [x] Progress tracking API + UI
- [x] Topic completion tracker component

## Phase 3: Visualization Library (Week 6–8)

- [ ] Array visualization component
- [ ] Sorting bars visualization
- [ ] Linked list visualization
- [ ] Stack/Queue visualization
- [ ] Binary tree / BST visualization
- [ ] Graph visualization (BFS/DFS)
- [ ] Live metrics panel for each viz type
- [ ] Auto-play with pause/resume

## Phase 4: Content Expansion (Week 9–12)

**Data Structures (12 topics):**
Arrays, Strings, Linked Lists, Stack, Queue, Hash Table, Heap, Binary Tree, BST, Trie, Graph, Union Find

**Algorithms:**
- Sorting: Bubble, Selection, Insertion, Merge, Quick, Heap
- Searching: Linear, Binary
- Graph: BFS, DFS, Dijkstra
- DP: Fibonacci, Knapsack, LCS
- Greedy: Activity Selection, Huffman

Each topic: explanation + 10 steps + experiment + quiz (3 difficulties)

## Phase 5: Gamification & Dashboard (Week 13–14)

- [x] XP, levels, coins system
- [ ] Badge & achievement engine
- [x] Daily streak + activity heatmap
- [x] Dashboard command center
- [x] DSA Mastery Roadmap component
- [ ] Mastery score calculation

## Phase 6: Knowledge Galaxy (Week 15–16)

- [x] Three.js galaxy scene (R3F)
- [x] Planet per topic with lock/unlock states
- [x] Nebula background, star field
- [x] Planet selection & navigation
- [x] Glow effects for completed planets
- [ ] Performance optimization (instancing, LOD)

## Phase 7: Problems & CP (Week 17–18)

- [ ] Problem page with Monaco editor
- [ ] Code submission & test runner
- [ ] Daily / weekly / timed challenges
- [ ] Leaderboard (Redis sorted sets)
- [ ] Hints system

## Phase 8: DSA Games (Week 19–20)

- [x] Array Puzzle
- [x] Sorting Race
- [ ] Binary Tree Builder
- [ ] Graph Explorer
- [ ] Stack Challenge

## Phase 9: AI Tutor – Astra (Week 21–22)

- [ ] Floating tutor panel UI
- [ ] Context-aware prompts (topic + step)
- [ ] Backend LLM proxy with rate limiting
- [ ] Quick actions: Explain, Simplify, Quiz, Hint
- [ ] Conversation history

## Phase 10: Polish & Launch (Week 23–24)

- [ ] Accessibility audit (keyboard, screen reader, reduced motion)
- [ ] Lighthouse 95+ optimization
- [ ] Mobile responsive pass
- [ ] E2E tests (Playwright)
- [ ] Production deployment
- [ ] Monitoring & error tracking

---

## V1 Launch Scope (MVP)

Minimum viable launch includes:

| Feature | Count |
|---------|-------|
| Data Structure topics | 6 (Arrays, Linked List, Stack, Queue, Tree, Graph) |
| Algorithm topics | 6 (Binary Search, Bubble/Merge/Quick Sort, BFS, DFS) |
| Full 10-step visualizations | 12 topics |
| Quiz questions per topic | 10 (3 difficulties) |
| DSA Games | 2 (Array Puzzle, Sorting Race) |
| Knowledge Galaxy | All topics as planets |
| Dashboard | Full stats |
| Astra Tutor | Basic chat |
| Auth | Email + Google |

## Priority Matrix

```
                    IMPACT
                      ▲
           Galaxy     │    Visualizations
           Dashboard  │    Topic Pages
                      │
           Games      │    Quiz Engine
           AI Tutor   │    Progress System
                      │
           CP/Leader  │    Auth
                      └──────────────────► EFFORT
```

**Build order:** Auth → Design System → Topic Pages → Visualizations → Progress → Dashboard → Galaxy → Games → AI → CP
