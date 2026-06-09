import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/matches')({
  component: MatchesPage,
})

function MatchesPage() {
  return (
    <PagePlaceholder
      title="Matches"
      description="Track live games and match history."
    />
  )
}
