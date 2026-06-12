import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { User } from '@/types'
import {
  loginWithEmail,
  loginWithGoogle,
  loginWithGithub,
  isFirebaseConfigured,
} from '@/lib/firebaseAuth'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

function FirebaseSetupNotice() {
  return (
    <Card className="border-white/[0.08]">
      <h1 className="text-2xl font-bold mb-2">Firebase not configured</h1>
      <p className="text-[#B9B5C9] text-sm mb-4">
        Copy <code className="text-[#A78BFA]">frontend/.env.example</code> to{' '}
        <code className="text-[#A78BFA]">frontend/.env</code> and add your Firebase project keys.
      </p>
      <p className="text-[#8B879B] text-xs">
        Firebase Console → Project Settings → Your apps → Web app config
      </p>
      <Link to="/" className="text-[#A78BFA] text-sm mt-4 inline-block hover:underline">
        ← Back to home
      </Link>
    </Card>
  )
}

function OAuthButtons({
  onGoogle,
  onGithub,
  loading,
}: {
  onGoogle: () => void
  onGithub: () => void
  loading: boolean
}) {
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={onGoogle}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm disabled:opacity-50"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path fill="#F8F7FF" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path fill="#B9B5C9" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#8B879B" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#A78BFA" d="M12 4.75c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        Continue with Google
      </button>
      <button
        type="button"
        onClick={onGithub}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm disabled:opacity-50"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#F8F7FF" aria-hidden>
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
        Continue with GitHub
      </button>
    </div>
  )
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const setUser = useAuthStore((s) => s.setUser)
  const navigate = useNavigate()

  if (!isFirebaseConfigured()) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <FirebaseSetupNotice />
      </div>
    )
  }

  const handleOAuth = async (fn: () => Promise<User>) => {
    setError('')
    setLoading(true)
    try {
      const user = await fn()
      setUser(user)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await loginWithEmail(email, password)
      setUser(user)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <Card className="border-white/[0.08]">
        <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
        <p className="text-[#8B879B] text-sm mb-6">Sign in to continue your DSA journey</p>

        <OAuthButtons
          loading={loading}
          onGoogle={() => handleOAuth(loginWithGoogle)}
          onGithub={() => handleOAuth(loginWithGithub)}
        />

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-[#5F5B6E]">or email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#13111A] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7C3AED]/50"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#13111A] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7C3AED]/50"
            required
          />
          {error && <p className="text-rose-400 text-sm">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        <p className="text-center text-sm text-[#8B879B] mt-6">
          No account? <Link to="/register" className="text-[#A78BFA] hover:underline">Register</Link>
        </p>
      </Card>
    </div>
  )
}

export function RegisterPage() {
  const [form, setForm] = useState({ email: '', password: '', display_name: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const setUser = useAuthStore((s) => s.setUser)
  const navigate = useNavigate()

  if (!isFirebaseConfigured()) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <FirebaseSetupNotice />
      </div>
    )
  }

  const handleOAuth = async (fn: () => Promise<User>) => {
    setError('')
    setLoading(true)
    try {
      const user = await fn()
      setUser(user)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign up failed')
    } finally {
      setLoading(false)
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { registerWithEmail } = await import('@/lib/firebaseAuth')
      const user = await registerWithEmail(form.email, form.password, form.display_name)
      setUser(user)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <Card className="border-white/[0.08]">
        <h1 className="text-2xl font-bold mb-2">Join DSASTRA</h1>
        <p className="text-[#8B879B] text-sm mb-6">Start your visual DSA learning journey</p>

        <OAuthButtons
          loading={loading}
          onGoogle={() => handleOAuth(loginWithGoogle)}
          onGithub={() => handleOAuth(loginWithGithub)}
        />

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-[#5F5B6E]">or email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          {(['display_name', 'email', 'password'] as const).map((field) => (
            <input
              key={field}
              type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
              placeholder={field.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="w-full bg-[#13111A] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7C3AED]/50"
              required
            />
          ))}
          {error && <p className="text-rose-400 text-sm">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>
        <p className="text-center text-sm text-[#8B879B] mt-6">
          Have an account? <Link to="/login" className="text-[#A78BFA] hover:underline">Sign in</Link>
        </p>
      </Card>
    </div>
  )
}
