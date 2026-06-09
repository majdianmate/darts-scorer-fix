'use client'

import * as React from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'

import { auth } from '#/lib/firebase.ts'
import {
  mapFirebaseUser,
  signInWithEmail,
  signInWithGoogle,
  signOut as authSignOut,
  signUpWithEmail,
} from '#/lib/auth.ts'

export type AuthUser = {
  id: string
  email: string
  name: string | null
  displayName: string | null
  photoURL: string | null
}

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  isAuthenticated: boolean
  isReady: boolean
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (input: {
    name: string
    displayName: string
    email: string
    password: string
  }) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

function toAuthUser(user: User | null): AuthUser | null {
  if (!user) return null
  return mapFirebaseUser(user)
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [isReady, setIsReady] = React.useState(false)

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(toAuthUser(firebaseUser))
      setLoading(false)
      setIsReady(true)
    })

    return unsubscribe
  }, [])

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      isReady,
      signInWithEmail: async (email, password) => {
        await signInWithEmail(email, password)
      },
      signUpWithEmail: async (input) => {
        await signUpWithEmail(input)
      },
      signInWithGoogle: async () => {
        await signInWithGoogle()
      },
      signOut: async () => {
        await authSignOut()
      },
    }),
    [user, loading, isReady],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
