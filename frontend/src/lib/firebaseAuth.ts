import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth'
import { getFirebaseAuth, googleProvider, githubProvider, isFirebaseConfigured } from '@/lib/firebase'
import type { User } from '@/types'

function mapFirebaseUser(fbUser: FirebaseUser): User {
  return {
    id: fbUser.uid,
    email: fbUser.email ?? '',
    username: fbUser.displayName?.replace(/\s+/g, '_').toLowerCase() || fbUser.email?.split('@')[0] || 'learner',
    display_name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Learner',
    avatar_url: fbUser.photoURL ?? undefined,
    gamification: {
      xp: 0,
      level: 1,
      coins: 0,
      current_streak: 0,
      longest_streak: 0,
    },
  }
}

export async function getIdToken(): Promise<string | null> {
  if (!isFirebaseConfigured()) return null
  const auth = getFirebaseAuth()
  const user = auth.currentUser
  if (!user) return null
  return user.getIdToken()
}

export async function registerWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const auth = getFirebaseAuth()
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName })
  return mapFirebaseUser(cred.user)
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const auth = getFirebaseAuth()
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return mapFirebaseUser(cred.user)
}

export async function loginWithGoogle(): Promise<User> {
  const auth = getFirebaseAuth()
  const cred = await signInWithPopup(auth, googleProvider)
  return mapFirebaseUser(cred.user)
}

export async function loginWithGithub(): Promise<User> {
  const auth = getFirebaseAuth()
  const cred = await signInWithPopup(auth, githubProvider)
  return mapFirebaseUser(cred.user)
}

export async function signOut(): Promise<void> {
  if (!isFirebaseConfigured()) return
  await firebaseSignOut(getFirebaseAuth())
}

export { mapFirebaseUser, isFirebaseConfigured }
