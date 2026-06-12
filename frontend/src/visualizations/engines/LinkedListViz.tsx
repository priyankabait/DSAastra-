import { motion } from 'framer-motion'

export function LinkedListViz({ state }: { state: Record<string, unknown> }) {
  const nodes = (state.nodes as number[]) ?? [10, 20, 30]
  const highlight = (state.highlight as number[]) ?? []
  const head = state.head as number | undefined

  return (
    <div className="flex items-center gap-2 flex-wrap justify-center">
      {nodes.map((val, i) => (
        <div key={i} className="flex items-center">
          <motion.div
            layout
            animate={{ scale: highlight.includes(i) ? 1.08 : 1 }}
            className={`px-4 py-3 rounded-xl border-2 min-w-[56px] text-center font-bold ${
              highlight.includes(i) ? 'border-[#EC4899] bg-[#EC4899]/15' : 'border-[#7C3AED]/40 bg-[#221D30]'
            }`}
          >
            {val}
            {head === i && <div className="text-[10px] text-[#A78BFA] mt-1">HEAD</div>}
          </motion.div>
          {i < nodes.length - 1 && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[#A78BFA] mx-1 text-xl"
            >
              →
            </motion.span>
          )}
        </div>
      ))}
      {state.action === 'insert' && (
        <span className="text-[#EC4899] text-sm ml-2">+ new node</span>
      )}
    </div>
  )
}
