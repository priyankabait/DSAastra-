import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/components/auth/AuthProvider'
import { AppLayout } from '@/components/layout/AppLayout'
import { HomePage } from '@/pages/HomePage'
import { LearnPage } from '@/pages/LearnPage'
import { ModulePage } from '@/pages/ModulePage'
import { TopicPage } from '@/pages/TopicPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { GalaxyPage } from '@/pages/GalaxyPage'
import { GamesPage, GameDetailPage } from '@/pages/GamesPage'
import { ChallengesPage, LeaderboardPage } from '@/pages/ChallengesPage'
import { LoginPage, RegisterPage } from '@/pages/auth/AuthPages'
import { ProblemsListPage, ProblemDetailPage } from '@/pages/ProblemsPage'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="learn" element={<LearnPage />} />
            <Route path="learn/:moduleSlug" element={<ModulePage />} />
            <Route path="learn/:moduleSlug/:topicSlug" element={<TopicPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="galaxy" element={<GalaxyPage />} />
            <Route path="games" element={<GamesPage />} />
            <Route path="games/:slug" element={<GameDetailPage />} />
            <Route path="problems" element={<ProblemsListPage />} />
            <Route path="problems/:slug" element={<ProblemDetailPage />} />
            <Route path="challenges" element={<ChallengesPage />} />
            <Route path="leaderboard" element={<LeaderboardPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
          </Route>
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}
