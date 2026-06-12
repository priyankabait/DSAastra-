import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { api } from '@/lib/api'
import { getQuizSession } from '@/data/quiz/quizBank'

interface Question {
  id: string
  type: string
  question: string
  options?: string[] | null
  correct_answer: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

interface Props {
  topicSlug: string
  questions?: Question[]
  onComplete?: (accuracy: number) => void
}

export function QuizEngine({ topicSlug, questions, onComplete }: Props) {
  const sessionQuestions = useMemo(
    () => questions ?? getQuizSession(topicSlug),
    [questions, topicSlug]
  )

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const qs = sessionQuestions
  const q = qs[current]

  const submit = async () => {
    if (!selected || !q) return
    const correct = selected === q.correct_answer
    const nextScore = correct ? score + 1 : score
    const nextAnswers = { ...answers, [q.id]: selected }
    setAnswers(nextAnswers)
    if (correct) setScore(nextScore)

    if (current + 1 >= qs.length) {
      const accuracy = (nextScore / qs.length) * 100
      setFinished(true)
      try {
        const res = await api<{ xp_earned: number; accuracy: number }>(`/quiz/${topicSlug}/submit`, {
          method: 'POST',
          body: JSON.stringify({
            difficulty: 'mixed',
            answers: qs.map((qq) => ({
              question_id: qq.id,
              answer: nextAnswers[qq.id] ?? '',
            })),
            time_seconds: 120,
          }),
        })
        setXpEarned(res.xp_earned)
        onComplete?.(res.accuracy)
      } catch {
        setXpEarned(Math.round(accuracy / 10) * 15)
        onComplete?.(accuracy)
      }
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
    }
  }

  if (finished) {
    const accuracy = Math.round((score / qs.length) * 100)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center max-w-md mx-auto">
        <h3 className="text-2xl font-bold text-gradient mb-4">Quiz Complete!</h3>
        <p className="text-sm text-[#8B879B] mb-6">
          You answered {qs.length} questions (5 easy + 5 moderate).
        </p>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass rounded-xl p-4">
            <p className="text-xs text-[#8B879B]">Accuracy</p>
            <p className="text-3xl font-bold text-[#A78BFA]">{accuracy}%</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-xs text-[#8B879B]">XP Earned</p>
            <p className="text-3xl font-bold text-[#EC4899]">+{xpEarned || score * 15}</p>
          </div>
        </div>
        <Badge variant="success">Topic Mastery Updated</Badge>
      </motion.div>
    )
  }

  if (!q) return <p className="text-[#8B879B]">No quiz questions available.</p>

  const diffLabel = q.difficulty ?? (current < 5 ? 'easy' : 'medium')

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#8B879B]">
          Question {current + 1} of {qs.length}
        </p>
        <Badge variant={diffLabel === 'easy' ? 'success' : 'purple'}>{diffLabel}</Badge>
      </div>

      <h3 className="text-xl font-semibold mb-6">{q.question}</h3>

      <div className="space-y-3 mb-8">
        {q.options?.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${
              selected === opt
                ? 'border-[#7C3AED] bg-[#7C3AED]/20 text-[#F8F7FF]'
                : 'border-white/10 bg-[#191622] text-[#B9B5C9] hover:border-[#7C3AED]/30'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <Button onClick={submit} disabled={!selected}>
        {current + 1 >= qs.length ? 'Finish Quiz' : 'Submit Answer'}
      </Button>
    </div>
  )
}
