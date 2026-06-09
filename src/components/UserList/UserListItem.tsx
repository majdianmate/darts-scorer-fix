import type { FC, ReactNode } from 'react'

import Avatar from '../Avatar'
import Badge from './Badge'
import { cn } from '#/lib/utils'
import type { User } from '../../../types/user-types'

interface UserListItemProps {
  user: User
  badge?: string
  dropdown?: ReactNode
}

const UserListItem: FC<UserListItemProps> = ({ user, badge, dropdown }) => {
  const displayName = user.displayName || user.name || 'Unknown player'

  return (
    <div
      className={cn(
        'group flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-sm transition-colors hover:bg-muted/40',
      )}
    >
      <Avatar user={user} size="md" className="shrink-0" />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-none">
          {displayName}
        </p>
        <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
          {user.username ? (
            <span className="truncate">@{user.username}</span>
          ) : null}
          {user.username && user.email ? (
            <span className="shrink-0 text-border">·</span>
          ) : null}
          {user.email ? (
            <span className="truncate">{user.email}</span>
          ) : null}
        </div>
      </div>

      {(badge || dropdown) && (
        <div className="flex shrink-0 items-center gap-1">
          {badge ? <Badge badge={badge} /> : null}
          {dropdown}
        </div>
      )}
    </div>
  )
}

export default UserListItem
