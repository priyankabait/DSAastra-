import { motion } from 'framer-motion'

const POS: Record<number, { x: number; y: number }> = {
  0: { x: 50, y: 10 },
  1: { x: 20, y: 55 },
  2: { x: 80, y: 55 },
  3: { x: 10, y: 90 },
  4: { x: 90, y: 90 },
}

export function GraphViz({ state }: { state: Record<string, unknown> }) {
  const nodes = (state.nodes as string[]) ?? ['A', 'B', 'C', 'D', 'E']
  const edges = (state.edges as [number, number, number?][]) ?? []
  const visited = (state.visited as number[]) ?? []
  const highlight = (state.highlight as number[]) ?? []
  const dist = state.dist as Record<number, number> | undefined
  const current = state.current as number | undefined

  const active = new Set([...visited, ...highlight, ...(current !== undefined ? [current] : [])])

  return (
    <div className="relative w-full max-w-lg h-64 mx-auto">
      <svg className="absolute inset-0 w-full h-full">
        {edges.map(([a, b], i) => {
          const pa = POS[a] ?? { x: 50, y: 50 }
          const pb = POS[b] ?? { x: 50, y: 50 }
          const w = edges[i][2]
          return (
            <motion.line
              key={i}
              x1={`${pa.x}%`}
              y1={`${pa.y}%`}
              x2={`${pb.x}%`}
              y2={`${pb.y}%`}
              stroke={active.has(a) && active.has(b) ? '#EC4899' : '#7C3AED55'}
              strokeWidth={w !== undefined ? 3 : 2}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />
          )
        })}
      </svg>
      {nodes.map((label, i) => {
        const p = POS[i] ?? { x: 50, y: 50 }
        return (
          <motion.div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            animate={{ scale: active.has(i) ? 1.15 : 1 }}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                current === i ? 'border-[#EC4899] bg-[#EC4899]/30' : active.has(i) ? 'border-[#A78BFA] bg-[#7C3AED]/40' : 'border-[#5F5B6E] bg-[#221D30]'
              }`}
            >
              {label}
            </div>
            {dist && dist[i] !== undefined && dist[i] < 900 && (
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-[#8B879B]">
                d={dist[i]}
              </span>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
