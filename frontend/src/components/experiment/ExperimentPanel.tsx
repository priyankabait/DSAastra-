import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

interface Props {
  initialState: Record<string, unknown>
  allowedOperations: string[]
  onComplete?: () => void
}

export function ExperimentPanel({ initialState, allowedOperations, onComplete }: Props) {
  const [array, setArray] = useState<number[]>((initialState.array as number[]) ?? [10, 25, 8, 42])
  const [input, setInput] = useState('')
  const [ops, setOps] = useState(0)

  const add = () => {
    const val = parseInt(input, 10)
    if (!isNaN(val)) {
      setArray([...array, val])
      setOps((o) => o + 1)
      setInput('')
    }
  }

  const remove = (i: number) => {
    setArray(array.filter((_, idx) => idx !== i))
    setOps((o) => o + 1)
  }

  return (
    <div className="max-w-3xl">
      <p className="text-[#B9B5C9] mb-6">
        Manipulate the structure yourself. Operations: {allowedOperations.join(', ')}
      </p>

      <div className="flex gap-2 mb-6 flex-wrap">
        {allowedOperations.includes('insert') && (
          <>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Value"
              className="bg-[#13111A] border border-white/10 rounded-xl px-4 py-2 text-sm w-24"
            />
            <Button size="sm" onClick={add}>Add Element</Button>
          </>
        )}
        <Button variant="secondary" size="sm" onClick={() => { setArray((initialState.array as number[]) ?? []); setOps(0) }}>
          Reset
        </Button>
      </div>

      <div className="flex gap-3 flex-wrap mb-8">
        {array.map((val, i) => (
          <motion.div
            key={`${i}-${val}`}
            layout
            className="relative group w-16 h-16 rounded-xl bg-[#221D30] border border-[#7C3AED]/30 flex items-center justify-center font-bold"
          >
            {val}
            {allowedOperations.includes('delete') && (
              <button
                onClick={() => remove(i)}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-500 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            )}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-xs text-[#8B879B]">Operations</p>
          <p className="text-2xl font-bold text-[#A78BFA]">{ops}</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-xs text-[#8B879B]">Time</p>
          <p className="text-2xl font-bold text-[#EC4899]">O(n)</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-xs text-[#8B879B]">Space</p>
          <p className="text-2xl font-bold text-[#C084FC]">O(n)</p>
        </div>
      </div>

      {onComplete && (
        <Button onClick={onComplete}>Complete Experiment ✓</Button>
      )}
    </div>
  )
}
