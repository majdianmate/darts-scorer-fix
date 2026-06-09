import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/clubs')({
  component: ClubsPage,
})

function ClubsPage() {
  return (
    <PagePlaceholder
      title="Clubs"
      description="Browse and manage your darts clubs."
    />
  )
}
