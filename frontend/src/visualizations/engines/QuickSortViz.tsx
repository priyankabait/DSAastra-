import { motion } from 'framer-motion'

export function QuickSortViz({ state }: { state: Record<string, unknown> }) {
  const array = (state.array as number[]) ?? [64, 34, 25, 12, 22, 11, 90]
  const pivot = state.pivot as number | undefined
  const comparing = (state.comparing as number[]) ?? []
  const max = Math.max(...array, 1)

  return (
    <div className="w-full">
      {pivot !== undefined && (
        <p className="text-center text-sm text-[#EC4899] mb-4">
          Pivot index {pivot} = <strong>{array[pivot]}</strong>
        </p>
      )}
      <div className="flex items-end justify-center gap-1.5 h-48">
        {array.map((val, i) => (
          <motion.div
            key={i}
            layout
            className={`rounded-t-md ${
              i === pivot ? 'bg-gradient-to-t from-[#EC4899] to-[#DB2777]' : comparing.includes(i) ? 'from-[#A78BFA] to-[#7C3AED]' : 'from-[#7C3AED] to-[#6D28D9]'
            } bg-gradient-to-t`}
            style={{ width: 32, height: `${(val / max) * 160}px` }}
            animate={{ scale: i === pivot || comparing.includes(i) ? 1.08 : 1 }}
          />
        ))}
      </div>
      <div className="flex justify-center gap-1 mt-2">
        {array.map((_, i) => (
          <span key={i} className={`text-[10px] w-8 text-center ${i === pivot ? 'text-[#EC4899]' : 'text-[#5F5B6E]'}`}>
            {i}
          </span>
        ))}
      </div>
    </div>
  )
}
