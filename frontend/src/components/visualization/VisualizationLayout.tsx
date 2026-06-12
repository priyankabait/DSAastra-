import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { VizStep } from '@/types'
import { useVisualizationStore } from '@/stores/visualizationStore'
import { useAIStore } from '@/stores/aiStore'
import { Button } from '@/components/ui/Button'
import { ProgressRing } from '@/components/ui/ProgressRing'
import { getVisualizationComponent } from '@/visualizations/registry'
import { StepTransition } from './StepTransition'

interface Props {
  steps: VizStep[]
  vizType: string
  topicSlug: string
  onStepComplete?: (step: number) => void
}

const slideVariants = {
  enter: { opacity: 0, x: 40, filter: 'blur(6px)' },
  center: { opacity: 1, x: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, x: -40, filter: 'blur(6px)' },
}

export function VisualizationLayout({ steps, vizType, topicSlug, onStepComplete }: Props) {
  const { currentStep, totalSteps, isPlaying, setStep, setTotalSteps, nextStep, prevStep, togglePlay, reset, setMetrics } =
    useVisualizationStore()
  const setAIContext = useAIStore((s) => s.setContext)

  useEffect(() => {
    setTotalSteps(steps.length)
    setStep(1)
    setAIContext(topicSlug, 1)
  }, [steps, topicSlug, setTotalSteps, setStep, setAIContext])

  useEffect(() => {
    setAIContext(topicSlug, currentStep)
  }, [currentStep, topicSlug, setAIContext])

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      const store = useVisualizationStore.getState()
      if (store.currentStep < store.totalSteps) {
        store.nextStep()
      } else {
        store.togglePlay()
      }
    }, 2800)
    return () => clearInterval(timer)
  }, [isPlaying])

  const step = steps[currentStep - 1]
  const VizComponent = getVisualizationComponent(vizType)

  useEffect(() => {
    if (step) setMetrics(step.metrics)
  }, [step, setMetrics])

  if (!step) return null

  const handleNext = () => {
    onStepComplete?.(currentStep)
    nextStep()
  }

  return (
    <div className="grid lg:grid-cols-[280px_1fr_220px] gap-4 min-h-[520px]">
      <div className="glass rounded-2xl p-5 border border-white/[0.08]">
        <StepTransition current={currentStep} total={totalSteps} title={step.title} />
        <h3 className="text-xl font-semibold mb-3 text-[#F8F7FF]">{step.title}</h3>
        <p className="text-sm text-[#B9B5C9] leading-relaxed mb-4">{step.description}</p>
        {step.learning_notes.length > 0 && (
          <div>
            <p className="text-xs font-medium text-[#A78BFA] mb-2">Learning Notes</p>
            <ul className="space-y-1">
              {step.learning_notes.map((n) => (
                <li key={n} className="text-xs text-[#8B879B]">• {n}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="glass rounded-2xl p-6 flex flex-col border border-white/[0.08]">
        <div className="flex-1 flex items-center justify-center min-h-[320px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${topicSlug}-${currentStep}`}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <VizComponent state={step.state} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-white/10">
          <Button variant="secondary" size="sm" onClick={prevStep} disabled={currentStep <= 1}>
            Prev
          </Button>
          <Button size="sm" onClick={handleNext} disabled={currentStep >= totalSteps}>
            Next
          </Button>
          <Button variant="ghost" size="sm" onClick={reset}>
            Replay
          </Button>
          <Button variant={isPlaying ? 'primary' : 'secondary'} size="sm" onClick={togglePlay}>
            {isPlaying ? 'Pause' : 'Auto'}
          </Button>
          <ProgressRing current={currentStep} total={totalSteps} size={44} />
        </div>
      </div>

      <div className="glass rounded-2xl p-5 border border-white/[0.08]">
        <h4 className="text-sm font-semibold text-[#A78BFA] mb-4">Live Metrics</h4>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            {Object.entries(step.metrics).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center text-sm">
                <span className="text-[#8B879B] capitalize">{key.replace(/_/g, ' ')}</span>
                <span className="text-[#F8F7FF] font-mono">{String(value)}</span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
