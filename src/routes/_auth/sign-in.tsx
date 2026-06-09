'use client'

import * as React from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'

import {
  AuthCard,
  AuthDivider,
  AuthLink,
} from '#/components/auth/auth-card.tsx'
import { GoogleAuthButton } from '#/components/auth/google-auth-button.tsx'
import { useAuth } from '#/components/providers/auth-provider.tsx'
import { Button } from '#/components/ui/button.tsx'
import { Input } from '#/components/ui/input.tsx'
import { Label } from '#/components/ui/label.tsx'
import { getAuthErrorMessage } from '#/lib/auth-errors.ts'

export const Route = createFileRoute('/_auth/sign-in')({
  component: SignInPage,
})

function SignInPage() {
  const navigate = useNavigate()
  const { signInWithEmail } = useAuth()
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      await signInWithEmail(email.trim(), password)
      navigate({ to: '/dashboard' })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Sign in"
      description="Sign in with your email and password."
      footer={
        <>
          Don&apos;t have an account? <AuthLink to="/sign-up">Sign up</AuthLink>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <AuthDivider />

      <GoogleAuthButton
        label="Sign in with Google"
        onSuccess={() => navigate({ to: '/dashboard' })}
      />
    </AuthCard>
  )
}
