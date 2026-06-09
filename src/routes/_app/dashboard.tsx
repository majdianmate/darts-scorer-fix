import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <PagePlaceholder
      title="Dashboard"
      description="Landing page after sign-in."
    />
  )
}
