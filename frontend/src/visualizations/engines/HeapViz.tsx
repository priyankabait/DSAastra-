import { motion } from 'framer-motion'

export function HeapViz({ state }: { state: Record<string, unknown> }) {
  const heap = (state.heap as number[]) ?? [90, 80, 70, 60, 50]
  const highlight = (state.highlight as number[]) ?? []

  const levels: number[][] = []
  let i = 0
  let levelSize = 1
  while (i < heap.length) {
    levels.push(heap.slice(i, i + levelSize))
    i += levelSize
    levelSize *= 2
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {levels.map((level, li) => (
        <div key={li} className="flex gap-4 justify-center">
          {level.map((val, j) => {
            const idx = levels.slice(0, li).reduce((s, l) => s + l.length, 0) + j
            return (
              <motion.div
                key={idx}
                layout
                animate={{ scale: highlight.includes(idx) ? 1.15 : 1 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 ${
                  highlight.includes(idx) ? 'border-[#EC4899] bg-[#EC4899]/25' : 'border-[#7C3AED]/50 bg-[#221D30]'
                }`}
              >
                {val}
              </motion.div>
            )
          })}
        </div>
      ))}
      <p className="text-xs text-[#8B879B] font-mono">[{heap.join(', ')}]</p>
    </div>
  )
}
