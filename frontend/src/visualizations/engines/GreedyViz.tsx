import { motion } from 'framer-motion'

export function GreedyViz({ state }: { state: Record<string, unknown> }) {
  const intervals = (state.intervals as [number, number][]) ?? [[1, 3], [2, 5], [4, 6]]
  const selected = (state.selected as number[]) ?? []
  const freq = state.freq as Record<string, number> | undefined
  const codes = state.codes as Record<string, string> | undefined

  if (freq) {
    return (
      <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto">
        {Object.entries(freq).map(([ch, f]) => (
          <div key={ch} className="flex justify-between px-3 py-2 rounded-lg bg-[#191622] border border-white/10">
            <span className="font-bold text-[#A78BFA]">{ch}</span>
            <span className="text-[#B9B5C9]">{f}</span>
          </div>
        ))}
        {codes && (
          <p className="col-span-2 text-xs text-[#8B879B] mt-2 text-center">
            Sample code: f → {codes.f ?? '0'}
          </p>
        )}
      </div>
    )
  }

  const maxEnd = Math.max(...intervals.map(([, e]) => e), 1)

  return (
    <div className="w-full max-w-lg mx-auto space-y-3">
      {intervals.map(([s, e], i) => (
        <div key={i} className="relative h-8 bg-[#13111A] rounded">
          <motion.div
            layout
            className={`absolute top-1 bottom-1 rounded ${
              selected.includes(i) ? 'bg-[#7C3AED]' : 'bg-[#5F5B6E]/50'
            }`}
            style={{ left: `${(s / maxEnd) * 100}%`, width: `${((e - s) / maxEnd) * 100}%` }}
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#8B879B]">
            [{s},{e}]
          </span>
        </div>
      ))}
    </div>
  )
}
