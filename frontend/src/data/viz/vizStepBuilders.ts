import type { VizStep } from '@/types'

function step(
  n: number,
  title: string,
  description: string,
  state: Record<string, unknown>,
  metrics: Record<string, unknown>,
  notes: string[] = []
): VizStep {
  return {
    step_number: n,
    title,
    description,
    learning_notes: notes,
    state: { ...state, step: n },
    metrics,
  }
}

export function buildVisualization(slug: string, vizType: string, title: string) {
  const steps = buildStepsForType(slug, vizType, title)
  return { type: vizType, total_steps: 10, steps }
}

function buildStepsForType(slug: string, vizType: string, title: string): VizStep[] {
  switch (vizType) {
    case 'array':
      return arraySteps(title)
    case 'string':
      return stringSteps()
    case 'linked-list':
      return linkedListSteps()
    case 'stack':
      return stackSteps()
    case 'queue':
      return queueSteps()
    case 'hash-table':
      return hashSteps()
    case 'heap':
    case 'heap-sort':
      return heapSteps(vizType === 'heap-sort')
    case 'tree':
      return treeSteps(false)
    case 'bst':
      return treeSteps(true)
    case 'trie':
      return trieSteps()
    case 'graph':
      return graphSteps('graph')
    case 'union-find':
      return unionFindSteps()
    case 'sorting':
      return sortingSteps(slug)
    case 'merge-sort':
      return mergeSortSteps()
    case 'quick-sort':
      return quickSortSteps()
    case 'binary-search':
      return binarySearchSteps()
    case 'linear-search':
      return linearSearchSteps()
    case 'bfs':
      return graphSteps('bfs')
    case 'dfs':
      return graphSteps('dfs')
    case 'dijkstra':
      return dijkstraSteps()
    case 'dp':
      return dpSteps(slug)
    case 'greedy':
      return greedySteps(slug)
    default:
      return arraySteps(title)
  }
}

function arraySteps(title: string): VizStep[] {
  const arr = [10, 25, 8, 42, 17, 33]
  return [
    step(1, 'Introduction', `Welcome to ${title} — elements live in contiguous memory.`, { array: arr, highlight: [] }, { size: arr.length }),
    step(2, 'Memory layout', 'Each index maps to address = base + i × size.', { array: arr, highlight: [0, 1, 2], memory: true }, { access: 'O(1)' }),
    step(3, 'Index 3', 'Jump directly to index 3 — no scanning.', { array: arr, highlight: [3] }, { index: 3, value: 42 }),
    step(4, 'Insert at end', 'Append 50 — O(1) if capacity exists.', { array: [...arr, 50], highlight: [6], action: 'insert' }, { operation: 'append' }),
    step(5, 'Insert middle', 'Insert 99 at index 2 — shift right O(n).', { array: [10, 25, 99, 8, 42, 17], highlight: [2, 3, 4], action: 'shift' }, { shifts: 4 }),
    step(6, 'Delete', 'Remove index 1 — shift left.', { array: [10, 99, 8, 42, 17], highlight: [1], action: 'delete' }, { removed: 25 }),
    step(7, 'Linear search', 'Find 42 — scan until found.', { array: [10, 99, 8, 42, 17], highlight: [0, 1, 2, 3], search: 42 }, { comparisons: 4 }),
    step(8, 'Traversal', 'Visit each element once — O(n).', { array: [10, 99, 8, 42, 17], highlight: [0, 1, 2, 3, 4], traversing: true }, { visits: 5 }),
    step(9, 'Complexity', 'Access O(1), search/insert/delete O(n) worst.', { array: arr, highlight: [] }, { time: 'O(1) access, O(n) search' }),
    step(10, 'Applications', 'Arrays power lists, matrices, DP tables.', { array: arr, highlight: [2, 3] }, { uses: 'DP, buffers' }),
  ]
}

function stringSteps(): VizStep[] {
  const chars = ['D', 'S', 'A', 'S', 'T', 'R', 'A']
  return [
    step(1, 'String as array', 'Characters stored sequentially.', { chars, highlight: [] }, { length: 7 }),
    step(2, 'Index access', 'charAt(2) = A in O(1).', { chars, highlight: [2] }, { index: 2 }),
    step(3, 'Compare', 'Compare D vs S at start.', { chars, highlight: [0, 1], comparing: [0, 1] }, { op: 'compare' }),
    step(4, 'Substring', 'Slice index 1..4 → S,A,S', { chars, highlight: [1, 2, 3], substring: [1, 4] }, { sub: 'SAS' }),
    step(5, 'Two pointers', 'Left and right for palindrome.', { chars, highlight: [0, 6], pointers: { left: 0, right: 6 } }, { pattern: 'two-pointer' }),
    step(6, 'Sliding window', 'Window size 3 over string.', { chars, highlight: [2, 3, 4], window: [2, 5] }, { window_size: 3 }),
    step(7, 'Frequency map', 'Count each character.', { chars, highlight: [0, 3], freq: { D: 1, S: 2, A: 2 } }, { unique: 4 }),
    step(8, 'Search pattern', 'Find "STR" starting at index 3.', { chars, highlight: [3, 4, 5], pattern: 'STR' }, { found_at: 3 }),
    step(9, 'Complexity', 'Most ops O(n); building new string costly.', { chars, highlight: [] }, { time: 'O(n) typical' }),
    step(10, 'Applications', 'Parsing, search, DNA.', { chars, highlight: [1, 2, 3] }, { uses: 'text' }),
  ]
}

