import type { ExplanationContent } from '@/types'

/** Deep, fun explanation overlays keyed by topic slug */
export const RICH_EXPLANATIONS: Record<string, Partial<ExplanationContent>> = {
  arrays: {
    hook: 'Think of an array as the VIP row at a concert — every seat has a number, and you can jump straight to seat 42 without asking anyone in between.',
    deep_dive:
      'Under the hood, your computer reserves one continuous block of RAM. When you ask for `arr[i]`, it does a tiny bit of arithmetic: start address + i × size of each element. That is why random access is O(1) — no walking through the list. The trade-off? Inserting in the middle means scooting everyone over, like squeezing a new person into the middle of a packed bench.',
    fun_fact:
      'Python lists and JavaScript arrays are dynamic — they secretly resize (often doubling capacity) so you rarely think about running out of space. That resize is amortized O(1) per append on average.',
    memory_trick: 'A-R-R-A-Y: Address + Rank = Rapid Access, Yo!',
    key_takeaway: 'Arrays win when you need fast reads by index; they lose when you constantly insert/delete in the middle.',
    pro_tip: 'In interviews, clarify static vs dynamic array and mention cache locality — CPUs love sequential memory.',
    how_it_works_steps: [
      { title: 'Reserve memory', body: 'The runtime allocates n slots in a row, each the same size.' },
      { title: 'Index math', body: 'index i lives at base + i × element_size — one hop, no scanning.' },
      { title: 'Insert at end', body: 'O(1) if there is room; dynamic arrays grow when full.' },
      { title: 'Insert in middle', body: 'Shift elements right — O(n) because everyone moves.' },
      { title: 'Search unsorted', body: 'Walk from 0 to n-1 until you find it — O(n) worst case.' },
    ],
  },
  'binary-search': {
    hook: 'You are guessing a number between 1 and 100. Smart move? Always guess 50 first. That is binary search in one sentence.',
    deep_dive:
      'Each comparison eliminates half the remaining possibilities. With 1 billion sorted items, you need at most ~30 guesses (log₂ 1,000,000,000). That is why databases and search bars feel instant. The invariant: if the target exists, it is always between `low` and `high`.',
    fun_fact:
      'Git bisect uses binary search on commits to find which change introduced a bug — same idea, different domain.',
    memory_trick: 'Sorted + Split in half = Binary Search Success',
    key_takeaway: 'Never use binary search on unsorted data — sort first or use a hash map for O(1) lookups.',
    pro_tip: 'Use `low + (high - low) // 2` instead of `(low + high) // 2` to avoid integer overflow in C++/Java.',
    how_it_works_steps: [
      { title: 'Set boundaries', body: 'low = 0, high = n - 1 — the target must live in this range if it exists.' },
      { title: 'Pick mid', body: 'mid = (low + high) // 2 — the middle of the current window.' },
      { title: 'Compare', body: 'If arr[mid] == target, done. If target is smaller, high = mid - 1. Else low = mid + 1.' },
      { title: 'Repeat', body: 'Loop while low <= high. If low crosses high, the target is not in the array.' },
      { title: 'Variants', body: 'lower_bound finds first >= x; upper_bound finds first > x — classic interview extensions.' },
    ],
  },
  'bubble-sort': {
    hook: 'Bubble sort is the training wheels of sorting — wobbly and slow on big hills, but perfect for understanding how comparisons and swaps actually work.',
    deep_dive:
      'Each pass "bubbles" the largest remaining element to the end by comparing neighbors. After pass 1, the biggest item is locked at index n-1. After pass 2, the second biggest is at n-2, and so on. With the early-exit optimization, if a pass makes zero swaps, the array is already sorted — O(n) best case.',
    fun_fact:
      'Bubble sort is rarely used in production, but it is stable (equal elements keep their order) and in-place — handy trivia for interviews.',
    memory_trick: 'Big values Bubble Up to the surface each pass.',
    key_takeaway: 'Know bubble sort to learn; use merge/quick sort to ship real products.',
    pro_tip: 'If asked "optimize bubble sort," mention the `swapped` flag to stop early on nearly-sorted input.',
    how_it_works_steps: [
      { title: 'Outer pass', body: 'Repeat n-1 times (or until no swaps).' },
      { title: 'Inner compare', body: 'Walk i from 0 to end of unsorted region; compare arr[i] and arr[i+1].' },
      { title: 'Swap if needed', body: 'If left > right, swap — the larger value drifts right.' },
      { title: 'Shrink region', body: 'After each pass, the last unsorted index decreases by 1.' },
      { title: 'Done', body: 'When no swaps occur in a full pass, stop early.' },
    ],
  },
  strings: {
    hook: 'Strings are arrays that forgot they are characters — and that changes everything about search, memory, and interview questions.',
    deep_dive:
      'In many languages, strings are immutable: each "change" creates a new string. That makes concatenation in a loop O(n²) unless you use a StringBuilder. Pattern matching (KMP, Rabin-Karp) builds on array techniques — two pointers, sliding windows, prefix arrays.',
    fun_fact: 'Unicode means one "character" on screen might be multiple bytes — always ask if the interview means ASCII or full Unicode.',
    memory_trick: 'Strings = Sequential chars + Sliding window tricks',
    key_takeaway: 'Treat strings as char arrays for DSA; watch immutability and encoding in real code.',
    pro_tip: 'Palindrome, anagram, and substring problems often share the same two-pointer or frequency-map pattern.',
    how_it_works_steps: [
      { title: 'Storage', body: 'Chars sit contiguously like array elements.' },
      { title: 'Immutability', body: 'Edits may allocate new memory — plan for builders in loops.' },
      { title: 'Two pointers', body: 'Start/end move inward for palindromes; both ends scan for pairs.' },
      { title: 'Sliding window', body: 'Fixed or variable window for substrings with constraints.' },
      { title: 'Hash map', body: 'Count frequencies for anagrams and character replacement problems.' },
    ],
  },
  stack: {
    hook: 'Stack = the plate pile at a buffet. You only touch the top plate. Last in, first out — no exceptions.',
    deep_dive:
      'Push adds to the top; pop removes the top. All operations are O(1). The call stack in your program is literally a stack of function frames. Expression evaluation, undo buttons, and DFS all lean on this LIFO discipline.',
    fun_fact: 'Browser back button history is often implemented as a stack (sometimes paired with a forward queue).',
    memory_trick: 'LIFO: Last In, First Out — like stacking books.',
    key_takeaway: 'When the problem says "most recent" or "reverse order" or "matching brackets," think stack.',
    pro_tip: 'Valid parentheses is the hello-world of stacks — use it as your mental template.',
    how_it_works_steps: [
      { title: 'Push', body: 'Add element to top — O(1).' },
      { title: 'Pop', body: 'Remove top — O(1); error if empty.' },
      { title: 'Peek', body: 'Read top without removing — O(1).' },
      { title: 'Applications', body: 'DFS, backtracking, syntax parsing, undo stacks.' },
      { title: 'Overflow', body: 'Fixed arrays need size checks; linked stacks grow dynamically.' },
    ],
  },
  'linked-lists': {
    hook: 'Linked lists are a treasure hunt — each node whispers where the next clue is, instead of sitting in numbered lockers like an array.',
    deep_dive:
      'Each node holds data and a pointer to the next node. Insert/delete at a known position is O(1) if you have the node — no shifting. But finding that position is O(n) because there is no index jump. Doubly linked lists add a `prev` pointer for backward walks and O(1) deletion given only the node.',
    fun_fact: 'LRU caches often combine a hash map with a doubly linked list for O(1) get and evict.',
    memory_trick: 'No index? Walk the chain. Have the node? Patch pointers in O(1).',
    key_takeaway: 'Lists win for frequent inserts/deletes at known positions; arrays win for random access.',
    pro_tip: 'Draw pointers before coding. Watch for off-by-one and losing the head reference.',
    how_it_works_steps: [
      { title: 'Node structure', body: 'value + next (and optionally prev).' },
      { title: 'Traversal', body: 'Start at head; follow next until null — O(n).' },
      { title: 'Insert', body: 'Rewire next pointers — O(1) after you find the spot.' },
      { title: 'Delete', body: 'Bypass the node by linking prev to next.' },
      { title: 'Fast/slow pointers', body: 'Two speeds detect cycles and find middle — classic pattern.' },
    ],
  },
}

export function enrichExplanation(
  slug: string,
  base: ExplanationContent
): ExplanationContent {
  const rich = RICH_EXPLANATIONS[slug]
  if (!rich) return base
  return { ...base, ...rich }
}

export function getExplanationForTopic(slug: string): ExplanationContent | null {
  const rich = RICH_EXPLANATIONS[slug]
  if (!rich) return null
  return enrichExplanation(slug, {
    what_is_it: '',
    why_it_exists: '',
    real_world_analogy: '',
    how_it_works: '',
    time_complexity: '',
    space_complexity: '',
    advantages: [],
    disadvantages: [],
    applications: [],
    interview_notes: [],
    ...rich,
  } as ExplanationContent)
}
