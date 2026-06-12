import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const ROUNDS = [
  { expr: '({[]})', valid: true },
  { expr: '((())', valid: false },
  { expr: '[{()}]', valid: true },
  { expr: '([)]', valid: false },
  { expr: '{[()]}', valid: true },
]

function isValidBrackets(s: string) {
  const stack: string[] = []
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  for (const c of s) {
    if ('({['.includes(c)) stack.push(c)
    else if (')]}'.includes(c)) {
      if (stack.pop() !== pairs[c]) return false
    }
  }
  return stack.length === 0
}

export function StackChallenge() {
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const current = ROUNDS[round]

  const answer = (valid: boolean) => {
    if (done || !current) return
    const correct = valid === current.valid
    setFeedback(correct ? 'Correct — stack balanced!' : 'Not quite — trace push/pop on paper.')
    if (correct) setScore((s) => s + 20)

    setTimeout(() => {
      setFeedback(null)
      if (round + 1 >= ROUNDS.length) {
        setDone(true)
      } else {
        setRound((r) => r + 1)
      }
    }, 1200)
  }

  const reset = () => {
    setRound(0)
    setScore(0)
    setFeedback(null)
    setDone(false)
  }

  if (!current && done) {
    return (
      <Card className="text-center border-white/[0.08]">
        <p className="text-2xl font-semibold text-[#F8F7FF] mb-2">Challenge complete</p>
        <p className="text-[#A78BFA] mb-6">Score: {score} / {ROUNDS.length * 20}</p>
        <Button onClick={reset}>Play again</Button>
      </Card>
    )
  }

  return (
    <Card className="border-white/[0.08]">
      <p className="text-[#B9B5C9] text-sm mb-6">
        Is this bracket expression valid? Use stack logic: push openers, pop on closers.
      </p>
      <p className="text-xs text-[#8B879B] mb-2">
        Round {round + 1} of {ROUNDS.length}
      </p>

      <motion.div
        key={round}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-mono text-center py-10 rounded-xl bg-[#13111A] border border-white/10 mb-6 tracking-widest"
      >
        {current?.expr}
      </motion.div>

      <AnimatePresence>
        {feedback && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`text-center text-sm mb-4 ${feedback.startsWith('Correct') ? 'text-emerald-400' : 'text-rose-300'}`}
          >
            {feedback}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex gap-3 justify-center">
        <Button onClick={() => answer(true)} disabled={!!feedback}>
          Valid
        </Button>
        <Button variant="secondary" onClick={() => answer(false)} disabled={!!feedback}>
          Invalid
        </Button>
      </div>
      <p className="text-xs text-[#5F5B6E] text-center mt-4">
        Hint: {current && (isValidBrackets(current.expr) ? 'Stack ends empty' : 'Mismatch or leftover openers')}
      </p>
    </Card>
  )
}
