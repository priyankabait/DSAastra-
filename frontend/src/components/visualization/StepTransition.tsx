import { motion } from 'framer-motion'

interface Props {
  current: number
  total: number
  title: string
}

export function StepTransition({ current, total, title }: Props) {
  const pct = (current / total) * 100

  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs text-[#8B879B] mb-2">
        <span>Step {current} of {total}</span>
        <span className="text-[#A78BFA] truncate max-w-[60%]">{title}</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#221D30] overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
