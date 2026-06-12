import { motion } from 'framer-motion'

export function StringViz({ state }: { state: Record<string, unknown> }) {
  const chars = (state.chars as string[]) ?? (state.array as string[]) ?? ['D', 'S', 'A']
  const highlight = (state.highlight as number[]) ?? []
  const left = state.pointers && typeof state.pointers === 'object' ? (state.pointers as { left?: number }).left : undefined
  const right = state.pointers && typeof state.pointers === 'object' ? (state.pointers as { right?: number }).right : undefined
  const window = state.window as number[] | undefined

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2 flex-wrap justify-center">
        {chars.map((c, i) => (
          <motion.div
            key={i}
            layout
            animate={{ scale: highlight.includes(i) ? 1.12 : 1, y: highlight.includes(i) ? -4 : 0 }}
            className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg border-2 ${
              highlight.includes(i) ? 'border-[#EC4899] bg-[#EC4899]/20' : 'border-[#7C3AED]/30 bg-[#221D30]'
            }`}
          >
            {c}
          </motion.div>
        ))}
      </div>
      {(left !== undefined || right !== undefined) && (
        <p className="text-xs text-[#A78BFA]">Pointers: L={left} R={right}</p>
      )}
      {window && <p className="text-xs text-[#8B879B]">Window [{window[0]}..{window[1]}]</p>}
    </div>
  )
}
