import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { api } from '@/lib/api'
import type { DashboardData } from '@/types'
import { Card } from '@/components/ui/Card'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { useAuthStore } from '@/stores/authStore'
import { formatXP } from '@/lib/utils'
import { IconStreak } from '@/components/icons/DsastraIcons'
import { QuickActions } from '@/components/dashboard/QuickActions'

const DEMO_DASHBOARD: DashboardData = {
  xp: 1250,
  level: 5,
  level_title: 'Beginner',
  current_streak: 12,
  mastery_percentage: 34,
  topics_completed: 2,
  total_topics: 12,
  quiz_accuracy: 78.5,
  roadmap: [
    { slug: 'arrays', title: 'Arrays', completed: true, mastery: 82 },
    { slug: 'binary-search', title: 'Binary Search', completed: false, mastery: 60 },
    { slug: 'bubble-sort', title: 'Bubble Sort', completed: false, mastery: 25 },
  ],
}

function ActivityHeatmap() {
  const days = Array.from({ length: 52 * 7 }, () => ({
    active: Math.random() > 0.6,
    intensity: Math.floor(Math.random() * 4),
  }))

  return (
    <div className="flex flex-wrap gap-1">
      {days.map((d, i) => (
        <div
          key={i}
          className="w-2.5 h-2.5 rounded-sm"
          style={{
            background: d.active
              ? `rgba(124, 58, 237, ${0.2 + d.intensity * 0.2})`
              : 'rgba(34, 29, 48, 0.8)',
          }}
        />
      ))}
    </div>
  )
}

export function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api<DashboardData>('/users/me/dashboard'),
    retry: false,
  })

  const d = data ?? DEMO_DASHBOARD

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-display font-semibold mb-1">Dashboard</h1>
      <p className="text-[#8B879B] mb-10">Your learning command center{user ? `, ${user.display_name}` : ''}</p>

      <QuickActions />

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'XP', value: formatXP(d.xp), color: 'text-[#A78BFA]' },
          { label: `Level ${d.level}`, value: d.level_title, color: 'text-[#EC4899]' },
          { label: 'Streak', value: `${d.current_streak} days`, color: 'text-[#EC4899]', icon: true },
          { label: 'Mastery', value: `${d.mastery_percentage}%`, color: 'text-[#C084FC]' },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <Card className="border-white/[0.08]">
              <p className="text-xs text-[#8B879B] flex items-center gap-1.5">
                {'icon' in stat && stat.icon && <IconStreak size={14} />}
                {stat.label}
              </p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-lg font-semibold mb-4">DSA Mastery Roadmap</h2>
          <div className="space-y-4">
            {d.roadmap.map((node, i) => (
              <div key={node.slug} className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${node.completed ? 'bg-[#7C3AED] shadow-[0_0_8px_#7C3AED]' : i === d.roadmap.findIndex((n) => !n.completed) ? 'bg-[#EC4899]' : 'bg-[#3a3548]'}`} />
                <div className="flex-1">
                  <Link to={`/learn/${node.slug.includes('sort') || node.slug.includes('search') ? 'algorithms' : 'data-structures'}/${node.slug}`} className="text-sm hover:text-[#A78BFA]">
                    {node.title}
                  </Link>
                  <MasteryBar value={node.mastery} showLabel={false} className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-4">Activity Heatmap</h2>
          <ActivityHeatmap />
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#8B879B]">Topics Completed</p>
              <p className="text-xl font-bold">{d.topics_completed}/{d.total_topics}</p>
            </div>
            <div>
              <p className="text-[#8B879B]">Quiz Accuracy</p>
              <p className="text-xl font-bold">{d.quiz_accuracy}%</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
