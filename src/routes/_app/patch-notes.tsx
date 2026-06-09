import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/patch-notes')({
  component: PatchNotesPage,
})

function PatchNotesPage() {
  return (
    <PagePlaceholder
      title="Patch Notes"
      description="See what's new in each release."
    />
  )
}
