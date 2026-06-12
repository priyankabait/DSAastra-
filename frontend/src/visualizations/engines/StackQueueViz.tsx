import { motion } from 'framer-motion'

export function StackQueueViz({ state }: { state: Record<string, unknown> }) {
  const isQueue = state.mode === 'queue'
  const stack = (state.stack as number[]) ?? []
  const queue = (state.queue as number[]) ?? []
  const items = isQueue ? queue : stack
  const highlight = (state.highlight as number[]) ?? []

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs uppercase tracking-widest text-[#A78BFA]">{isQueue ? 'Queue (FIFO)' : 'Stack (LIFO)'}</p>
      <div className={`flex ${isQueue ? 'flex-row' : 'flex-col-reverse'} items-center gap-2 min-h-[200px]`}>
        {items.length === 0 ? (
          <span className="text-[#5F5B6E] text-sm">Empty</span>
        ) : (
          items.map((val, i) => (
            <motion.div
              key={`${i}-${val}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: highlight.includes(i) ? 1.1 : 1 }}
              className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold border-2 ${
                highlight.includes(i) ? 'border-[#EC4899] bg-[#EC4899]/20' : 'border-[#7C3AED]/40 bg-[#221D30]'
              }`}
            >
              {val}
            </motion.div>
          ))
        )}
      </div>
      {isQueue && (
        <div className="flex gap-8 text-xs text-[#8B879B]">
          <span>front →</span>
          <span>← rear</span>
        </div>
      )}
      {!isQueue && items.length > 0 && <span className="text-xs text-[#8B879B]">↑ top</span>}
    </div>
  )
}
