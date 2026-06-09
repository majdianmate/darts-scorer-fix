import React from 'react'
import type { User } from '../../../types/user-types'
import UserListItem from './UserListItem'

interface UserListProps {
  users: (User & {badge?: string, dropdown?: React.ReactNode})[],
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div className="flex flex-col gap-2.5">
      {users.map((user) => (
        <UserListItem key={user.id} user={user} badge={user.badge} dropdown={user.dropdown} />
      ))}
    </div>
  )
}

export default UserList