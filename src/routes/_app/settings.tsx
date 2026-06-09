'use client'

import { createFileRoute, useNavigate } from '@tanstack/react-router'

import { useAuth } from '#/components/providers/auth-provider.tsx'
import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'
import { Button } from '#/components/ui/button.tsx'

export const Route = createFileRoute('/_app/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate({ to: '/sign-in' })
  }

  return (
    <PagePlaceholder
      title="Settings"
      description="Account preferences and app configuration."
    >
      {user ? (
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border p-4 text-sm">
            <p className="font-medium">{user.displayName ?? 'User'}</p>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      ) : null}
    </PagePlaceholder>
  )
}
