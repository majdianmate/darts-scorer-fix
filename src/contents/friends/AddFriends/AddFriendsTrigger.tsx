'use client'

import { UserPlus } from 'lucide-react'

import { Button } from '#/components/ui/button.tsx'
import { useUIStore } from '#/stores/ui-store.ts'

type AddFriendsTriggerProps = {
  label?: string
}

export default function AddFriendsTrigger({
  label = 'Add friend',
}: AddFriendsTriggerProps) {
  const openAddFriendsDialog = useUIStore((state) => state.openAddFriendsDialog)

  return (
    <Button type="button" onClick={openAddFriendsDialog}>
      <UserPlus data-icon="inline-start" />
      {label}
    </Button>
  )
}
