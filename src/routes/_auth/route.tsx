import { createFileRoute } from '@tanstack/react-router'

import { RedirectIfAuthenticated } from '#/components/auth/require-auth.tsx'
import { AuthLayout } from '#/components/layout/auth-layout.tsx'

export const Route = createFileRoute('/_auth')({
  component: AuthRouteLayout,
})

function AuthRouteLayout() {
  return (
    <RedirectIfAuthenticated>
      <AuthLayout />
    </RedirectIfAuthenticated>
  )
}