function linkedListSteps(): VizStep[] {
  const nodes = [10, 20, 30, 40]
  return [
    step(1, 'Node structure', 'Each node: value + next pointer.', { nodes, pointers: true, highlight: [0] }, { nodes: 4 }),
    step(2, 'Head', 'Traversal starts at head (index 0).', { nodes, highlight: [0], head: 0 }, { head: 10 }),
    step(3, 'Traverse', 'Follow next to index 1.', { nodes, highlight: [0, 1], current: 1 }, { step: 2 }),
    step(4, 'Insert tail', 'Attach new node 50.', { nodes: [...nodes, 50], highlight: [3, 4], action: 'insert' }, { new: 50 }),
    step(5, 'Insert middle', 'Rewire after node 1.', { nodes: [10, 20, 25, 30, 40], highlight: [1, 2], action: 'rewire' }, { inserted: 25 }),
    step(6, 'Delete node', 'Bypass node 2.', { nodes: [10, 20, 40], highlight: [1], action: 'delete' }, { removed: 30 }),
    step(7, 'Fast pointer', 'Slow at 1, fast at 3 — cycle detection.', { nodes, highlight: [1, 3], slow: 1, fast: 3 }, { pattern: 'fast-slow' }),
    step(8, 'Reverse', 'Reverse links in place.', { nodes: [40, 30, 20, 10], highlight: [0, 3], reversed: true }, { op: 'reverse' }),
    step(9, 'Complexity', 'Access O(n), insert O(1) with node ref.', { nodes: [10, 20, 30, 40], highlight: [] }, { access: 'O(n)' }),
    step(10, 'Applications', 'LRU cache, playlists.', { nodes, highlight: [0] }, { uses: 'dynamic lists' }),
  ]
}

function stackSteps(): VizStep[] {
  const stacks: number[][] = [[5], [5, 10], [5, 10, 15], [5, 10], [5]]
  return [
    step(1, 'Empty stack', 'LIFO — last in, first out.', { stack: [], mode: 'stack' }, { size: 0 }),
    step(2, 'Push 5', 'Add to top.', { stack: stacks[0], action: 'push', highlight: [0] }, { top: 5 }),
    step(3, 'Push 10', 'New top is 10.', { stack: stacks[1], action: 'push', highlight: [1] }, { top: 10 }),
    step(4, 'Push 15', 'Stack grows upward.', { stack: stacks[2], action: 'push', highlight: [2] }, { size: 3 }),
    step(5, 'Peek', 'View top without removing.', { stack: stacks[2], action: 'peek', highlight: [2] }, { peek: 15 }),
    step(6, 'Pop', 'Remove top — 15 gone.', { stack: stacks[3], action: 'pop', highlight: [1] }, { popped: 15 }),
    step(7, 'Pop again', 'Remove 10.', { stack: stacks[4], action: 'pop', highlight: [0] }, { popped: 10 }),
    step(8, 'Underflow check', 'Pop from empty is error.', { stack: [], action: 'empty' }, { error: 'underflow' }),
    step(9, 'Complexity', 'All ops O(1).', { stack: [5], highlight: [0] }, { time: 'O(1)' }),
    step(10, 'Applications', 'DFS, brackets, undo.', { stack: [5, 10, 15], highlight: [2] }, { uses: 'parsing' }),
  ]
}

function queueSteps(): VizStep[] {
  return [
    step(1, 'Empty queue', 'FIFO — first in, first out.', { queue: [], mode: 'queue' }, { size: 0 }),
    step(2, 'Enqueue 1', 'Add at rear.', { queue: [1], action: 'enqueue', rear: 0, front: 0 }, { rear: 1 }),
    step(3, 'Enqueue 2,3', 'Rear moves right.', { queue: [1, 2, 3], action: 'enqueue', highlight: [2] }, { size: 3 }),
    step(4, 'Front peek', 'Front is 1.', { queue: [1, 2, 3], highlight: [0], action: 'peek' }, { front: 1 }),
    step(5, 'Dequeue', 'Remove 1 from front.', { queue: [2, 3], action: 'dequeue', highlight: [0] }, { dequeued: 1 }),
    step(6, 'Dequeue', 'Remove 2.', { queue: [3], action: 'dequeue' }, { dequeued: 2 }),
    step(7, 'Circular queue', 'Reuse slots with modulo.', { queue: [3], circular: true, head: 2, tail: 2 }, { type: 'circular' }),
    step(8, 'BFS link', 'BFS uses queue for layers.', { queue: [3], bfs: true }, { algo: 'BFS' }),
    step(9, 'Complexity', 'Enqueue/dequeue O(1).', { queue: [3] }, { time: 'O(1)' }),
    step(10, 'Applications', 'Scheduling, BFS.', { queue: [1, 2, 3] }, { uses: 'BFS' }),
  ]
}

