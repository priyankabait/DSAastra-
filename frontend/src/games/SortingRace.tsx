import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

function randomArray(n = 8) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 10)
}

export function SortingRace() {
  const [remaining, setRemaining] = useState<number[]>([])
  const [sorted, setSorted] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(30)
  const [running, setRunning] = useState(false)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const pick = useCallback(
    (value: number) => {
      if (!running || gameOver) return
      const min = Math.min(...remaining)
      if (value === min) {
        setSorted((s) => [...s, value])
        setRemaining((r) => {
          const idx = r.indexOf(value)
          return [...r.slice(0, idx), ...r.slice(idx + 1)]
        })
        setScore((sc) => sc + 10)
      } else {
        setScore((sc) => Math.max(0, sc - 5))
      }
    },
    [remaining, running, gameOver]
  )

  useEffect(() => {
    if (!running || gameOver) return
    const t = setInterval(() => {
      setTimeLeft((left) => {
        if (left <= 1) {
          setGameOver(true)
          setRunning(false)
          return 0
        }
        return left - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [running, gameOver])

  useEffect(() => {
    if (running && remaining.length === 0) {
      setGameOver(true)
      setRunning(false)
    }
  }, [remaining.length, running])

  const start = () => {
    setRemaining(randomArray())
    setSorted([])
    setTimeLeft(30)
    setScore(0)
    setGameOver(false)
    setRunning(true)
  }

  const maxVal = Math.max(...remaining, 1)
  const won = gameOver && remaining.length === 0 && sorted.length > 0

  return (
    <Card className="border-white/[0.08]">
      <p className="text-[#B9B5C9] text-sm mb-6">
        Click bars from smallest to largest before time runs out.
      </p>

      <div className="flex justify-between text-sm mb-4">
        <span className="text-[#8B879B]">Time: {timeLeft}s</span>
        <span className="text-[#A78BFA]">Score: {score}</span>
      </div>

      <div className="flex items-end justify-center gap-2 h-48 mb-6">
        {remaining.map((val, i) => (
          <motion.button
            key={`${val}-${i}`}
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => pick(val)}
            disabled={!running || gameOver}
            className="flex-1 max-w-12 rounded-t-lg bg-gradient-to-t from-[#6D28D9] to-[#A78BFA] hover:brightness-110 transition-all disabled:opacity-40"
            style={{ height: `${(val / maxVal) * 100}%`, minHeight: 24 }}
          />
        ))}
      </div>

      {sorted.length > 0 && (
        <p className="text-xs text-[#8B879B] mb-4">Sorted: [{sorted.join(', ')}]</p>
      )}

      <div className="flex gap-3 flex-wrap">
        {!running && !gameOver && <Button onClick={start}>Start Race</Button>}
        {gameOver && (
          <>
            {won && <span className="text-emerald-400 text-sm self-center">Complete! +75 XP</span>}
            {!won && <span className="text-[#8B879B] text-sm self-center">Time&apos;s up</span>}
            <Button variant="secondary" onClick={start}>
              Play Again
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}
