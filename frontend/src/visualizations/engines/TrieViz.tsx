import { motion } from 'framer-motion'

export function TrieViz({ state }: { state: Record<string, unknown> }) {
  const words = (state.words as string[]) ?? ['cat', 'car']
  const path = (state.path as string) ?? ''
  const highlight = (state.highlight as number[]) ?? []

  const paths = new Set<string>()
  words.forEach((w) => {
    for (let i = 1; i <= w.length; i++) paths.add(w.slice(0, i))
  })

  const sorted = Array.from(paths).sort()

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2 flex-wrap justify-center max-w-md">
        {sorted.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`px-3 py-2 rounded-lg font-mono text-sm border ${
              path && p.startsWith(path) ? 'border-[#EC4899] bg-[#EC4899]/15' : highlight.includes(i) ? 'border-[#A78BFA]' : 'border-white/10 bg-[#191622]'
            }`}
          >
            {p || 'ε'}
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-[#8B879B]">Words: {words.join(', ') || '(none)'}</p>
    </div>
  )
}