function hashSteps(): VizStep[] {
  return [
    step(1, 'Hash function', 'key → hash → bucket index.', { key: 42, hash: 42 % 5, buckets: 5 }, { hash: 2 }),
    step(2, 'Empty buckets', 'Array of buckets.', { buckets: [[], [], [], [], []], highlight: [] }, { size: 5 }),
    step(3, 'Insert 42', 'Place in bucket 2.', { buckets: [[], [], [42], [], []], highlight: [2], key: 42 }, { bucket: 2 }),
    step(4, 'Collision', '71 also maps to bucket 2 — chain.', { buckets: [[], [], [42, 71], [], []], highlight: [2], collision: true }, { chain: 2 }),
    step(5, 'Lookup 71', 'Scan chain in bucket 2.', { buckets: [[], [], [42, 71], [], []], highlight: [2], search: 71 }, { found: true }),
    step(6, 'Lookup miss', '99 not in table.', { buckets: [[], [], [42, 71], [], []], search: 99 }, { found: false }),
    step(7, 'Load factor', 'n/m ratio triggers rehash.', { buckets: [[], [], [42, 71], [15], [8]], load: 0.8 }, { load: 0.8 }),
    step(8, 'Rehash', 'Bigger table, reinsert all.', { buckets: [[], [], [], [], [], [], [42], [71]], rehashing: true }, { new_size: 8 }),
    step(9, 'Complexity', 'Average O(1), worst O(n).', { buckets: [[], [], [42, 71], [], []] }, { avg: 'O(1)' }),
    step(10, 'Applications', 'Dict, cache, sets.', { buckets: [[], [], [42, 71], [], []], highlight: [2] }, { uses: 'map' }),
  ]
}

function heapSteps(isSort: boolean): VizStep[] {
  const heap = [90, 80, 70, 60, 50, 40]
  return [
    step(1, 'Heap structure', 'Complete binary tree in array.', { heap, tree: true }, { size: 6 }),
    step(2, 'Max-heap property', 'Parent >= children.', { heap, highlight: [0, 1, 2] }, { root: 90 }),
    step(3, 'Parent/child indices', 'left=2i+1, right=2i+2.', { heap, highlight: [0, 1, 3], indices: true }, { parent: 0 }),
    step(4, 'Insert 95', 'Add end, heapify up.', { heap: [95, 80, 70, 60, 50, 40, 90], highlight: [0, 6], action: 'insert' }, { new: 95 }),
    step(5, 'Extract max', 'Swap root with last, heapify down.', { heap: [90, 80, 70, 60, 50, 40], highlight: [0], action: 'extract' }, { max: 95 }),
    step(6, 'Heapify down', 'Sink new root to correct spot.', { heap: [80, 60, 70, 40, 50, 90], highlight: [0, 1, 3], action: 'heapify' }, { op: 'sift-down' }),
    step(7, isSort ? 'Heap sort pass' : 'Priority queue', isSort ? 'Place max at sorted end.' : 'Peek max O(1).', { heap: [70, 60, 50, 40, 80, 90], sorted: [90, 95], highlight: [0] }, { phase: isSort ? 'sort' : 'pq' }),
    step(8, 'Build heap O(n)', 'Heapify from n/2 down.', { heap: [90, 80, 70, 60, 50, 40], building: true }, { build: 'O(n)' }),
    step(9, 'Complexity', 'Insert/extract O(log n).', { heap }, { time: 'O(log n)' }),
    step(10, 'Applications', isSort ? 'Heap sort in-place' : 'Dijkstra, scheduling.', { heap, highlight: [0] }, { uses: isSort ? 'sort' : 'PQ' }),
  ]
}

function treeSteps(isBst: boolean): VizStep[] {
  const values = isBst ? [8, 3, 10, 1, 6, 14] : [8, 3, 10, 1, 6]
  return [
    step(1, 'Root node', 'Tree starts at root.', { values, highlight: [0], root: 0, isBst }, { root: values[0] }),
    step(2, 'Left child', 'Go left from root.', { values, highlight: [0, 1], current: 1 }, { left: values[1] }),
    step(3, 'Right child', 'Go right from root.', { values, highlight: [0, 2], current: 2 }, { right: values[2] }),
    step(4, 'In-order', isBst ? 'Visit left, node, right → sorted.' : 'Left-root-right traversal.', { values, highlight: [1, 0, 2], order: 'in' }, { traversal: 'in-order' }),
    step(5, 'Search', isBst ? 'Compare 6: go left from 8, right from 3.' : 'DFS to find 6.', { values, highlight: [0, 1, 4], search: 6 }, { found: true }),
    step(6, 'Insert', 'Add new leaf 7.', { values: [...values, 7], highlight: [4, 6], action: 'insert' }, { new: 7 }),
    step(7, 'Height', 'Longest path from root.', { values, highlight: [0, 1, 4], height: 3 }, { height: 3 }),
    step(8, 'Skewed warning', isBst ? 'Unbalanced → O(n) worst.' : 'Balance matters.', { values: [1, 2, 3, 4, 5], skewed: true }, { balance: 'skewed' }),
    step(9, 'Complexity', isBst ? 'O(log n) balanced' : 'O(n) traversal', { values, highlight: [0] }, { time: isBst ? 'O(log n)' : 'O(n)' }),
    step(10, 'Applications', 'Search trees, heaps, DOM.', { values, highlight: [0] }, { uses: 'hierarchy' }),
  ]
}

