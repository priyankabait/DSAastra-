import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

const FEATURES = [
  { title: '10-step visualizations', desc: 'Guided animations for every concept', to: '/learn' },
  { title: 'Live experiments', desc: 'Build and manipulate structures', to: '/learn' },
  { title: 'Interactive quizzes', desc: 'Easy, medium, hard mastery checks', to: '/learn' },
  { title: 'Knowledge Galaxy', desc: 'Navigate topics as 3D planets', to: '/galaxy' },
  { title: 'DSA Games', desc: 'Learn through puzzles and races', to: '/games' },
  { title: 'AI Tutor Astra', desc: 'Context-aware help on every page', to: '/learn' },
]

export function FeatureStrip() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {FEATURES.map((f) => (
          <motion.div key={f.title} variants={fadeUp}>
            <Link
              to={f.to}
              className="block p-5 rounded-2xl border border-white/[0.08] bg-[#13111A]/60 hover:border-[#7C3AED]/30 hover:bg-[#191622]/80 transition-all duration-300"
            >
              <h3 className="font-semibold text-[#F8F7FF] mb-1">{f.title}</h3>
              <p className="text-sm text-[#8B879B]">{f.desc}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
