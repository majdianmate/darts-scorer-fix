import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/friends')({
  component: FriendsPage,
})

function FriendsPage() {
  return (
    <PagePlaceholder
      title="Friends"
      description="Connect with other players."
    />
  )
}