function trieSteps(): VizStep[] {
  return [
    step(1, 'Empty trie', 'Root has no letters yet.', { words: [], nodes: ['root'], highlight: [0] }, { words: 0 }),
    step(2, 'Insert cat', 'c → a → t path.', { words: ['cat'], path: 'cat', highlight: [0, 1, 2] }, { word: 'cat' }),
    step(3, 'Insert car', 'Shared ca prefix.', { words: ['cat', 'car'], shared: 'ca', highlight: [0, 1] }, { shared: 2 }),
    step(4, 'Branch t vs r', 'Split at third letter.', { words: ['cat', 'car'], branch: true, highlight: [2, 3] }, { branch: true }),
    step(5, 'Search cat', 'Follow c,a,t — end flag.', { words: ['cat', 'car'], search: 'cat', highlight: [0, 1, 2], found: true }, { found: true }),
    step(6, 'Prefix auto', 'Prefix "ca" matches 2 words.', { words: ['cat', 'car'], prefix: 'ca', matches: 2 }, { matches: 2 }),
    step(7, 'Insert card', 'Extend r → d.', { words: ['cat', 'car', 'card'], highlight: [3, 4] }, { new: 'card' }),
    step(8, 'Delete', 'Remove end marker on cat.', { words: ['car', 'card'], deleted: 'cat' }, { deleted: 'cat' }),
    step(9, 'Complexity', 'O(L) per op, L = length.', { words: ['car', 'card'] }, { time: 'O(L)' }),
    step(10, 'Applications', 'Autocomplete, dictionaries.', { words: ['car', 'card'], highlight: [0] }, { uses: 'prefix' }),
  ]
}

function graphSteps(mode: 'graph' | 'bfs' | 'dfs'): VizStep[] {
  const nodes = ['A', 'B', 'C', 'D', 'E']
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
  ]
  const base = { nodes, edges, mode: mode === 'graph' ? 'undirected' : mode }
  return [
    step(1, 'Vertices & edges', 'Graph G = (V, E).', { ...base, visited: [], highlight: [] }, { V: 5, E: 4 }),
    step(2, 'Adjacency', 'A connects to B and C.', { ...base, visited: [], highlight: [0, 1, 2], adj: 0 }, { neighbors: 2 }),
    step(3, mode === 'bfs' ? 'BFS queue' : mode === 'dfs' ? 'DFS stack' : 'Representation', mode === 'bfs' ? 'Enqueue A, explore layer by layer.' : mode === 'dfs' ? 'Push A, go deep first.' : 'List vs matrix storage.', { ...base, visited: [0], queue: mode === 'bfs' ? [0] : undefined, stack: mode === 'dfs' ? [0] : undefined, highlight: [0] }, { start: 'A' }),
    step(4, 'Visit B', 'Mark B visited.', { ...base, visited: [0, 1], highlight: [0, 1], frontier: [1] }, { order: 2 }),
    step(5, 'Visit C', 'From A or B depending algo.', { ...base, visited: [0, 1, 2], highlight: [0, 2] }, { order: 3 }),
    step(6, 'Visit D', 'Through B.', { ...base, visited: [0, 1, 2, 3], highlight: [1, 3] }, { order: 4 }),
    step(7, 'Visit E', 'Through C.', { ...base, visited: [0, 1, 2, 3, 4], highlight: [2, 4] }, { order: 5 }),
    step(8, mode === 'bfs' ? 'Level order' : 'Backtrack', mode === 'bfs' ? 'BFS order: A,B,C,D,E' : 'DFS may finish deep path first.', { ...base, visited: [0, 1, 2, 3, 4], highlight: [0, 1, 3, 2, 4] }, { complete: true }),
    step(9, 'Complexity', 'O(V + E) time.', { ...base, visited: [0, 1, 2, 3, 4] }, { time: 'O(V+E)' }),
    step(10, 'Applications', mode === 'bfs' ? 'Shortest path unweighted' : mode === 'dfs' ? 'Cycles, topo sort' : 'Networks, maps.', { ...base, visited: [0, 1, 2, 3, 4] }, { uses: mode }),
  ]
}

