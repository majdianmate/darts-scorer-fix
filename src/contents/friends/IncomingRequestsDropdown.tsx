'use client'

import { Check, UserRoundPlus, X } from 'lucide-react'
import { toast } from 'sonner'

import Avatar from '#/components/Avatar.tsx'
import { useFriends } from '#/hooks/use-friends.ts'
import { Button } from '#/components/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu.tsx'
import { cn } from '#/lib/utils.ts'

export default function IncomingRequestsDropdown() {
  const {
    incomingRequests,
    acceptFriendRequest,
    rejectFriendRequest,
    isAcceptingFriendRequest,
    isRejectingFriendRequest,
  } = useFriends()

  const isBusy = isAcceptingFriendRequest || isRejectingFriendRequest
  const requestCount = incomingRequests.length

  async function handleAccept(friendshipId: string, displayName: string) {
    await acceptFriendRequest(friendshipId)
    toast.success(`${displayName} is now your friend.`)
  }

  async function handleReject(friendshipId: string) {
    await rejectFriendRequest(friendshipId)
    toast.success('Friend request declined.')
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button type="button" variant="outline">
            <UserRoundPlus data-icon="inline-start" />
            Requests
            {requestCount > 0 ? (
              <span
                className={cn(
                  'ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground',
                )}
              >
                {requestCount}
              </span>
            ) : null}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Incoming requests</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {requestCount === 0 ? (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">
            No pending requests.
          </p>
        ) : (
          <div className="max-h-80 space-y-1 overflow-y-auto p-1">
            {incomingRequests.map((request) => {
              const sender = request.sender
              const displayName =
                sender.displayName || sender.name || 'Unknown player'

              return (
                <div
                  key={request.id}
                  className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-muted/50"
                >
                  <Avatar user={sender} size="sm" className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {displayName}
                    </p>
                    {sender.username ? (
                      <p className="truncate text-xs text-muted-foreground">
                        @{sender.username}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      type="button"
                      size="icon-xs"
                      disabled={isBusy}
                      aria-label={`Accept ${displayName}`}
                      onClick={() => handleAccept(request.id, displayName)}
                    >
                      <Check className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="outline"
                      disabled={isBusy}
                      aria-label={`Decline ${displayName}`}
                      onClick={() => handleReject(request.id)}
                    >
                      <X className="size-3.5" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
