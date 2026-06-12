import { motion } from 'framer-motion'

export function DPTableViz({ state }: { state: Record<string, unknown> }) {
  const table = state.table as number[][] | undefined
  const flat = state.table as number[] | undefined
  const highlight = state.highlight as number[] | undefined
  const n = state.n as number | undefined

  if (Array.isArray(table) && Array.isArray(table[0])) {
    return (
      <div className="overflow-auto max-w-full">
        <table className="border-collapse text-sm font-mono mx-auto">
          <tbody>
            {table.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <motion.td
                    key={j}
                    layout
                    animate={{ scale: highlight && i === highlight[0] && j === highlight[1] ? 1.1 : 1 }}
                    className={`border border-white/10 px-3 py-2 text-center ${
                      highlight && i === highlight[0] && j === highlight[1] ? 'bg-[#EC4899]/30 text-white' : 'bg-[#191622] text-[#B9B5C9]'
                    }`}
                  >
                    {cell}
                  </motion.td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const arr = flat ?? (n !== undefined ? fibRow(n) : [0, 1, 1, 2, 3, 5])
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      {arr.map((v, i) => (
        <motion.div
          key={i}
          layout
          className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold border-2 ${
            highlight?.includes(i) ? 'border-[#EC4899] bg-[#EC4899]/20' : 'border-[#7C3AED]/30 bg-[#221D30]'
          }`}
        >
          {v}
        </motion.div>
      ))}
    </div>
  )
}

function fibRow(n: number) {
  const t = [0, 1]
  for (let i = 2; i <= n; i++) t.push(t[i - 1] + t[i - 2])
  return t
}
