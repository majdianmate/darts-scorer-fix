import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  return (
    <PagePlaceholder
      title="Settings"
      description="Account preferences and app configuration."
    />
  )
}
