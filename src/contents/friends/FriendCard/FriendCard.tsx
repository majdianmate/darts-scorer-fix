'use client'

import type { FC } from 'react'

import Avatar from '#/components/Avatar.tsx'
import { useAuth } from '#/hooks/use-auth.ts'
import { cn } from '#/lib/utils.ts'
import type { Friend } from '../../../../types/friend-types'
import FriendCardActions, {
  useFriendCardHandlers,
} from './FriendCardActions.tsx'
import FriendCardInfo from './FriendCardInfo.tsx'
import FriendCardMenu from './FriendCardMenu.tsx'

export type FriendCardProps = {
  friend: Friend
  className?: string
  onView?: (friend: Friend) => void
  onMatch?: (friend: Friend) => void
}

const FriendCard: FC<FriendCardProps> = ({
  friend,
  className,
  onView,
  onMatch,
}) => {
  const { user } = useAuth()
  const { friend: profile } = friend
  const displayName = profile.displayName || profile.name || 'Unknown player'
  const { handleView, handleMatch } = useFriendCardHandlers(friend, {
    onView,
    onMatch,
  })

  return (
    <article
      className={cn(
        'flex flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-sm',
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar user={profile} size="lg" />
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{displayName}</h3>
            {profile.username ? (
              <p className="truncate text-sm text-muted-foreground">
                @{profile.username}
              </p>
            ) : null}
            {profile.email ? (
              <p className="truncate text-xs text-muted-foreground">
                {profile.email}
              </p>
            ) : null}
          </div>
        </div>
        <FriendCardMenu
          friend={friend}
          onView={handleView}
          onMatch={handleMatch}
        />
      </header>

      <FriendCardInfo friend={friend} currentUserId={user?.id} />

      <FriendCardActions onView={handleView} onMatch={handleMatch} />
    </article>
  )
}

export default FriendCard
