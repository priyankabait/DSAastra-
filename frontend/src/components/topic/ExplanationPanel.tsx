import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import type { ExplanationContent } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

interface Props {
  content: ExplanationContent
  topicTitle?: string
  onComplete?: () => void
}

const sectionVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function RevealCard({
  children,
  className = '',
  accent = 'default',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  accent?: 'default' | 'analogy' | 'fun' | 'deep' | 'interview' | 'complexity'
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const accents = {
    default: 'border-white/[0.08] hover:border-[#7C3AED]/25',
    analogy: 'border-[#EC4899]/25 bg-gradient-to-br from-[#EC4899]/10 to-transparent',
    fun: 'border-[#A78BFA]/30 bg-gradient-to-br from-[#7C3AED]/15 to-transparent',
    deep: 'border-[#6D28D9]/30 bg-gradient-to-br from-[#6D28D9]/10 to-[#13111A]',
    interview: 'border-[#C084FC]/25 bg-[#221D30]/80',
    complexity: 'border-[#7C3AED]/20',
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={sectionVariants}
      transition={{ delay }}
      className={`rounded-2xl border p-6 backdrop-blur-sm transition-colors duration-300 ${accents[accent]} ${className}`}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ children, color = 'purple' }: { children: React.ReactNode; color?: string }) {
  const colors: Record<string, string> = {
    purple: 'text-[#A78BFA]',
    pink: 'text-[#EC4899]',
    lavender: 'text-[#C084FC]',
  }
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-2 ${colors[color] ?? colors.purple}`}>
      {children}
    </p>
  )
}

export function ExplanationPanel({ content, topicTitle, onComplete }: Props) {
  const [activeStep, setActiveStep] = useState(0)
  const steps = content.how_it_works_steps ?? []

  return (
    <div className="max-w-4xl space-y-5 pb-8">
      {/* Hook banner */}
      {content.hook && (
        <RevealCard accent="fun" delay={0}>
          <SectionLabel color="pink">Start here</SectionLabel>
          <p className="text-xl md:text-2xl font-semibold text-[#F8F7FF] leading-snug">{content.hook}</p>
          {topicTitle && (
            <p className="text-sm text-[#8B879B] mt-3">
              Welcome to <span className="text-[#A78BFA]">{topicTitle}</span> — let&apos;s make it click.
            </p>
          )}
        </RevealCard>
      )}

      <RevealCard delay={0.05}>
        <SectionLabel>What is it?</SectionLabel>
        <h3 className="text-lg font-semibold text-[#F8F7FF] mb-3">The core idea</h3>
        <p className="text-[#B9B5C9] leading-relaxed text-base">{content.what_is_it}</p>
        {content.deep_dive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: 'auto' }}
            viewport={{ once: true }}
            className="mt-5 pt-5 border-t border-white/10"
          >
            <SectionLabel color="lavender">Deep dive</SectionLabel>
            <p className="text-[#B9B5C9] leading-relaxed">{content.deep_dive}</p>
          </motion.div>
        )}
      </RevealCard>

      <RevealCard delay={0.1}>
        <SectionLabel>Why it exists</SectionLabel>
        <h3 className="text-lg font-semibold text-[#F8F7FF] mb-3">The problem it solves</h3>
        <p className="text-[#B9B5C9] leading-relaxed">{content.why_it_exists}</p>
      </RevealCard>

      <RevealCard accent="analogy" delay={0.15}>
        <SectionLabel color="pink">Real-world analogy</SectionLabel>
        <p className="text-[#F8F7FF] text-lg leading-relaxed italic">&ldquo;{content.real_world_analogy}&rdquo;</p>
        {content.memory_trick && (
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-4 text-sm text-[#A78BFA] font-medium"
          >
            Memory trick: {content.memory_trick}
          </motion.p>
        )}
      </RevealCard>

      {/* Interactive how-it-works steps */}
      <RevealCard accent="deep" delay={0.2}>
        <SectionLabel>How it works</SectionLabel>
        <p className="text-[#B9B5C9] leading-relaxed mb-5">{content.how_it_works}</p>

        {steps.length > 0 && (
          <div className="mt-2">
            <div className="flex gap-2 flex-wrap mb-4">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={`w-9 h-9 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeStep === i
                      ? 'bg-[#7C3AED] text-white scale-110'
                      : 'bg-white/5 text-[#8B879B] hover:bg-white/10'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 24, rotateY: -4 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -24, rotateY: 4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 rounded-xl bg-[#050507]/60 border border-white/10"
              >
                <p className="text-[#EC4899] text-sm font-semibold mb-2">
                  Step {activeStep + 1}: {steps[activeStep]?.title}
                </p>
                <p className="text-[#B9B5C9] leading-relaxed">{steps[activeStep]?.body}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-between mt-4">
              <Button
                variant="ghost"
                size="sm"
                disabled={activeStep <= 0}
                onClick={() => setActiveStep((s) => s - 1)}
              >
                Previous
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={activeStep >= steps.length - 1}
                onClick={() => setActiveStep((s) => s + 1)}
              >
                Next step
              </Button>
            </div>
          </div>
        )}
      </RevealCard>

      {content.fun_fact && (
        <RevealCard accent="fun" delay={0.25}>
          <SectionLabel color="pink">Did you know?</SectionLabel>
          <p className="text-[#B9B5C9] leading-relaxed">{content.fun_fact}</p>
        </RevealCard>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-4"
      >
        <RevealCard accent="complexity" delay={0}>
          <SectionLabel>Time</SectionLabel>
          <Badge variant="purple" className="text-sm px-3 py-1">
            {content.time_complexity}
          </Badge>
        </RevealCard>
        <RevealCard accent="complexity" delay={0.05}>
          <SectionLabel>Space</SectionLabel>
          <Badge variant="purple" className="text-sm px-3 py-1">
            {content.space_complexity}
          </Badge>
        </RevealCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-4"
      >
        <RevealCard delay={0}>
          <SectionLabel>Advantages</SectionLabel>
          <ul className="space-y-2.5 mt-2">
            {content.advantages.map((a, i) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-[#B9B5C9] text-sm flex gap-2"
              >
                <span className="text-emerald-400 font-bold">+</span> {a}
              </motion.li>
            ))}
          </ul>
        </RevealCard>
        <RevealCard delay={0.05}>
          <SectionLabel>Watch out</SectionLabel>
          <ul className="space-y-2.5 mt-2">
            {content.disadvantages.map((d, i) => (
              <motion.li
                key={d}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-[#B9B5C9] text-sm flex gap-2"
              >
                <span className="text-rose-400 font-bold">−</span> {d}
              </motion.li>
            ))}
          </ul>
        </RevealCard>
      </motion.div>

      <RevealCard delay={0.1}>
        <SectionLabel>Where you&apos;ll see it</SectionLabel>
        <div className="flex flex-wrap gap-2 mt-2">
          {content.applications.map((a, i) => (
            <motion.span
              key={a}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Badge>{a}</Badge>
            </motion.span>
          ))}
        </div>
      </RevealCard>

      <RevealCard accent="interview" delay={0.15}>
        <SectionLabel color="lavender">Interview notes</SectionLabel>
        <ul className="space-y-3 mt-2">
          {content.interview_notes.map((n, i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-[#B9B5C9] text-sm flex gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/5"
            >
              <span className="text-[#EC4899] font-mono text-xs shrink-0 pt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              {n}
            </motion.li>
          ))}
        </ul>
        {content.pro_tip && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-4 text-sm text-[#A78BFA] border-l-2 border-[#7C3AED] pl-4"
          >
            Pro tip: {content.pro_tip}
          </motion.p>
        )}
      </RevealCard>

      {content.key_takeaway && (
        <RevealCard accent="fun" delay={0.2}>
          <SectionLabel color="pink">Key takeaway</SectionLabel>
          <p className="text-lg font-medium text-[#F8F7FF] leading-relaxed">{content.key_takeaway}</p>
        </RevealCard>
      )}

      {onComplete && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button onClick={onComplete} className="w-full sm:w-auto">
            Mark Explanation Complete
          </Button>
        </motion.div>
      )}
    </div>
  )
}
