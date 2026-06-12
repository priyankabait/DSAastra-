import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import type { TopicSummary } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { FALLBACK_MODULES } from '@/data/fallbackTopics'
import { MODULE_ICONS } from '@/components/icons/DsastraIcons'

interface ModuleData {
  slug: string
  title: string
  description: string
  icon: string
  topics: TopicSummary[]
}

export function ModulePage() {
  const { moduleSlug } = useParams<{ moduleSlug: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['module', moduleSlug],
    queryFn: () => api<ModuleData>(`/modules/${moduleSlug}`),
    enabled: !!moduleSlug,
    retry: false,
  })

  const fallback = FALLBACK_MODULES.find((m) => m.slug === moduleSlug)
  const mod = data ?? fallback

  if (isLoading && !fallback) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-[#8B879B]">Loading...</div>
  }

  if (!mod) return <div className="max-w-7xl mx-auto px-6 py-16">Module not found</div>

  const ModIcon = MODULE_ICONS[mod.slug] ?? MODULE_ICONS['data-structures']

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <div className="w-14 h-14 rounded-xl glass flex items-center justify-center mb-4">
          <ModIcon size={32} />
        </div>
        <h1 className="text-4xl font-display font-semibold">{mod.title}</h1>
        <p className="text-[#B9B5C9] mt-2 max-w-2xl">{mod.description}</p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mod.topics.map((topic) => (
          <motion.div key={topic.slug} variants={fadeUp}>
            <Link to={`/learn/${moduleSlug}/${topic.slug}`}>
              <Card hover className="h-full">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold">{topic.title}</h3>
                  <Badge variant="purple">{topic.difficulty}</Badge>
                </div>
                <p className="text-sm text-[#8B879B] mb-4">{topic.description}</p>
                <MasteryBar value={0} />
                <p className="text-xs text-[#A78BFA] mt-3">+{topic.xp_reward} XP</p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
