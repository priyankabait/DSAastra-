import { motion } from 'framer-motion'

export function TreeViz({ state }: { state: Record<string, unknown> }) {
  const values = (state.values as number[]) ?? [8, 3, 10, 1, 6]
  const highlight = (state.highlight as number[]) ?? []
  const isBst = state.isBst as boolean | undefined

  const layout = [
    [values[0]],
    values.slice(1, 3),
    values.slice(3, 6),
  ].filter((row) => row.some((v) => v !== undefined))

  return (
    <div className="flex flex-col items-center gap-3">
      {isBst && <p className="text-xs text-[#A78BFA]">BST: left &lt; node &lt; right</p>}
      {layout.map((row, ri) => (
        <div key={ri} className="flex gap-6 justify-center">
          {row.map((val, ci) => {
            const idx = ri === 0 ? 0 : ri === 1 ? ci + 1 : ci + 3
            return (
              <motion.div
                key={`${ri}-${ci}`}
                animate={{ scale: highlight.includes(idx) ? 1.12 : 1 }}
                className={`w-11 h-11 rounded-full flex items-center justify-center font-bold border-2 ${
                  highlight.includes(idx) ? 'border-[#EC4899] bg-[#EC4899]/20' : 'border-[#7C3AED]/40 bg-[#221D30]'
                }`}
              >
                {val}
              </motion.div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
