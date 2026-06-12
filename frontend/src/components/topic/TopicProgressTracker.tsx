import { cn } from '@/lib/utils'

const STEPS = ['Explanation', 'Visuals', 'Experiment', 'Quizzy'] as const

type Completion = {
  explanation: boolean
  visuals: boolean
  experiment: boolean
  quizzy: boolean
}

interface Props {
  completion: Completion
  className?: string
}

export function TopicProgressTracker({ completion, className }: Props) {
  const map: Record<(typeof STEPS)[number], boolean> = {
    Explanation: completion.explanation,
    Visuals: completion.visuals,
    Experiment: completion.experiment,
    Quizzy: completion.quizzy,
  }

  const allDone = Object.values(completion).every(Boolean)

  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {STEPS.map((step) => {
        const done = map[step]
        return (
          <div
            key={step}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border transition-colors',
              done
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-white/10 bg-white/[0.03] text-[#5F5B6E]'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold',
                done ? 'bg-emerald-500/30 text-emerald-300' : 'bg-white/5'
              )}
            >
              {done ? '✓' : ''}
            </span>
            {step}
          </div>
        )
      })}
      {allDone && (
        <span className="text-xs text-[#A78BFA] font-medium self-center px-2">Completed</span>
      )}
    </div>
  )
}
