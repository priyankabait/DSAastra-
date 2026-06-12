import { motion } from 'framer-motion'

export function HashTableViz({ state }: { state: Record<string, unknown> }) {
  const buckets = (state.buckets as number[][]) ?? [[], [], [42], [], []]
  const highlight = (state.highlight as number[]) ?? []
  const key = state.key as number | undefined

  return (
    <div className="w-full max-w-md mx-auto">
      {key !== undefined && (
        <p className="text-center text-sm text-[#B9B5C9] mb-4">
          Key <span className="text-[#EC4899] font-bold">{key}</span>
          {state.hash !== undefined && (
            <span> → bucket {String(state.hash)}</span>
          )}
        </p>
      )}
      <div className="space-y-2">
        {buckets.map((bucket, i) => (
          <motion.div
            key={i}
            layout
            className={`flex items-center gap-2 p-2 rounded-lg border ${
              highlight.includes(i) ? 'border-[#EC4899] bg-[#EC4899]/10' : 'border-white/10 bg-[#191622]'
            }`}
          >
            <span className="text-xs text-[#5F5B6E] w-6">{i}</span>
            <div className="flex gap-2 flex-wrap">
              {bucket.length === 0 ? (
                <span className="text-[#5F5B6E] text-xs">empty</span>
              ) : (
                bucket.map((v, j) => (
                  <motion.span
                    key={j}
                    layout
                    className="px-3 py-1 rounded-md bg-[#7C3AED]/30 text-[#F8F7FF] font-mono text-sm"
                  >
                    {v}
                  </motion.span>
                ))
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
