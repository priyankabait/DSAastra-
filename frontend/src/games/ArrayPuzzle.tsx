import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const TARGET = [1, 2, 3, 4, 5]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function ArrayPuzzle() {
  const [array, setArray] = useState(() => shuffle(TARGET))
  const [moves, setMoves] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [won, setWon] = useState(false)

  const trySwap = useCallback(
    (i: number, j: number) => {
      if (won || i === j) return
      setArray((prev) => {
        const next = [...prev]
        ;[next[i], next[j]] = [next[j], next[i]]
        if (next.every((v, idx) => v === TARGET[idx])) setWon(true)
        return next
      })
      setMoves((m) => m + 1)
      setSelected(null)
    },
    [won]
  )

  const onCellClick = (index: number) => {
    if (won) return
    if (selected === null) {
      setSelected(index)
      return
    }
    trySwap(selected, index)
  }

  const reset = () => {
    setArray(shuffle(TARGET))
    setMoves(0)
    setSelected(null)
    setWon(false)
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/[0.08]">
        <p className="text-[#B9B5C9] text-sm mb-6">
          Click two cells to swap. Sort into ascending order: [1, 2, 3, 4, 5].
        </p>

        <div className="flex gap-2 justify-center flex-wrap mb-6">
          {array.map((val, i) => (
            <motion.button
              key={i}
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onCellClick(i)}
              className={`w-14 h-14 rounded-xl font-mono text-lg font-semibold border transition-colors ${
                selected === i
                  ? 'ring-2 ring-[#EC4899] border-[#EC4899]/50'
                  : val === TARGET[i]
                    ? 'bg-[#7C3AED]/20 border-[#7C3AED]/40 text-[#F8F7FF]'
                    : 'glass border-white/10 text-[#B9B5C9] hover:border-[#7C3AED]/30'
              }`}
            >
              {val}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8B879B]">Moves: {moves}</span>
          {won && <span className="text-emerald-400 font-medium">Puzzle solved! +50 XP</span>}
          <Button variant="secondary" size="sm" onClick={reset}>
            Reset
          </Button>
        </div>
      </Card>
    </div>
  )
}
