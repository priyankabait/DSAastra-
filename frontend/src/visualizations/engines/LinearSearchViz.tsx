import { motion } from 'framer-motion'

export function LinearSearchViz({ state }: { state: Record<string, unknown> }) {
  const array = (state.array as number[]) ?? [4, 2, 7, 1, 9]
  const target = state.target as number | undefined
  const current = state.current as number | undefined
  const highlight = (state.highlight as number[]) ?? []
  const found = state.found as boolean | undefined

  return (
    <div className="w-full">
      {target !== undefined && (
        <p className="text-center mb-4 text-[#B9B5C9]">
          Target: <span className="text-[#EC4899] font-bold">{target}</span>
          {found && <span className="ml-2 text-emerald-400">Found</span>}
        </p>
      )}
      <div className="flex justify-center gap-3 flex-wrap">
        {array.map((val, i) => {
          const active = current === i || highlight.includes(i)
          return (
            <motion.div
              key={i}
              layout
              animate={{ scale: active ? 1.12 : 1 }}
              className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center font-bold border-2 ${
                found && active ? 'border-emerald-400 bg-emerald-500/20' : active ? 'border-[#EC4899] bg-[#EC4899]/20' : 'border-[#7C3AED]/30 bg-[#221D30]'
              }`}
            >
              {val}
              <span className="text-[10px] text-[#5F5B6E] mt-1">{i}</span>
            </motion.div>
          )
        })}
      </div>
      {current !== undefined && !found && (
        <p className="text-center text-xs text-[#8B879B] mt-4">Checking index {current}...</p>
      )}
    </div>
  )
}
