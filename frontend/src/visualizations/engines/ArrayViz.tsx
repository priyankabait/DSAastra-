import { motion } from 'framer-motion'

interface Props {
  state: Record<string, unknown>
}

export function ArrayViz({ state }: Props) {
  const array = (state.array as number[]) ?? [10, 25, 8, 42, 17]
  const highlight = (state.highlight as number[]) ?? []

  return (
    <div className="flex items-center justify-center gap-3 flex-wrap">
      {array.map((val, i) => (
        <motion.div
          key={i}
          layout
          className={`w-16 h-16 rounded-xl flex items-center justify-center font-bold text-lg border-2 ${
            highlight.includes(i)
              ? 'border-[#EC4899] bg-[#EC4899]/20 text-[#F8F7FF]'
              : 'border-[#7C3AED]/30 bg-[#221D30] text-[#B9B5C9]'
          }`}
          animate={{ scale: highlight.includes(i) ? 1.1 : 1 }}
        >
          {val}
        </motion.div>
      ))}
    </div>
  )
}
