import { motion } from 'framer-motion'

interface Props {
  state: Record<string, unknown>
}

export function BinarySearchViz({ state }: Props) {
  const array = (state.array as number[]) ?? []
  const low = state.low as number | undefined
  const high = state.high as number | undefined
  const mid = state.mid as number | undefined
  const target = state.target as number | undefined
  const found = state.found as boolean | undefined

  const getColor = (i: number) => {
    if (mid === i) return found ? 'from-emerald-500 to-emerald-600' : 'from-[#EC4899] to-[#DB2777]'
    if (low !== undefined && high !== undefined && i >= low && i <= high) return 'from-[#7C3AED] to-[#6D28D9]'
    return 'from-[#221D30] to-[#191622]'
  }

  return (
    <div className="w-full">
      {target !== undefined && (
        <p className="text-center text-[#B9B5C9] mb-6">
          Target: <span className="text-[#EC4899] font-bold text-xl">{target}</span>
          {found && <span className="ml-3 text-emerald-400">✓ Found!</span>}
        </p>
      )}
      <div className="flex items-end justify-center gap-2 h-48">
        {array.map((val, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <motion.div
              layout
              className={`w-12 rounded-t-lg bg-gradient-to-t ${getColor(i)} flex items-end justify-center pb-2`}
              style={{ height: `${Math.max(40, val * 2)}px` }}
              animate={{ scale: mid === i ? 1.08 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-xs font-bold text-white">{val}</span>
            </motion.div>
            <span className={`text-xs ${mid === i ? 'text-[#EC4899] font-bold' : 'text-[#5F5B6E]'}`}>
              {i}
              {low === i && ' L'}
              {high === i && ' H'}
              {mid === i && ' M'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
