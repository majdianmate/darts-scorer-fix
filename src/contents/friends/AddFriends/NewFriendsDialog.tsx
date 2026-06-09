'use client'

import { UserPlus, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

import UserList from '#/components/UserList/UserList.tsx'
import UserPicker from '#/components/UserPicker/UserPicker.tsx'
import { useAuth } from '#/hooks/use-auth.ts'
import { useFriends } from '#/hooks/use-friends.ts'
import { useUIStore } from '#/stores/ui-store.ts'
import { Button } from '#/components/ui/button.tsx'
import { cn } from '#/lib/utils.ts'
import type { User } from '../../../../types/user-types'
import { searchUsers } from './search-users.ts'

export default function NewFriendsDialog() {
  const open = useUIStore((state) => state.addFriendsDialogOpen)
  const setAddFriendsDialogOpen = useUIStore(
    (state) => state.setAddFriendsDialogOpen,
  )
  const { user } = useAuth()
  const { friends, incomingRequests, addFriends, isAddingFriends } = useFriends()
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])

  const excludeUserIds = useMemo(() => {
    const ids = new Set<string>()

    if (user?.id) ids.add(user.id)

    for (const { friend } of friends) {
      ids.add(friend.id)
    }

    for (const request of incomingRequests) {
      ids.add(request.sender.id)
    }

    return [...ids]
  }, [friends, incomingRequests, user?.id])

  const listUsers = useMemo(
    () =>
      friends.map(({ friend, friendship }) => ({
        ...friend,
        badge: friendship.status,
      })),
    [friends],
  )

  useEffect(() => {
    if (!open) {
      setSelectedUsers([])
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setAddFriendsDialogOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, setAddFriendsDialogOpen])

  if (!open) return null

  async function handleSubmit() {
    if (!selectedUsers.length) {
      toast.error('Select at least one player to add.')
      return
    }

    try {
      await addFriends(selectedUsers.map((selected) => selected.id))
      toast.success(
        selectedUsers.length === 1
          ? 'Friend request sent.'
          : `${selectedUsers.length} friend requests sent.`,
      )
      setAddFriendsDialogOpen(false)
    } catch {
      // useFriends already toasts errors
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/50"
        onClick={() => setAddFriendsDialogOpen(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-friends-dialog-title"
        className={cn(
          'relative z-10 flex max-h-[min(720px,calc(100vh-2rem))] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-background shadow-xl',
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <h2
              id="new-friends-dialog-title"
              className="text-lg font-semibold tracking-tight"
            >
              Add friends
            </h2>
            <p className="text-sm text-muted-foreground">
              Browse your friends or search for new players to invite.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setAddFriendsDialogOpen(false)}
          >
            <X className="size-4" />
          </Button>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
          <section className="flex min-h-0 flex-col border-b border-border lg:border-r lg:border-b-0">
            <div className="border-b border-border px-5 py-3">
              <h3 className="text-sm font-medium">Your friends</h3>
              <p className="text-xs text-muted-foreground">
                {friends.length}{' '}
                {friends.length === 1 ? 'friend' : 'friends'}
              </p>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {friends.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                  You have no friends yet. Search on the right to send your
                  first request.
                </p>
              ) : (
                <UserList users={listUsers} />
              )}
            </div>
          </section>

          <section className="flex min-h-0 flex-col">
            <div className="border-b border-border px-5 py-3">
              <h3 className="text-sm font-medium">Find players</h3>
              <p className="text-xs text-muted-foreground">
                Search by name, username, or email.
              </p>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden px-5 py-4">
              <UserPicker
                selectedUsers={selectedUsers}
                onSelectionChange={setSelectedUsers}
                onSearch={searchUsers}
                excludeUserIds={excludeUserIds}
                fillHeight
                className="h-full min-h-[320px]"
                placeholder="Search by name, username or email…"
                emptyMessage="No matching players found."
              />
            </div>
          </section>
        </div>

        <footer className="flex items-center justify-end gap-2 border-t border-border px-5 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setAddFriendsDialogOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isAddingFriends || selectedUsers.length === 0}
            onClick={handleSubmit}
          >
            <UserPlus data-icon="inline-start" />
            {isAddingFriends
              ? 'Sending...'
              : selectedUsers.length > 0
                ? `Send ${selectedUsers.length} request${selectedUsers.length === 1 ? '' : 's'}`
                : 'Send requests'}
          </Button>
        </footer>
      </div>
    </div>
  )
}
