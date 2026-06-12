import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { fadeUp, staggerContainer } from '@/lib/motion'

const ACTIONS = [
  { to: '/learn', label: 'Continue learning', desc: 'Pick up your next topic', color: 'from-[#7C3AED]/20' },
  { to: '/galaxy', label: 'Knowledge Galaxy', desc: 'Explore 3D topic planets', color: 'from-[#EC4899]/20' },
  { to: '/games', label: 'DSA Games', desc: 'Play to reinforce concepts', color: 'from-[#DB2777]/20' },
  { to: '/problems', label: 'Practice', desc: 'Solve coding problems', color: 'from-[#6D28D9]/20' },
  { to: '/challenges', label: 'Daily challenge', desc: 'Earn bonus XP today', color: 'from-[#A78BFA]/20' },
]

export function QuickActions() {
  return (
    <div className="mb-10">
      <h2 className="text-lg font-semibold mb-4">Quick actions</h2>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {ACTIONS.map((a) => (
          <motion.div key={a.to} variants={fadeUp}>
            <Link to={a.to}>
              <Card
                hover
                className={`h-full bg-gradient-to-br ${a.color} to-transparent border-white/[0.08]`}
              >
                <p className="font-medium text-[#F8F7FF]">{a.label}</p>
                <p className="text-xs text-[#8B879B] mt-1">{a.desc}</p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
