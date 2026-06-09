import { Eye, Swords, Trash, UserRoundPlus } from 'lucide-react'
import { useMemo } from 'react'

import { useFriends } from '#/hooks/use-friends.ts'
import type { DropdownItemProps } from './Dropdown.tsx'

type UserDropdownContentOptions = {
  isFriend: boolean
  friendshipId: string
  userId: string
}

export function useUserDropdownContentProps({
  isFriend,
  friendshipId,
  userId,
}: UserDropdownContentOptions): DropdownItemProps[] {
  const { removeFriend, addFriends } = useFriends()

  return useMemo(
    () => [
      {
        label: 'View profile',
        icon: Eye,
        onClick: () => {
          console.log('View profile')
        },
        disabled: false,
        className: '',
        variant: 'default' as const,
        render: true,
      },
      {
        label: 'Add friend',
        icon: UserRoundPlus,
        onClick: () => {
          void addFriends([userId])
        },
        disabled: false,
        className: '',
        variant: 'default' as const,
        render: !isFriend,
      },
      {
        label: 'Start match',
        icon: Swords,
        onClick: () => {
          console.log('Start match')
        },
        disabled: false,
        className: '',
        variant: 'default' as const,
        render: true,
      },
      {
        label: 'Remove friend',
        icon: Trash,
        onClick: () => {
          void removeFriend(friendshipId)
        },
        disabled: false,
        className: '',
        variant: 'destructive' as const,
        render: isFriend,
      },
    ],
    [addFriends, friendshipId, isFriend, removeFriend, userId],
  )
}
