'use client'

import type { FC } from 'react'

import Dropdown from '#/components/Dropdrown/Dropdown.tsx'
import { useUserDropdownContentProps } from '#/components/Dropdrown/user-dropdown-content.ts'

type UserDropdownProps = {
  isFriend: boolean
  friendshipId: string
  userId: string
  triggerLabel?: string
}

const UserDropdown: FC<UserDropdownProps> = ({
  isFriend,
  friendshipId,
  userId,
  triggerLabel,
}) => {
  const items = useUserDropdownContentProps({
    isFriend,
    friendshipId,
    userId,
  })

  return <Dropdown items={items} triggerLabel={triggerLabel} />
}

export default UserDropdown
