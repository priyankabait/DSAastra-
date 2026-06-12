import { motion } from 'framer-motion'

interface Props {
  state: Record<string, unknown>
}

export function SortingViz({ state }: Props) {
  const array = (state.array as number[]) ?? [64, 34, 25, 12, 22, 11, 90]
  const comparing = (state.comparing as number[]) ?? []
  const max = Math.max(...array)

  return (
    <div className="flex items-end justify-center gap-1.5 h-52">
      {array.map((val, i) => (
        <motion.div
          key={i}
          layout
          className={`rounded-t-md bg-gradient-to-t ${
            comparing.includes(i)
              ? 'from-[#EC4899] to-[#DB2777]'
              : 'from-[#7C3AED] to-[#6D28D9]'
          }`}
          style={{ width: 36, height: `${(val / max) * 180}px` }}
          animate={{ scale: comparing.includes(i) ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  )
}
