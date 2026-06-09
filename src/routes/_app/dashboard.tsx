'use client'

import { createFileRoute, useNavigate } from '@tanstack/react-router'

import { useAuth } from '#/components/providers/auth-provider.tsx'
import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'
import { Button } from '#/components/ui/button.tsx'

export const Route = createFileRoute('/_app/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate({ to: '/sign-in' })
  }

  return (
    <PagePlaceholder
      title="Dashboard"
      description="Landing page after sign-in."
    >
      {user ? (
        <div className="mt-6 space-y-4">
          <p className="text-sm text-muted-foreground">
            Signed in as{' '}
            <span className="font-medium text-foreground">
              {user.displayName ?? user.email}
            </span>
          </p>
          <Button variant="outline" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      ) : null}
    </PagePlaceholder>
  )
}
