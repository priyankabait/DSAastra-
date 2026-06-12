import type { ComponentType } from 'react'
import { ArrayViz } from './engines/ArrayViz'
import { BinarySearchViz } from './engines/BinarySearchViz'
import { SortingViz } from './engines/SortingViz'
import { StringViz } from './engines/StringViz'
import { LinkedListViz } from './engines/LinkedListViz'
import { StackQueueViz } from './engines/StackQueueViz'
import { HashTableViz } from './engines/HashTableViz'
import { HeapViz } from './engines/HeapViz'
import { TreeViz } from './engines/TreeViz'
import { GraphViz } from './engines/GraphViz'
import { UnionFindViz } from './engines/UnionFindViz'
import { TrieViz } from './engines/TrieViz'
import { DPTableViz } from './engines/DPTableViz'
import { MergeSortViz } from './engines/MergeSortViz'
import { QuickSortViz } from './engines/QuickSortViz'
import { LinearSearchViz } from './engines/LinearSearchViz'
import { GreedyViz } from './engines/GreedyViz'

const REGISTRY: Record<string, ComponentType<{ state: Record<string, unknown> }>> = {
  array: ArrayViz,
  string: StringViz,
  'linked-list': LinkedListViz,
  stack: StackQueueViz,
  queue: StackQueueViz,
  'hash-table': HashTableViz,
  heap: HeapViz,
  'heap-sort': HeapViz,
  tree: TreeViz,
  bst: TreeViz,
  trie: TrieViz,
  graph: GraphViz,
  bfs: GraphViz,
  dfs: GraphViz,
  dijkstra: GraphViz,
  'union-find': UnionFindViz,
  sorting: SortingViz,
  'merge-sort': MergeSortViz,
  'quick-sort': QuickSortViz,
  'binary-search': BinarySearchViz,
  'linear-search': LinearSearchViz,
  dp: DPTableViz,
  greedy: GreedyViz,
}

export function getVisualizationComponent(vizType: string) {
  return REGISTRY[vizType] ?? ArrayViz
}
