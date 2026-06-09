'use client'

import {
  Copy,
  Eye,
  MoreHorizontal,
  Swords,
  Trash2,
  UserRound,
} from 'lucide-react'
import type { FC } from 'react'
import { toast } from 'sonner'

import { useFriends } from '#/hooks/use-friends.ts'
import { Button } from '#/components/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu.tsx'
import type { Friend } from '../../../../types/friend-types'
import UserDropdown from '#/components/Dropdrown/UserDropdown'

type FriendCardMenuProps = {
  friend: Friend
  onView: () => void
  onMatch: () => void
}

async function copyToClipboard(label: string, value: string) {
  if (!value) {
    toast.error(`No ${label.toLowerCase()} to copy.`)
    return
  }

  await navigator.clipboard.writeText(value)
  toast.success(`${label} copied.`)
}

const FriendCardMenu: FC<FriendCardMenuProps> = ({
  friend,
  onView,
  onMatch,
}) => {
  const { removeFriend, isRemovingFriend } = useFriends()
  const { friend: user, friendship } = friend
  const displayName = user.displayName || user.name || 'Friend'

  async function handleRemove() {
    await removeFriend(friendship.id)
    toast.success(`${displayName} removed from friends.`)
  }

  return (
    <UserDropdown
      isFriend={friendship.status === 'accepted'}
      friendshipId={friendship.id}
      userId={user.id}
    />
  )
}

export default FriendCardMenu
