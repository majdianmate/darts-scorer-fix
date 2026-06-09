'use client'

import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'

import { useAuth } from '#/components/providers/auth-provider.tsx'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading, isReady } = useAuth()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (isReady && !loading && !user) {
      navigate({ to: '/sign-in' })
    }
  }, [isReady, loading, user, navigate])

  if (isReady && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (isReady && !user) return null

  return <>{children}</>
}

export function RedirectIfAuthenticated({
  children,
  to = '/dashboard',
}: {
  children: React.ReactNode
  to?: string
}) {
  const { user, loading, isReady } = useAuth()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (isReady && !loading && user) {
      navigate({ to })
    }
  }, [isReady, loading, user, navigate, to])

  if (isReady && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (isReady && user) return null

  return <>{children}</>
}
