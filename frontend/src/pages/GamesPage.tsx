import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { GAME_ICONS } from '@/components/icons/DsastraIcons'
import { ArrayPuzzle } from '@/games/ArrayPuzzle'
import { SortingRace } from '@/games/SortingRace'
import { StackChallenge } from '@/games/StackChallenge'

const DEMO_GAMES = [
  { slug: 'array-puzzle', title: 'Array Puzzle', description: 'Rearrange elements to solve challenges', icon: 'array-puzzle', xp_reward: 50 },
  { slug: 'sorting-race', title: 'Sorting Race', description: 'Race to sort arrays efficiently', icon: 'sorting-race', xp_reward: 75 },
  { slug: 'tree-builder', title: 'Binary Tree Builder', description: 'Construct trees from traversals', icon: 'tree-builder', xp_reward: 100 },
  { slug: 'graph-explorer', title: 'Graph Explorer', description: 'Navigate and find shortest paths', icon: 'graph-explorer', xp_reward: 100 },
  { slug: 'stack-challenge', title: 'Stack Challenge', description: 'Master LIFO under pressure', icon: 'stack-challenge', xp_reward: 60 },
]

export function GamesPage() {
  const { data } = useQuery({
    queryKey: ['games'],
    queryFn: () => api<typeof DEMO_GAMES>('/games'),
    retry: false,
  })

  const games = (data ?? DEMO_GAMES).map((g) => ({
    ...g,
    icon: typeof g.icon === 'string' && g.icon.length < 4 ? g.icon : (g.slug as string),
  }))

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-display font-semibold mb-2">DSA Games</h1>
      <p className="text-[#B9B5C9] mb-12">Learn concepts through interactive, premium game experiences.</p>

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => {
          const Icon = GAME_ICONS[game.slug] ?? GAME_ICONS['array-puzzle']
          return (
            <motion.div key={game.slug} variants={fadeUp}>
              <Link to={`/games/${game.slug}`}>
                <Card hover className="h-full border-white/[0.08] block">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center mb-4">
                    <Icon size={28} />
                  </div>
                  <h2 className="text-xl font-display font-semibold">{game.title}</h2>
                  <p className="text-sm text-[#8B879B] mt-2 mb-4">{game.description}</p>
                  <p className="text-xs text-[#A78BFA]">+{game.xp_reward} XP</p>
                  <span className="inline-block mt-4 text-sm text-[#EC4899] group-hover:underline">Play →</span>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

const PLAYABLE: Record<string, React.ComponentType> = {
  'array-puzzle': ArrayPuzzle,
  'sorting-race': SortingRace,
  'stack-challenge': StackChallenge,
}

export function GameDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const game = DEMO_GAMES.find((g) => g.slug === slug)
  const Playable = slug ? PLAYABLE[slug] : null
  const Icon = slug ? (GAME_ICONS[slug] ?? GAME_ICONS['array-puzzle']) : null

  if (!game) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-[#8B879B]">Game not found.</p>
        <Link to="/games" className="text-[#A78BFA] mt-4 inline-block hover:underline">
          Back to Games
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/games" className="text-sm text-[#8B879B] hover:text-[#B9B5C9] mb-6 inline-block">
        ← Back to Games
      </Link>
      <div className="flex items-center gap-4 mb-8">
        {Icon && (
          <div className="w-14 h-14 rounded-xl glass flex items-center justify-center">
            <Icon size={32} />
          </div>
        )}
        <div>
          <h1 className="text-3xl font-display font-semibold">{game.title}</h1>
          <p className="text-[#8B879B] text-sm mt-1">+{game.xp_reward} XP on completion</p>
        </div>
      </div>

      {Playable ? (
        <Playable />
      ) : (
        <Card className="text-center py-12 border-white/[0.08]">
          <p className="text-[#B9B5C9]">This game module ships in the next release.</p>
        </Card>
      )}
    </div>
  )
}
