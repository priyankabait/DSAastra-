import { motion } from 'framer-motion'

export function UnionFindViz({ state }: { state: Record<string, unknown> }) {
  const parent = (state.parent as number[]) ?? [0, 1, 2, 3, 4]
  const highlight = (state.highlight as number[]) ?? []
  const n = parent.length

  const root = (x: number): number => {
    while (parent[x] !== x) x = parent[x]
    return x
  }

  const groups = new Map<number, number[]>()
  for (let i = 0; i < n; i++) {
    const r = root(i)
    if (!groups.has(r)) groups.set(r, [])
    groups.get(r)!.push(i)
  }

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {Array.from(groups.entries()).map(([r, members]) => (
        <motion.div
          key={r}
          layout
          className={`p-4 rounded-xl border ${
            members.some((m) => highlight.includes(m)) ? 'border-[#EC4899] bg-[#EC4899]/10' : 'border-white/10 bg-[#191622]'
          }`}
        >
          <p className="text-xs text-[#8B879B] mb-2">Set root {r}</p>
          <div className="flex gap-2">
            {members.map((m) => (
              <span
                key={m}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${
                  highlight.includes(m) ? 'bg-[#7C3AED] text-white' : 'bg-[#221D30] text-[#B9B5C9]'
                }`}
              >
                {m}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
