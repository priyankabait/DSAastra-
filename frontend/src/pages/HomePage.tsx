import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { MODULES } from '@/lib/constants'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { HomeCardScene } from '@/three/HomeCardScene'
import { HeroCinematicBackground } from '@/components/home/HeroCinematicBackground'
import { FeatureStrip } from '@/components/home/FeatureStrip'
import { MODULE_ICONS } from '@/components/icons/DsastraIcons'

export function HomePage() {
  return (
    <div className="relative">
      {/* Full-bleed cinematic hero */}
      <section className="relative min-h-[88vh] flex flex-col justify-center overflow-hidden -mx-0">
        <HeroCinematicBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-[0.35em] text-[#A78BFA] mb-6 font-medium"
            >
              Visual DSA Learning Platform
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-7xl font-semibold mb-6 text-gradient leading-[1.08] tracking-tight"
            >
              Make DSA Easy, Visual & Enjoyable
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-[#B9B5C9] max-w-2xl mx-auto mb-3 font-light">
              Learn → Visualize → Experiment → Quiz → Practice → Master
            </motion.p>
            <motion.p variants={fadeUp} className="text-[#8B879B] max-w-xl mx-auto mb-12 text-sm md:text-base">
              Premium interactive learning for data structures, algorithms, and problem solving.
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-4 justify-center flex-wrap">
              <Link to="/learn">
                <Button size="lg">Start Learning</Button>
              </Link>
              <Link to="/galaxy">
                <Button variant="secondary" size="lg">
                  Explore Galaxy
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Module cards */}
      <section className="max-w-7xl mx-auto px-6 pb-24 pt-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-display font-semibold mb-2 text-center">
            Choose Your Path
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#8B879B] text-center mb-12 text-sm">
            Three immersive learning experiences
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {MODULES.map((mod, i) => {
              const Icon = MODULE_ICONS[mod.slug] ?? MODULE_ICONS['data-structures']
              return (
                <motion.div key={mod.slug} variants={fadeUp}>
                  <Link to={mod.slug === 'games' ? '/games' : `/learn/${mod.slug}`}>
                    <Card
                      hover
                      className={`h-full bg-gradient-to-br ${mod.gradient} relative overflow-hidden group border-white/[0.08]`}
                    >
                      <div className="absolute inset-0 opacity-25 pointer-events-none">
                        <Canvas camera={{ position: [0, 0, 4], fov: 45 }} gl={{ antialias: true, alpha: true }}>
                          <HomeCardScene variant={i} />
                        </Canvas>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 rounded-xl glass flex items-center justify-center mb-5">
                          <Icon size={28} />
                        </div>
                        <h2 className="text-2xl font-display font-semibold mb-2">{mod.title}</h2>
                        <p className="text-[#B9B5C9] text-sm mb-4 leading-relaxed">{mod.description}</p>
                        <ul className="text-[#8B879B] text-xs space-y-1.5 mb-6">
                          {mod.previews.map((p) => (
                            <li key={p} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-[#7C3AED]" />
                              {p}
                            </li>
                          ))}
                        </ul>
                        <span className="text-[#A78BFA] text-sm font-medium group-hover:text-[#EC4899] transition-colors">
                          Explore →
                        </span>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      <FeatureStrip />
    </div>
  )
}