function dijkstraSteps(): VizStep[] {
  const nodes = ['A', 'B', 'C', 'D']
  const edges = [
    [0, 1, 4],
    [0, 2, 1],
    [2, 1, 2],
    [1, 3, 1],
    [2, 3, 5],
  ]
  return [
    step(1, 'Weighted graph', 'Edges have costs.', { nodes, edges, dist: { 0: 0, 1: Infinity, 2: Infinity, 3: Infinity }, highlight: [] }, { start: 'A' }),
    step(2, 'Init distances', 'dist[A]=0, others ∞.', { nodes, edges, dist: { 0: 0, 1: 999, 2: 999, 3: 999 }, highlight: [0] }, { dist_A: 0 }),
    step(3, 'Relax A', 'Update B=4, C=1.', { nodes, edges, dist: { 0: 0, 1: 4, 2: 1, 3: 999 }, highlight: [0, 1, 2], relax: 0 }, { updated: 2 }),
    step(4, 'Pick min C', 'C has smallest dist.', { nodes, edges, dist: { 0: 0, 1: 4, 2: 1, 3: 999 }, current: 2, highlight: [2] }, { pick: 'C' }),
    step(5, 'Relax from C', 'B improves to 3.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 6 }, highlight: [2, 1], relax: 2 }, { B: 3 }),
    step(6, 'Pick B', 'Next smallest unvisited.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 6 }, current: 1, highlight: [1] }, { pick: 'B' }),
    step(7, 'Relax B→D', 'D becomes 4.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 4 }, highlight: [1, 3], relax: 1 }, { D: 4 }),
    step(8, 'Done', 'All shortest paths found.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 4 }, visited: [0, 1, 2, 3], highlight: [0, 2, 1, 3] }, { complete: true }),
    step(9, 'Complexity', 'O((V+E) log V) with heap.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 4 } }, { time: 'O((V+E)logV)' }),
    step(10, 'Applications', 'GPS, network routing.', { nodes, edges, dist: { 0: 0, 1: 3, 2: 1, 3: 4 }, highlight: [0, 3] }, { uses: 'routing' }),
  ]
}

function unionFindSteps(): VizStep[] {
  return [
    step(1, 'Initialize', 'Each node parent of itself.', { parent: [0, 1, 2, 3, 4], rank: [0, 0, 0, 0, 0], highlight: [] }, { sets: 5 }),
    step(2, 'Find(3)', 'Follow parent to root.', { parent: [0, 1, 2, 3, 4], find: 3, highlight: [3] }, { root: 3 }),
    step(3, 'Union 0,1', 'Merge sets 0 and 1.', { parent: [0, 0, 2, 3, 4], union: [0, 1], highlight: [0, 1] }, { sets: 4 }),
    step(4, 'Union 2,3', 'Merge 2 and 3.', { parent: [0, 0, 2, 2, 4], highlight: [2, 3] }, { sets: 3 }),
    step(5, 'Find with compression', 'Point 3 directly to root 2.', { parent: [0, 0, 2, 2, 4], find: 3, compress: true, highlight: [3, 2] }, { compressed: true }),
    step(6, 'Union 1,2', 'Connect components.', { parent: [0, 0, 0, 2, 4], highlight: [0, 1, 2, 3] }, { sets: 2 }),
    step(7, 'Connected?', 'Same root → connected.', { parent: [0, 0, 0, 0, 4], query: [1, 3], connected: true }, { connected: true }),
    step(8, 'Union 4', 'Add node 4.', { parent: [0, 0, 0, 0, 0], highlight: [4] }, { sets: 1 }),
    step(9, 'Complexity', 'α(n) amortized nearly O(1).', { parent: [0, 0, 0, 0, 0] }, { time: '~O(1)' }),
    step(10, 'Applications', 'Kruskal MST, networks.', { parent: [0, 0, 0, 0, 0] }, { uses: 'MST' }),
  ]
}

function sortingSteps(slug: string): VizStep[] {
  const arr = slug === 'selection-sort' ? [29, 10, 14, 37, 13] : slug === 'insertion-sort' ? [12, 11, 13, 5, 6] : [64, 34, 25, 12, 22, 11, 90]
  const name = slug.replace('-', ' ')
  return [
    step(1, `Intro ${name}`, `Visualize ${name} on the array.`, { array: [...arr], comparing: [], algorithm: slug }, { n: arr.length }),
    step(2, 'Pass 1 start', 'Begin first pass.', { array: [...arr], comparing: [0, 1], pass: 1 }, { pass: 1 }),
    step(3, 'Compare/swap', 'Highlight pair under comparison.', { array: [...arr], comparing: [1, 2], swapped: false }, { comparisons: 2 }),
    step(4, 'Swap', 'Elements out of order swap.', { array: swapPair(arr, 1, 2), comparing: [1, 2], swapped: true }, { swaps: 1 }),
    step(5, 'Pass 1 end', 'Largest placed correctly.', { array: sortedEnd(arr, 1), comparing: [arr.length - 2], sorted: [arr.length - 1] }, { fixed: 1 }),
    step(6, 'Pass 2', 'Shrink unsorted region.', { array: sortedEnd(arr, 1), comparing: [0, 1], pass: 2 }, { pass: 2 }),
    step(7, 'Continue', 'More comparisons.', { array: sortedEnd(arr, 2), comparing: [2, 3] }, { comparisons: 5 }),
    step(8, 'Nearly sorted', 'Few swaps remain.', { array: [...arr].sort((a, b) => a - b).map((v, i) => (i < 4 ? v : arr[i])), comparing: [3, 4] }, { remaining: 2 }),
    step(9, 'Complete', 'Array fully sorted.', { array: [...arr].sort((a, b) => a - b), comparing: [], done: true }, { time: 'O(n²)' }),
    step(10, 'Summary', `${name} — good for learning, not large data.`, { array: [...arr].sort((a, b) => a - b), comparing: [] }, { stable: slug !== 'selection-sort' }),
  ]
}

function swapPair(arr: number[], i: number, j: number) {
  const a = [...arr]
  ;[a[i], a[j]] = [a[j], a[i]]
  return a
}

function sortedEnd(arr: number[], count: number) {
  const sorted = [...arr].sort((a, b) => a - b)
  const a = [...arr]
  for (let i = 0; i < count; i++) a[a.length - 1 - i] = sorted[sorted.length - 1 - i]
  return a
}

function mergeSortSteps(): VizStep[] {
  const arr = [38, 27, 43, 3, 9, 82, 10]
  return [
    step(1, 'Divide', 'Split array in halves.', { array: arr, left: [38, 27, 43, 3], right: [9, 82, 10], phase: 'divide' }, { depth: 1 }),
    step(2, 'Divide more', 'Until size 1.', { array: arr, chunks: [[38], [27], [43], [3]], phase: 'divide' }, { leaf: true }),
    step(3, 'Merge [38],[27]', 'Merge two sorted lists.', { array: arr, merge: [27, 38], highlight: [0, 1], phase: 'merge' }, { merged: 2 }),
    step(4, 'Merge [43],[3]', '→ [3,43].', { array: arr, merge: [3, 43], highlight: [2, 3], phase: 'merge' }, { merged: 2 }),
    step(5, 'Merge left half', '[3,27,38,43].', { array: [3, 27, 38, 43, 9, 82, 10], highlight: [0, 1, 2, 3], phase: 'merge' }, { left_done: true }),
    step(6, 'Merge right', 'Sort right side.', { array: [3, 27, 38, 43, 9, 10, 82], highlight: [4, 5, 6], phase: 'merge' }, { right: true }),
    step(7, 'Final merge', 'Combine halves.', { array: [3, 9, 10, 27, 38, 43, 82], highlight: [0, 1, 2, 3, 4, 5, 6], phase: 'merge' }, { done: false }),
    step(8, 'Sorted', 'Fully sorted array.', { array: [3, 9, 10, 27, 38, 43, 82], comparing: [], done: true }, { complete: true }),
    step(9, 'Complexity', 'O(n log n) always.', { array: [3, 9, 10, 27, 38, 43, 82] }, { time: 'O(n log n)' }),
    step(10, 'Stable sort', 'Equal elements keep order.', { array: [3, 9, 10, 27, 38, 43, 82] }, { stable: true }),
  ]
}

function quickSortSteps(): VizStep[] {
  const arr = [64, 34, 25, 12, 22, 11, 90]
  return [
    step(1, 'Choose pivot', 'Pick pivot (e.g. last).', { array: arr, pivot: 6, highlight: [6], pivotVal: 90 }, { pivot: 90 }),
    step(2, 'Partition start', 'i tracks smaller region.', { array: arr, pivot: 6, i: -1, highlight: [6] }, { i: -1 }),
    step(3, 'Compare 64', '64 < 90 → swap zone.', { array: arr, pivot: 6, i: 0, j: 0, highlight: [0, 6] }, { j: 0 }),
    step(4, 'Compare 34', 'Place smaller left.', { array: arr, pivot: 6, i: 1, j: 1, highlight: [1] }, { j: 1 }),
    step(5, 'Partition place pivot', 'Pivot to final position.', { array: [34, 25, 12, 22, 11, 64, 90], pivot: 5, highlight: [5, 6], partition: true }, { pivot_index: 5 }),
    step(6, 'Recurse left', 'Sort [34,25,12,22,11].', { array: arr, left: [0, 4], highlight: [0, 1, 2, 3, 4] }, { sub: 'left' }),
    step(7, 'Recurse right', 'Right subarray empty/small.', { array: arr, right: [6], highlight: [6] }, { sub: 'right' }),
    step(8, 'Sorted', 'All partitions done.', { array: [11, 12, 22, 25, 34, 64, 90], done: true, comparing: [] }, { sorted: true }),
    step(9, 'Complexity', 'O(n log n) average.', { array: [11, 12, 22, 25, 34, 64, 90] }, { avg: 'O(n log n)' }),
    step(10, 'In-place', 'No extra array needed.', { array: [11, 12, 22, 25, 34, 64, 90] }, { space: 'O(log n)' }),
  ]
}

function binarySearchSteps(): VizStep[] {
  const array = [2, 5, 8, 12, 16, 19, 23, 38, 56, 72]
  const target = 16
  return [
    step(1, 'Sorted array', 'Binary search needs sorted data.', { array, target, low: 0, high: 9 }, { target }),
    step(2, 'low=0, high=9', 'Search space is full array.', { array, target, low: 0, high: 9, highlight: [0, 9] }, { low: 0, high: 9 }),
    step(3, 'mid=4', 'mid = (0+9)//2 = 4, value 16.', { array, target, low: 0, high: 9, mid: 4 }, { mid: 4, mid_value: 16 }),
    step(4, 'Found!', 'arr[mid] == target.', { array, target, low: 0, high: 9, mid: 4, found: true }, { result: 'index 4' }),
    step(5, 'Search left demo', 'If target=8, go left.', { array, target: 8, low: 0, high: 3, mid: 1 }, { direction: 'left' }),
    step(6, 'Search right demo', 'If target=38, go right.', { array, target: 38, low: 5, high: 9, mid: 7 }, { direction: 'right' }),
    step(7, 'Narrowing', 'Space halves each step.', { array, target, low: 5, high: 6, mid: 5 }, { iterations: 3 }),
    step(8, 'Not found', 'low > high → -1.', { array, target: 100, low: 5, high: 4 }, { result: -1 }),
    step(9, 'O(log n)', 'Halving gives logarithmic steps.', { array, target }, { time: 'O(log n)' }),
    step(10, 'Applications', 'Indexes, bisect, answer space.', { array, target: 16, mid: 4, found: true }, { uses: 'search' }),
  ]
}

function linearSearchSteps(): VizStep[] {
  const array = [4, 2, 7, 1, 9, 3]
  const target = 7
  return [
    step(1, 'Start index 0', 'Check each element.', { array, target, current: 0, highlight: [0] }, { i: 0 }),
    step(2, 'Check 4', '4 ≠ 7, continue.', { array, target, current: 0, highlight: [0], match: false }, { comparisons: 1 }),
    step(3, 'Check 2', 'Move to index 1.', { array, target, current: 1, highlight: [1] }, { comparisons: 2 }),
    step(4, 'Check 7', 'Match at index 2!', { array, target, current: 2, highlight: [2], match: true, found: true }, { index: 2 }),
    step(5, 'Worst case', 'Scan entire array if missing.', { array, target: 99, current: 5, highlight: [0, 1, 2, 3, 4, 5] }, { comparisons: 6 }),
    step(6, 'Unsorted OK', 'No order required.', { array, target }, { property: 'unordered' }),
    step(7, 'Sentinel trick', 'Optional optimization.', { array, target, sentinel: true }, { opt: 'sentinel' }),
    step(8, 'Vs binary', 'Linear O(n) vs binary O(log n).', { array, target }, { compare: 'binary needs sort' }),
    step(9, 'Complexity', 'O(n) time, O(1) space.', { array, target, highlight: [2], found: true }, { time: 'O(n)' }),
    step(10, 'Applications', 'Small lists, unsorted data.', { array, target, highlight: [2], found: true }, { uses: 'simple search' }),
  ]
}

function dpSteps(slug: string): VizStep[] {
  if (slug === 'knapsack') return knapsackDpSteps()
  if (slug === 'lcs') return lcsDpSteps()
  return fibDpSteps()
}

function fibDpSteps(): VizStep[] {
  return [
    step(1, 'Recursive tree', 'Naive fib repeats work.', { n: 5, tree: true, highlight: [] }, { naive: 'O(2^n)' }),
    step(2, 'Memo table', 'Store computed fib[i].', { table: [0, 1, 1, 2, 3], n: 5, highlight: [4] }, { fib5: 5 }),
    step(3, 'Base cases', 'fib(0)=0, fib(1)=1.', { table: [0, 1], highlight: [0, 1] }, { base: true }),
    step(4, 'Fill i=2', '1+0=1.', { table: [0, 1, 1], highlight: [2] }, { i: 2 }),
    step(5, 'Fill i=3', '1+1=2.', { table: [0, 1, 1, 2], highlight: [3] }, { i: 3 }),
    step(6, 'Fill i=4', '2+1=3.', { table: [0, 1, 1, 2, 3], highlight: [4] }, { i: 4 }),
    step(7, 'Fill i=5', '3+2=5.', { table: [0, 1, 1, 2, 3, 5], highlight: [5] }, { answer: 5 }),
    step(8, 'Space optimize', 'Only last two values needed.', { a: 3, b: 5, optimized: true }, { space: 'O(1)' }),
    step(9, 'O(n) time', 'Linear fill.', { table: [0, 1, 1, 2, 3, 5] }, { time: 'O(n)' }),
    step(10, 'Pattern', 'Overlapping subproblems + optimal substructure.', { table: [0, 1, 1, 2, 3, 5] }, { pattern: 'DP' }),
  ]
}

function knapsackDpSteps(): VizStep[] {
  return [
    step(1, 'Items & capacity', 'Weights [1,2,3], values [6,10,12], W=5.', { weights: [1, 2, 3], values: [6, 10, 12], W: 5 }, { capacity: 5 }),
    step(2, 'DP table init', 'Rows items, cols capacity 0..W.', { table: [[0], [0], [0], [0]], W: 5, highlight: [0] }, { cols: 6 }),
    step(3, 'Item 1 row', 'Take or skip item 1.', { table: [[0, 6, 6, 6, 6, 6]], row: 1, highlight: [1] }, { row: 1 }),
    step(4, 'Item 2 row', 'Better value 10 at w>=2.', { table: [[0, 6, 10, 16, 16, 16]], row: 2, highlight: [2] }, { row: 2 }),
    step(5, 'Item 3 row', 'Fill best for all w.', { table: [[0, 6, 10, 12, 18, 22]], row: 3, highlight: [5] }, { max: 22 }),
    step(6, 'Recurrence', 'dp[i][w] = max(skip, take if fits).', { recurrence: true, highlight: [3, 4] }, { formula: 'max' }),
    step(7, 'Traceback', 'Which items chosen?', { items: [2, 3], value: 22, highlight: [2, 3] }, { picked: [2, 3] }),
    step(8, 'Space optimize', '1D array of size W+1.', { optimized: true, W: 5 }, { space: 'O(W)' }),
    step(9, 'Complexity', 'O(n × W).', { table: [[0, 6, 10, 12, 18, 22]] }, { time: 'O(nW)' }),
    step(10, 'Applications', 'Budget, resource allocation.', { value: 22 }, { uses: 'knapsack' }),
  ]
}

function lcsDpSteps(): VizStep[] {
  return [
    step(1, 'Two strings', 'X=ABCDE, Y=ACE.', { x: 'ABCDE', y: 'ACE' }, { m: 5, n: 3 }),
    step(2, 'Table setup', '(m+1)×(n+1) grid.', { table: zeros(6, 4), highlight: [0] }, { size: '6x4' }),
    step(3, 'Match A-A', 'Diagonal +1.', { table: fillLcs(1), x: 'ABCDE', y: 'ACE', highlight: [1, 1] }, { cell: 1 }),
    step(4, 'Mismatch B-C', 'max(left, up).', { table: fillLcs(2), highlight: [2, 1] }, { cell: 1 }),
    step(5, 'Match C-E', 'Continue filling.', { table: fillLcs(3), highlight: [3, 2] }, { cell: 2 }),
    step(6, 'LCS length', 'Bottom-right = 3 (ACE).', { table: fillLcs(4), highlight: [5, 3], lcs: 3 }, { lcs: 3 }),
    step(7, 'Reconstruct', 'Trace back for subsequence.', { lcs_str: 'ACE', highlight: [3, 2, 1] }, { seq: 'ACE' }),
    step(8, 'Subsequence', 'Not necessarily contiguous.', { x: 'ABCDE', y: 'ACE', subsequence: true }, { note: 'subsequence' }),
    step(9, 'O(mn)', 'Nested loops fill table.', { table: fillLcs(4) }, { time: 'O(mn)' }),
    step(10, 'Applications', 'Diff, bioinformatics.', { lcs: 3 }, { uses: 'diff' }),
  ]
}

function zeros(r: number, c: number) {
  return Array.from({ length: r }, () => Array(c).fill(0))
}

function fillLcs(progress: number) {
  const t = zeros(6, 4)
  const vals = [0, 0, 1, 1, 2, 2, 2, 3]
  for (let i = 0; i <= 5; i++) for (let j = 0; j <= 3; j++) t[i][j] = Math.min(vals[progress] ?? 3, i, j, 3)
  t[5][3] = 3
  return t
}

function greedySteps(slug: string): VizStep[] {
  if (slug === 'huffman-coding') return huffmanSteps()
  return activitySteps()
}

function activitySteps(): VizStep[] {
  const intervals = [
    [1, 3],
    [2, 5],
    [4, 6],
    [6, 8],
    [5, 7],
  ]
  return [
    step(1, 'Intervals', 'Each [start, finish] activity.', { intervals, highlight: [] }, { count: 5 }),
    step(2, 'Sort by finish', 'Earliest finish first.', { intervals: [[1, 3], [2, 5], [4, 6], [5, 7], [6, 8]], sorted: true }, { sort: 'finish' }),
    step(3, 'Pick first', 'Take [1,3].', { intervals, selected: [0], highlight: [0] }, { picked: 1 }),
    step(4, 'Skip overlap', '[2,5] overlaps — skip.', { intervals, selected: [0], skip: 1, highlight: [1] }, { skip: 2 }),
    step(5, 'Pick [4,6]', 'Compatible next.', { intervals, selected: [0, 2], highlight: [2] }, { picked: 2 }),
    step(6, 'Pick [6,8]', 'Another compatible.', { intervals, selected: [0, 2, 3], highlight: [3] }, { picked: 3 }),
    step(7, 'Optimal count', '3 activities max.', { intervals, selected: [0, 2, 3], count: 3 }, { max: 3 }),
    step(8, 'Greedy choice', 'Local optimal → global.', { intervals, selected: [0, 2, 3], greedy: true }, { proof: 'exchange' }),
    step(9, 'O(n log n)', 'Sort dominates.', { intervals }, { time: 'O(n log n)' }),
    step(10, 'Applications', 'Scheduling rooms, CPUs.', { intervals, selected: [0, 2, 3] }, { uses: 'scheduling' }),
  ]
}

function huffmanSteps(): VizStep[] {
  return [
    step(1, 'Frequencies', 'a:5, b:9, c:12, d:13, e:16, f:45.', { freq: { a: 5, b: 9, c: 12, d: 13, e: 16, f: 45 } }, { chars: 6 }),
    step(2, 'Min heap', 'Each char is a leaf node.', { heap: ['a', 'b', 'c', 'd', 'e', 'f'], tree: true }, { nodes: 6 }),
    step(3, 'Merge a+b', 'Smallest two → internal node.', { merged: 'ab', sum: 14, highlight: ['a', 'b'] }, { sum: 14 }),
    step(4, 'Merge again', 'Combine smallest roots.', { merged: 'cab', sum: 26 }, { step: 2 }),
    step(5, 'Build tree', 'Repeat until one root.', { root: 'root', height: 4 }, { building: true }),
    step(6, 'Assign 0/1', 'Left=0, right=1 edges.', { codes: { f: '0', e: '10' }, highlight: ['f'] }, { prefix: true }),
    step(7, 'Short codes', 'f (45) gets shortest code.', { codes: { f: '0', c: '1110' }, highlight: ['f'] }, { frequent: 'short' }),
    step(8, 'Encode', 'Compress message with table.', { message: 'face', encoded: '...' }, { encode: true }),
    step(9, 'O(n log n)', 'Heap operations.', { freq: { f: 45 } }, { time: 'O(n log n)' }),
    step(10, 'Applications', 'ZIP, JPEG, MP3.', { codes: { f: '0' } }, { uses: 'compression' }),
  ]
}
