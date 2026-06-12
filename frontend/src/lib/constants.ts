export const MODULES = [
  {
    slug: 'data-structures',
    title: 'Data Structures',
    iconKey: 'data-structures',
    description: 'Arrays, Linked Lists, Trees, and more — visualized in 3D',
    previews: ['Arrays', 'Linked Lists', 'Trees'],
    gradient: 'from-[#7C3AED]/25 to-[#A78BFA]/5',
  },
  {
    slug: 'algorithms',
    title: 'Algorithms',
    iconKey: 'algorithms',
    description: 'Sorting, Searching, and Graph traversals brought to life',
    previews: ['Sorting bars', 'Searching', 'Graph traversals'],
    gradient: 'from-[#EC4899]/25 to-[#7C3AED]/5',
  },
  {
    slug: 'games',
    title: 'DSA Games',
    iconKey: 'games',
    description: 'Learn through puzzles, races, and interactive challenges',
    previews: ['Puzzle nodes', 'Achievements', 'Interactive structures'],
    gradient: 'from-[#DB2777]/25 to-[#C084FC]/5',
  },
] as const

export const LEVEL_TITLES: Record<number, string> = {
  1: 'Beginner',
  10: 'Array Master',
  25: 'Tree Explorer',
  50: 'Algorithm Wizard',
  100: 'DSA Master',
}

export const ROADMAP_ORDER = [
  'arrays', 'strings', 'linked-lists', 'stack', 'queue',
  'binary-tree', 'graph', 'binary-search', 'bubble-sort',
]
