import type { FC } from 'react'

import { cn } from '#/lib/utils.ts'
import {
  FriendshipStatus,
  type Friend,
} from '../../../../types/friend-types'
import { formatDate, formatTimestamp } from './format-timestamp.ts'

type FriendCardInfoProps = {
  friend: Friend
  currentUserId?: string
  className?: string
}

const statusStyles: Record<FriendshipStatus, string> = {
  [FriendshipStatus.ACCEPTED]:
    'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  [FriendshipStatus.PENDING]:
    'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  [FriendshipStatus.BLOCKED]:
    'bg-destructive/10 text-destructive',
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="truncate text-sm font-medium">{value}</dd>
    </div>
  )
}

const FriendCardInfo: FC<FriendCardInfoProps> = ({
  friend,
  currentUserId,
  className,
}) => {
  const { friend: user, friendship } = friend
  const displayName = user.displayName || user.name || 'Unknown player'
  const requestDirection =
    currentUserId && friendship.senderId === currentUserId
      ? 'You sent the request'
      : currentUserId && friendship.receiverId === currentUserId
        ? 'They sent the request'
        : '—'

  return (
    <dl
      className={cn(
        'grid grid-cols-1 gap-3 sm:grid-cols-2',
        className,
      )}
    >
      <InfoRow label="Display name" value={displayName} />
      {user.name && user.name !== displayName ? (
        <InfoRow label="Name" value={user.name} />
      ) : null}
      <InfoRow label="Username" value={user.username ? `@${user.username}` : '—'} />
      <InfoRow label="Email" value={user.email || '—'} />
      <InfoRow label="Member since" value={formatDate(user.createdAt)} />
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">Friendship status</dt>
        <dd className="mt-1">
          <span
            className={cn(
              'inline-flex rounded-md px-2 py-0.5 text-xs font-medium capitalize',
              statusStyles[friendship.status],
            )}
          >
            {friendship.status}
          </span>
        </dd>
      </div>
      <InfoRow label="Friends since" value={formatDate(friendship.updatedAt)} />
    </dl>
  )
}

export default FriendCardInfo
