'use client'

import { createFileRoute } from '@tanstack/react-router'

import { RequireAuth } from '#/components/auth/require-auth.tsx'
import { AppLayout } from '#/components/layout/app-layout.tsx'

export const Route = createFileRoute('/_app')({
  component: AppRouteLayout,
})

function AppRouteLayout() {
  return (
    <RequireAuth>
      <AppLayout />
    </RequireAuth>
  )
}
