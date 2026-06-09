import { createFileRoute } from '@tanstack/react-router'

import { PagePlaceholder } from '#/components/layout/page-placeholder.tsx'

export const Route = createFileRoute('/_app/feedbacks')({
  component: FeedbacksPage,
})

function FeedbacksPage() {
  return (
    <PagePlaceholder
      title="Feedbacks"
      description="Share feedback and help improve Darts Scorer."
    />
  )
}
