import { ALL_TOPIC_META } from '@/data/topicCatalog'
import type { Planet } from '@/types'

const COLORS = ['#7C3AED', '#A78BFA', '#EC4899', '#6366F1', '#8B5CF6', '#C084FC']

export function getCatalogPlanets(): Planet[] {
  const n = ALL_TOPIC_META.length
  return ALL_TOPIC_META.map((t, i) => {
    const angle = (i / n) * Math.PI * 2
    const ring = 4 + (i % 3) * 1.2
    return {
      topic_slug: t.slug,
      name: t.title,
      position: {
        x: Math.cos(angle) * ring,
        y: ((i % 7) - 3) * 0.55,
        z: Math.sin(angle) * ring,
      },
      color: COLORS[i % COLORS.length],
      size: t.difficulty === 'advanced' ? 1.35 : t.difficulty === 'intermediate' ? 1.2 : 1.05,
      unlocked: true,
      mastery: 0,
      completed: false,
    }
  })
}

export function moduleSlugForTopic(slug: string): 'data-structures' | 'algorithms' {
  return ALL_TOPIC_META.find((t) => t.slug === slug)?.module_slug ?? 'data-structures'
}
