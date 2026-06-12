import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function ChallengesPage() {
  const { data: challenges } = useQuery({
    queryKey: ['challenges'],
    queryFn: () => api<{ id: string; type: string; title: string; xp_multiplier: number }[]>('/challenges'),
    retry: false,
  })

  const list = challenges ?? [
    { id: 'daily-1', type: 'daily', title: 'Daily Challenge: Two Sum Variant', xp_multiplier: 1.5 },
    { id: 'weekly-1', type: 'weekly', title: 'Weekly: Graph Traversal Sprint', xp_multiplier: 2.0 },
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2">Challenges</h1>
      <p className="text-[#B9B5C9] mb-10">Daily, weekly, and timed competitive programming challenges.</p>

      <div className="space-y-4 mb-12">
        {list.map((c) => (
          <Card key={c.id} hover className="flex items-center justify-between">
            <div>
              <Badge variant="purple" className="mb-2 capitalize">{c.type}</Badge>
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-xs text-[#A78BFA] mt-1">{c.xp_multiplier}x XP multiplier</p>
            </div>
            <Button size="sm">Start</Button>
          </Card>
        ))}
      </div>

      <Link to="/leaderboard" className="text-[#A78BFA] hover:underline text-sm">View Leaderboard →</Link>
    </div>
  )
}

export function LeaderboardPage() {
  const { data } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => api<{ entries: { rank: number; username: string; score: number; level: number }[] }>('/challenges/leaderboard'),
    retry: false,
  })

  const entries = data?.entries ?? [
    { rank: 1, username: 'algo_wizard', score: 9850, level: 42 },
    { rank: 2, username: 'tree_master', score: 8720, level: 38 },
    { rank: 3, username: 'array_hero', score: 7650, level: 35 },
  ]

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Leaderboard</h1>
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[#8B879B] border-b border-white/10">
              <th className="text-left py-3">Rank</th>
              <th className="text-left py-3">User</th>
              <th className="text-right py-3">Score</th>
              <th className="text-right py-3">Level</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.rank} className="border-b border-white/5">
                <td className="py-3">
                  <span className={e.rank <= 3 ? 'text-[#A78BFA] font-semibold' : ''}>{e.rank}</span>
                </td>
                <td className="py-3 text-[#F8F7FF]">{e.username}</td>
                <td className="py-3 text-right text-[#A78BFA]">{e.score.toLocaleString()}</td>
                <td className="py-3 text-right text-[#8B879B]">{e.level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
