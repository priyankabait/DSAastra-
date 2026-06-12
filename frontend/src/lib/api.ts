import { getIdToken } from '@/lib/firebaseAuth'

const API_BASE = import.meta.env.VITE_API_URL || '/api/v1'

export async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getIdToken()
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    throw new Error(err.detail || 'Request failed')
  }
  if (res.status === 204) return undefined as T
  return res.json()
}
