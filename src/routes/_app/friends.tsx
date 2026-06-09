'use client'

import { createFileRoute } from '@tanstack/react-router'
import { LayoutGrid, List } from 'lucide-react'

import UserDropdown from '#/components/Dropdrown/UserDropdown'
import UserList from '#/components/UserList/UserList'
import {
  AddFriendsTrigger,
  NewFriendsDialog,
} from '#/contents/friends/AddFriends'
import IncomingRequestsDropdown from '#/contents/friends/IncomingRequestsDropdown.tsx'
import { FriendCard } from '#/contents/friends/FriendCard'
import { useFriends } from '#/hooks/use-friends'
import { Button } from '#/components/ui/button.tsx'
import { cn } from '#/lib/utils.ts'
import { useUIStore, type FriendsView } from '#/stores/ui-store.ts'

export const Route = createFileRoute('/_app/friends')({
  component: FriendsPage,
})

const viewOptions: { value: FriendsView; label: string; icon: typeof LayoutGrid }[] =
  [
    { value: 'cards', label: 'Cards', icon: LayoutGrid },
    { value: 'list', label: 'List', icon: List },
  ]

function FriendsPage() {
  const { friends, isLoading } = useFriends()
  const friendsView = useUIStore((state) => state.friendsView)
  const setFriendsView = useUIStore((state) => state.setFriendsView)

  const listUsers = friends.map((friend) => ({
    ...friend.friend,
    badge: friend.friendship.status,
    dropdown: (
      <UserDropdown
        isFriend={friend.friendship.status === 'accepted'}
        friendshipId={friend.friendship.id}
        userId={friend.friend.id}
      />
    ),
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between overflow-x-auto no-scrollbar">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Friends</h1>
          <p className="text-muted-foreground">
            Manage your friends and send new requests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-border p-1">
            {viewOptions.map(({ value, label, icon: Icon }) => (
              <Button
                key={value}
                type="button"
                variant="ghost"
                size="sm"
                className={cn(
                  'px-2.5',
                  friendsView === value && 'bg-accent text-accent-foreground',
                )}
                onClick={() => setFriendsView(value)}
                aria-label={`${label} view`}
                aria-pressed={friendsView === value}
              >
                <Icon className="size-4" />
                {label}
              </Button>
            ))}
          </div>
          <IncomingRequestsDropdown />
          <AddFriendsTrigger />
        </div>
      </div>

      <NewFriendsDialog />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading friends...</p>
      ) : friends.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border px-6 py-12 text-center">
          <p className="text-sm text-muted-foreground">
            No friends yet. Use Add friend to send your first request.
          </p>
        </div>
      ) : friendsView === 'cards' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {friends.map((friend) => (
            <FriendCard key={friend.friendship.id} friend={friend} />
          ))}
        </div>
      ) : (
        <UserList users={listUsers} />
      )}
    </div>
  )
}
