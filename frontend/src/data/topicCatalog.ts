import type { TopicDetail } from '@/types'
import { buildVisualization } from '@/data/viz/vizStepBuilders'
import { getExplanationForTopic } from '@/data/richExplanations'
import { getDefaultExplanation } from '@/data/topicExplanations'

export interface TopicMeta {
  slug: string
  module_slug: 'data-structures' | 'algorithms'
  title: string
  description: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  order: number
  prerequisites: string[]
  vizType: string
  xp_reward: number
}

export const ALL_TOPIC_META: TopicMeta[] = [
  // Data structures
  { slug: 'arrays', module_slug: 'data-structures', title: 'Arrays', description: 'Contiguous storage with O(1) index access', category: 'linear', difficulty: 'beginner', order: 1, prerequisites: [], vizType: 'array', xp_reward: 100 },
  { slug: 'strings', module_slug: 'data-structures', title: 'Strings', description: 'Character sequences and text algorithms', category: 'linear', difficulty: 'beginner', order: 2, prerequisites: ['arrays'], vizType: 'string', xp_reward: 110 },
  { slug: 'linked-lists', module_slug: 'data-structures', title: 'Linked Lists', description: 'Nodes chained by pointers', category: 'linear', difficulty: 'beginner', order: 3, prerequisites: ['arrays'], vizType: 'linked-list', xp_reward: 130 },
  { slug: 'stack', module_slug: 'data-structures', title: 'Stack', description: 'Last-in-first-out structure', category: 'linear', difficulty: 'beginner', order: 4, prerequisites: ['arrays'], vizType: 'stack', xp_reward: 120 },
  { slug: 'queue', module_slug: 'data-structures', title: 'Queue', description: 'First-in-first-out structure', category: 'linear', difficulty: 'beginner', order: 5, prerequisites: ['arrays'], vizType: 'queue', xp_reward: 120 },
  { slug: 'hash-table', module_slug: 'data-structures', title: 'Hash Table', description: 'Key-value mapping with hash functions', category: 'hash', difficulty: 'beginner', order: 6, prerequisites: ['arrays'], vizType: 'hash-table', xp_reward: 140 },
  { slug: 'heap', module_slug: 'data-structures', title: 'Heap', description: 'Priority queue with heap property', category: 'tree', difficulty: 'intermediate', order: 7, prerequisites: ['arrays'], vizType: 'heap', xp_reward: 150 },
  { slug: 'binary-tree', module_slug: 'data-structures', title: 'Binary Tree', description: 'Hierarchical structure with at most two children', category: 'tree', difficulty: 'beginner', order: 8, prerequisites: ['arrays'], vizType: 'tree', xp_reward: 140 },
  { slug: 'bst', module_slug: 'data-structures', title: 'Binary Search Tree', description: 'Ordered tree for fast search', category: 'tree', difficulty: 'intermediate', order: 9, prerequisites: ['binary-tree', 'binary-search'], vizType: 'bst', xp_reward: 160 },
  { slug: 'trie', module_slug: 'data-structures', title: 'Trie', description: 'Prefix tree for strings', category: 'tree', difficulty: 'intermediate', order: 10, prerequisites: ['strings'], vizType: 'trie', xp_reward: 150 },
  { slug: 'graph', module_slug: 'data-structures', title: 'Graph', description: 'Vertices and edges model', category: 'graph', difficulty: 'intermediate', order: 11, prerequisites: ['arrays'], vizType: 'graph', xp_reward: 160 },
  { slug: 'union-find', module_slug: 'data-structures', title: 'Union Find', description: 'Disjoint set union with path compression', category: 'graph', difficulty: 'intermediate', order: 12, prerequisites: ['graph'], vizType: 'union-find', xp_reward: 150 },
  // Sorting
  { slug: 'bubble-sort', module_slug: 'algorithms', title: 'Bubble Sort', description: 'Adjacent swaps sort', category: 'sorting', difficulty: 'beginner', order: 1, prerequisites: ['arrays'], vizType: 'sorting', xp_reward: 120 },
  { slug: 'selection-sort', module_slug: 'algorithms', title: 'Selection Sort', description: 'Select minimum each pass', category: 'sorting', difficulty: 'beginner', order: 2, prerequisites: ['arrays'], vizType: 'sorting', xp_reward: 120 },
  { slug: 'insertion-sort', module_slug: 'algorithms', title: 'Insertion Sort', description: 'Build sorted prefix', category: 'sorting', difficulty: 'beginner', order: 3, prerequisites: ['arrays'], vizType: 'sorting', xp_reward: 120 },
  { slug: 'merge-sort', module_slug: 'algorithms', title: 'Merge Sort', description: 'Divide and conquer merge', category: 'sorting', difficulty: 'intermediate', order: 4, prerequisites: ['arrays'], vizType: 'merge-sort', xp_reward: 160 },
  { slug: 'quick-sort', module_slug: 'algorithms', title: 'Quick Sort', description: 'Partition around pivot', category: 'sorting', difficulty: 'intermediate', order: 5, prerequisites: ['arrays'], vizType: 'quick-sort', xp_reward: 170 },
  { slug: 'heap-sort', module_slug: 'algorithms', title: 'Heap Sort', description: 'Extract max from heap', category: 'sorting', difficulty: 'intermediate', order: 6, prerequisites: ['heap'], vizType: 'heap-sort', xp_reward: 160 },
  // Searching
  { slug: 'linear-search', module_slug: 'algorithms', title: 'Linear Search', description: 'Scan every element', category: 'searching', difficulty: 'beginner', order: 7, prerequisites: ['arrays'], vizType: 'linear-search', xp_reward: 100 },
  { slug: 'binary-search', module_slug: 'algorithms', title: 'Binary Search', description: 'Halve sorted search space', category: 'searching', difficulty: 'beginner', order: 8, prerequisites: ['arrays'], vizType: 'binary-search', xp_reward: 150 },
  // Graph algorithms
  { slug: 'bfs', module_slug: 'algorithms', title: 'BFS', description: 'Breadth-first graph traversal', category: 'graph', difficulty: 'intermediate', order: 9, prerequisites: ['graph', 'queue'], vizType: 'bfs', xp_reward: 160 },
  { slug: 'dfs', module_slug: 'algorithms', title: 'DFS', description: 'Depth-first graph traversal', category: 'graph', difficulty: 'intermediate', order: 10, prerequisites: ['graph', 'stack'], vizType: 'dfs', xp_reward: 160 },
  { slug: 'dijkstra', module_slug: 'algorithms', title: "Dijkstra's Algorithm", description: 'Shortest path in weighted graphs', category: 'graph', difficulty: 'advanced', order: 11, prerequisites: ['graph', 'heap'], vizType: 'dijkstra', xp_reward: 180 },
  // DP
  { slug: 'fibonacci-dp', module_slug: 'algorithms', title: 'Fibonacci (DP)', description: 'Overlapping subproblems', category: 'dp', difficulty: 'beginner', order: 12, prerequisites: ['arrays'], vizType: 'dp', xp_reward: 140 },
  { slug: 'knapsack', module_slug: 'algorithms', title: '0/1 Knapsack', description: 'DP on capacity', category: 'dp', difficulty: 'intermediate', order: 13, prerequisites: ['arrays'], vizType: 'dp', xp_reward: 180 },
  { slug: 'lcs', module_slug: 'algorithms', title: 'Longest Common Subsequence', description: '2D DP on strings', category: 'dp', difficulty: 'intermediate', order: 14, prerequisites: ['strings'], vizType: 'dp', xp_reward: 170 },
  // Greedy
  { slug: 'activity-selection', module_slug: 'algorithms', title: 'Activity Selection', description: 'Greedy interval scheduling', category: 'greedy', difficulty: 'intermediate', order: 15, prerequisites: ['arrays'], vizType: 'greedy', xp_reward: 150 },
  { slug: 'huffman-coding', module_slug: 'algorithms', title: 'Huffman Coding', description: 'Optimal prefix codes', category: 'greedy', difficulty: 'advanced', order: 16, prerequisites: ['heap'], vizType: 'greedy', xp_reward: 170 },
]

