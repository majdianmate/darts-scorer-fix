import type { FC } from 'react'

import { cn } from '#/lib/utils'

interface BadgeProps {
  badge: string
}

const badgeStyles: Record<string, string> = {
  self: 'border-primary/30 bg-primary/10 text-primary',
  accepted: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  pending: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
  blocked: 'border-destructive/30 bg-destructive/10 text-destructive',
}

const Badge: FC<BadgeProps> = ({ badge }) => {
  const normalized = badge.toLowerCase()

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize',
        badgeStyles[normalized] ??
          'border-border bg-muted text-muted-foreground',
      )}
    >
      {normalized}
    </span>
  )
}

export default Badge
