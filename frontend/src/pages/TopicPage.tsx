import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { api } from '@/lib/api'
import type { TopicDetail } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { ExplanationPanel } from '@/components/topic/ExplanationPanel'
import { VisualizationLayout } from '@/components/visualization/VisualizationLayout'
import { ExperimentPanel } from '@/components/experiment/ExperimentPanel'
import { QuizEngine } from '@/components/quiz/QuizEngine'
import { getCatalogTopic } from '@/data/fallbackTopics'
import { enrichExplanation } from '@/data/richExplanations'
import { TopicProgressTracker } from '@/components/topic/TopicProgressTracker'
import { Button } from '@/components/ui/Button'

const TABS = ['Explanation', 'Visuals', 'Experiment', 'Quizzy'] as const

export function TopicPage() {
  const { moduleSlug, topicSlug } = useParams<{ moduleSlug: string; topicSlug: string }>()
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Explanation')
  const [completion, setCompletion] = useState({
    explanation: false,
    visuals: false,
    experiment: false,
    quizzy: false,
  })

  const { data: topic, isLoading } = useQuery({
    queryKey: ['topic', topicSlug],
    queryFn: () => api<TopicDetail>(`/topics/${topicSlug}`),
    enabled: !!topicSlug,
    retry: false,
  })

  const catalog = topicSlug ? getCatalogTopic(topicSlug) : undefined
  const base = topic ?? catalog
  const t = base
    ? {
        ...base,
        ...(catalog
          ? {
              visualization: catalog.visualization,
              experiment: catalog.experiment,
              explanation: enrichExplanation(base.slug, catalog.explanation ?? base.explanation),
            }
          : {
              explanation: enrichExplanation(base.slug, base.explanation),
            }),
      }
    : undefined

  if (isLoading && !catalog) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-[#8B879B]">Loading topic...</div>
  }

  if (!t) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-[#8B879B]">Topic not found.</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <nav className="text-sm text-[#8B879B] mb-2">
          <Link to="/learn" className="hover:text-[#B9B5C9]">Learn</Link>
          {' / '}
          <Link to={`/learn/${moduleSlug}`} className="hover:text-[#B9B5C9] capitalize">{moduleSlug?.replace('-', ' ')}</Link>
          {' / '}
          <span className="text-[#B9B5C9]">{t.title}</span>
        </nav>
        <div className="flex flex-wrap items-center gap-4 justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t.title}</h1>
            <p className="text-[#8B879B] mt-1">{t.description}</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="purple">{t.difficulty}</Badge>
            <div className="w-32">
              <MasteryBar value={42} />
            </div>
            <Link to="/problems">
              <Button variant="secondary" size="sm">
                Practice problems
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <TopicProgressTracker completion={completion} className="mb-6" />

      {/* Tabs */}
      <div className="flex gap-1 mb-8 border-b border-white/10">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === tab
                ? 'border-[#7C3AED] text-[#F8F7FF]'
                : 'border-transparent text-[#8B879B] hover:text-[#B9B5C9]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Explanation' && (
        <ExplanationPanel
          content={t.explanation}
          topicTitle={t.title}
          onComplete={() => setCompletion((c) => ({ ...c, explanation: true }))}
        />
      )}
      {activeTab === 'Visuals' && (
        <VisualizationLayout
          steps={t.visualization.steps}
          vizType={t.visualization.type}
          topicSlug={t.slug}
          onStepComplete={(step) => {
            if (step >= (t.visualization.steps.length ?? 10)) {
              setCompletion((c) => ({ ...c, visuals: true }))
            }
          }}
        />
      )}
      {activeTab === 'Experiment' && (
        <ExperimentPanel
          initialState={t.experiment.initial_state}
          allowedOperations={t.experiment.allowed_operations}
          onComplete={() => setCompletion((c) => ({ ...c, experiment: true }))}
        />
      )}
      {activeTab === 'Quizzy' && (
        <QuizEngine
          topicSlug={t.slug}
          onComplete={() => setCompletion((c) => ({ ...c, quizzy: true }))}
        />
      )}
    </div>
  )
}
