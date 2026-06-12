import { useEffect, useState } from 'react'
import { ALL_TOPIC_META } from '@/data/topicCatalog'
import { Link, useParams } from 'react-router-dom'
import Editor from '@monaco-editor/react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { CODING_GUIDE, PRACTICE_PROBLEMS, getProblem } from '@/data/practiceProblems'

export function ProblemsListPage() {
  const easyCount = PRACTICE_PROBLEMS.filter((p) => p.difficulty === 'easy').length

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-display font-semibold mb-2">Practice Problems</h1>
      <p className="text-[#B9B5C9] mb-8">
        Apply what you learned with {PRACTICE_PROBLEMS.length} curated problems ({easyCount} easy).
        Start with the coding guide below, then pick a topic.
      </p>

      <Card className="border-white/[0.08] mb-10">
        <h2 className="text-lg font-semibold text-[#A78BFA] mb-4">{CODING_GUIDE.title}</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-[#B9B5C9] mb-4">
          {CODING_GUIDE.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="text-xs font-medium text-[#8B879B] mb-2">Tips</p>
        <ul className="space-y-1">
          {CODING_GUIDE.tips.map((tip) => (
            <li key={tip} className="text-xs text-[#8B879B]">
              • {tip}
            </li>
          ))}
        </ul>
      </Card>

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
        {PRACTICE_PROBLEMS.map((p) => (
          <motion.div key={p.slug} variants={fadeUp}>
            <Link to={`/problems/${p.slug}`}>
              <Card hover className="flex items-center justify-between border-white/[0.08]">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-xs text-[#8B879B] mt-1 capitalize">{p.topic.replace(/-/g, ' ')}</p>
                </div>
                <Badge variant={p.difficulty === 'easy' ? 'success' : 'purple'}>{p.difficulty}</Badge>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export function ProblemDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const problem = slug ? getProblem(slug) : undefined
  const [code, setCode] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [showApproach, setShowApproach] = useState(false)

  useEffect(() => {
    if (problem) setCode(problem.starterCode)
  }, [problem])

  if (!problem) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center text-[#8B879B]">
        Problem not found.
        <Link to="/problems" className="block mt-4 text-[#A78BFA] hover:underline">
          Back to problems
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <Link to="/problems" className="text-sm text-[#8B879B] hover:text-[#B9B5C9] mb-6 inline-block">
        ← All problems
      </Link>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-2xl font-display font-semibold">{problem.title}</h1>
              <Badge variant={problem.difficulty === 'easy' ? 'success' : 'purple'}>{problem.difficulty}</Badge>
              <Link
                to={`/learn/${ALL_TOPIC_META.find((t) => t.slug === problem.topic)?.module_slug ?? 'data-structures'}/${problem.topic}`}
              >
                <Badge variant="purple">Review topic</Badge>
              </Link>
            </div>
            <p className="text-[#B9B5C9] text-sm leading-relaxed">{problem.statement}</p>
          </div>

          <Card className="border-white/[0.08]">
            <h3 className="text-sm font-semibold text-[#A78BFA] mb-2">Examples</h3>
            {problem.examples.map((ex, i) => (
              <pre key={i} className="text-xs text-[#B9B5C9] font-mono whitespace-pre-wrap mb-2">
                {ex}
              </pre>
            ))}
          </Card>

          <Card className="border-white/[0.08]">
            <h3 className="text-sm font-semibold text-[#A78BFA] mb-2">Constraints</h3>
            <ul className="text-xs text-[#8B879B] space-y-1">
              {problem.constraints.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </Card>

          <div className="flex gap-2 flex-wrap">
            <Button variant="secondary" size="sm" onClick={() => setShowHint(!showHint)}>
              {showHint ? 'Hide hint' : 'Show hint'}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowApproach(!showApproach)}>
              {showApproach ? 'Hide approach' : 'Show approach'}
            </Button>
          </div>
          {showHint && <p className="text-sm text-[#B9B5C9]">{problem.hint}</p>}
          {showApproach && <p className="text-sm text-[#8B879B]">{problem.approach}</p>}
        </div>

        <Card className="border-white/[0.08] p-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 flex justify-between items-center">
            <span className="text-sm text-[#8B879B]">Python</span>
            <Button size="sm">Run</Button>
          </div>
          <Editor
            height="400px"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(v) => setCode(v ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 16 },
              scrollBeyondLastLine: false,
            }}
          />
        </Card>
      </div>
    </div>
  )
}
