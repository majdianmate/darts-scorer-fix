'use client'

import { useNavigate } from '@tanstack/react-router'
import { Eye, Swords } from 'lucide-react'
import type { FC } from 'react'

import { Button } from '#/components/ui/button.tsx'
import type { Friend } from '../../../../types/friend-types'

type FriendCardActionsProps = {
  onView: () => void
  onMatch: () => void
}

const FriendCardActions: FC<FriendCardActionsProps> = ({ onView, onMatch }) => {
  return (
    <div className="flex gap-2">
      <Button
        type="button"
        variant="outline"
        className="flex-1"
        onClick={onView}
      >
        <Eye data-icon="inline-start" />
        View
      </Button>
      <Button type="button" className="flex-1" onClick={onMatch}>
        <Swords data-icon="inline-start" />
        Match
      </Button>
    </div>
  )
}

export default FriendCardActions

export function useFriendCardHandlers(
  friend: Friend,
  options?: {
    onView?: (friend: Friend) => void
    onMatch?: (friend: Friend) => void
  },
) {
  const navigate = useNavigate()

  function handleView() {
    if (options?.onView) {
      options.onView(friend)
      return
    }

    navigate({
      to: '/friends',
      search: { view: friend.friend.id },
    })
  }

  function handleMatch() {
    if (options?.onMatch) {
      options.onMatch(friend)
      return
    }

    navigate({
      to: '/matches',
      search: { opponentId: friend.friend.id },
    })
  }

  return { handleView, handleMatch }
}
