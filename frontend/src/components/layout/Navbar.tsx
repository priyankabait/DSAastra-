import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { signOut } from '@/lib/firebaseAuth'
import { formatXP } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { IconStreak, IconXP } from '@/components/icons/DsastraIcons'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/learn', label: 'Learn' },
  { to: '/galaxy', label: 'Galaxy' },
  { to: '/games', label: 'Games' },
  { to: '/problems', label: 'Practice' },
  { to: '/challenges', label: 'Challenges' },
]

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = async () => {
    await signOut()
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-[#050507]/85">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-xl font-display font-semibold text-gradient tracking-tight">DSASTRA</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
                  ? 'text-[#F8F7FF] bg-white/5'
                  : 'text-[#8B879B] hover:text-[#B9B5C9]'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:flex items-center gap-1.5 text-sm text-[#B9B5C9]">
                <IconStreak size={16} />
                {user.gamification.current_streak}
              </span>
              <span className="hidden sm:flex items-center gap-1.5 text-sm text-[#A78BFA]">
                <IconXP size={16} />
                {formatXP(user.gamification.xp)}
              </span>
              <Link to="/dashboard">
                <Button variant="secondary" size="sm">
                  {user.display_name}
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
