import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import { MODULES } from '@/lib/constants'
import { Card } from '@/components/ui/Card'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { MODULE_ICONS } from '@/components/icons/DsastraIcons'

export function LearnPage() {
  const { data: modules } = useQuery({
    queryKey: ['modules'],
    queryFn: () =>
      api<{ slug: string; title: string; description: string; icon: string; topic_count: number }[]>('/modules'),
    retry: false,
  })

  const list = modules ?? MODULES.map((m) => ({ ...m, topic_count: 0, icon: m.iconKey }))

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-display font-semibold mb-2">Learn DSA</h1>
      <p className="text-[#B9B5C9] mb-12">Choose a module to begin your visual learning journey.</p>

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid md:grid-cols-2 gap-6">
        {list.filter((m) => m.slug !== 'games').map((mod) => {
          const Icon = MODULE_ICONS[mod.slug] ?? MODULE_ICONS['data-structures']
          return (
            <motion.div key={mod.slug} variants={fadeUp}>
              <Link to={`/learn/${mod.slug}`}>
                <Card hover className="flex gap-6 items-center border-white/[0.08]">
                  <div className="w-14 h-14 rounded-xl glass flex items-center justify-center shrink-0">
                    <Icon size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-semibold">{mod.title}</h2>
                    <p className="text-[#8B879B] text-sm mt-1">{mod.description}</p>
                    {'topic_count' in mod && mod.topic_count > 0 && (
                      <p className="text-xs text-[#A78BFA] mt-2">{mod.topic_count} topics</p>
                    )}
                  </div>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