export function buildTopicDetail(meta: TopicMeta): TopicDetail {
  const rich = getExplanationForTopic(meta.slug)
  const explanation = rich ?? getDefaultExplanation(meta)
  const visualization = buildVisualization(meta.slug, meta.vizType, meta.title)

  return {
    slug: meta.slug,
    module_slug: meta.module_slug,
    category: meta.category,
    title: meta.title,
    description: meta.description,
    difficulty: meta.difficulty,
    order: meta.order,
    xp_reward: meta.xp_reward,
    prerequisites: meta.prerequisites,
    explanation,
    visualization,
    experiment: getExperiment(meta.slug, meta.vizType),
  }
}

function getExperiment(slug: string, vizType: string) {
  const defaults: Record<string, Record<string, unknown>> = {
    array: { array: [10, 25, 8, 42, 17] },
    string: { array: ['D', 'S', 'A'] },
    'linked-list': { nodes: [10, 20, 30] },
    stack: { stack: [5, 10, 15] },
    queue: { queue: [1, 2, 3] },
    'hash-table': { buckets: [[], [42], []], key: 42 },
    heap: { heap: [90, 80, 70, 60, 50] },
    tree: { values: [8, 3, 10, 1, 6] },
    bst: { values: [8, 3, 10, 1, 6] },
    trie: { words: ['cat', 'car'] },
    graph: { nodes: ['A', 'B', 'C', 'D'], edges: [[0, 1], [1, 2], [0, 3]] },
    'union-find': { parent: [0, 0, 1, 2] },
    sorting: { array: [64, 34, 25, 12, 22, 11, 90] },
    'merge-sort': { array: [38, 27, 43, 3, 9] },
    'quick-sort': { array: [64, 34, 25, 12, 22] },
    'heap-sort': { array: [12, 11, 13, 5, 6] },
    'binary-search': { array: [2, 5, 8, 12, 16, 19, 23, 38], target: 16 },
    'linear-search': { array: [4, 2, 7, 1, 9], target: 7 },
    bfs: { nodes: ['A', 'B', 'C', 'D'], edges: [[0, 1], [0, 2], [1, 3]], start: 0 },
    dfs: { nodes: ['A', 'B', 'C', 'D'], edges: [[0, 1], [0, 2], [1, 3]], start: 0 },
    dijkstra: { nodes: ['A', 'B', 'C'], edges: [[0, 1, 4], [1, 2, 2], [0, 2, 10]], start: 0 },
    dp: { table: [[0, 1], [1, 2]] },
    greedy: { intervals: [[1, 3], [2, 5], [4, 6]] },
  }
  const key = vizType in defaults ? vizType : slug.includes('sort') ? 'sorting' : 'array'
  return {
    allowed_operations: ['reset', 'step'],
    initial_state: defaults[key] ?? defaults.array,
  }
}

export const ALL_TOPICS: TopicDetail[] = ALL_TOPIC_META.map(buildTopicDetail)

export function getCatalogTopic(slug: string): TopicDetail | undefined {
  return ALL_TOPICS.find((t) => t.slug === slug)
}

export const FALLBACK_MODULES = [
  {
    slug: 'data-structures',
    title: 'Data Structures',
    description: 'Visualize fundamental structures',
    icon: 'data-structures',
    order: 1,
    topic_count: ALL_TOPIC_META.filter((t) => t.module_slug === 'data-structures').length,
    topics: ALL_TOPICS.filter((t) => t.module_slug === 'data-structures'),
  },
  {
    slug: 'algorithms',
    title: 'Algorithms',
    description: 'Sorting, searching, graphs, DP, greedy',
    icon: 'algorithms',
    order: 2,
    topic_count: ALL_TOPIC_META.filter((t) => t.module_slug === 'algorithms').length,
    topics: ALL_TOPICS.filter((t) => t.module_slug === 'algorithms'),
  },
]
