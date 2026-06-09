'use client'

import * as React from 'react'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import { useAuth } from '#/hooks/use-auth.ts'
import { toastError } from '#/lib/toast.ts'
import {
  acceptFriendRequestService,
  addFriendsService,
  createFriendshipService,
  deleteFriendshipService,
  getFriendsService,
  getIncomingFriendRequestsService,
  rejectFriendRequestService,
} from '../../service/friend-service.ts'

export const friendKeys = {
  all: ['friends'] as const,
  list: (userId: string) => [...friendKeys.all, 'list', userId] as const,
  incoming: (userId: string) => [...friendKeys.all, 'incoming', userId] as const,
}

function invalidateFriendQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  userId: string,
) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: friendKeys.list(userId) }),
    queryClient.invalidateQueries({ queryKey: friendKeys.incoming(userId) }),
  ])
}

export function useFriends() {
  const { user, isAuthenticated } = useAuth()
  const userId = user?.id
  const queryClient = useQueryClient()

  const friendsQuery = useQuery({
    queryKey: friendKeys.list(userId ?? ''),
    queryFn: () => getFriendsService(userId!),
    enabled: !!userId,
  })

  const incomingQuery = useQuery({
    queryKey: friendKeys.incoming(userId ?? ''),
    queryFn: () => getIncomingFriendRequestsService(userId!),
    enabled: !!userId,
  })

  React.useEffect(() => {
    if (friendsQuery.error) {
      toastError(friendsQuery.error, 'Failed to load friends.')
    }
  }, [friendsQuery.error])

  React.useEffect(() => {
    if (incomingQuery.error) {
      toastError(incomingQuery.error, 'Failed to load friend requests.')
    }
  }, [incomingQuery.error])

  const sendFriendRequestMutation = useMutation({
    mutationFn: async (receiverId: string) => {
      if (!userId) throw new Error('You must be signed in to send a friend request.')
      await createFriendshipService({ senderId: userId, receiverId })
    },
    onSuccess: async () => {
      if (userId) await invalidateFriendQueries(queryClient, userId)
    },
    onError: (error) => {
      toastError(error)
    },
  })

  const addFriendsMutation = useMutation({
    mutationFn: async (receiverIds: string[]) => {
      if (!userId) throw new Error('You must be signed in to add friends.')
      await addFriendsService(userId, receiverIds)
    },
    onSuccess: async () => {
      if (userId) await invalidateFriendQueries(queryClient, userId)
    },
    onError: (error) => {
      toastError(error)
    },
  })

  const acceptFriendRequestMutation = useMutation({
    mutationFn: acceptFriendRequestService,
    onSuccess: async () => {
      if (userId) await invalidateFriendQueries(queryClient, userId)
    },
    onError: (error) => {
      toastError(error)
    },
  })

  const rejectFriendRequestMutation = useMutation({
    mutationFn: rejectFriendRequestService,
    onSuccess: async () => {
      if (userId) await invalidateFriendQueries(queryClient, userId)
    },
    onError: (error) => {
      toastError(error)
    },
  })

  const removeFriendMutation = useMutation({
    mutationFn: deleteFriendshipService,
    onSuccess: async () => {
      if (userId) await invalidateFriendQueries(queryClient, userId)
    },
    onError: (error) => {
      toastError(error)
    },
  })

  const refetch = React.useCallback(async () => {
    await Promise.all([friendsQuery.refetch(), incomingQuery.refetch()])
  }, [friendsQuery, incomingQuery])

  return {
    friends: friendsQuery.data ?? [],
    incomingRequests: incomingQuery.data ?? [],
    isLoading: !!userId && (friendsQuery.isLoading || incomingQuery.isLoading),
    isFetching: friendsQuery.isFetching || incomingQuery.isFetching,
    isError: friendsQuery.isError || incomingQuery.isError,
    error: friendsQuery.error ?? incomingQuery.error ?? null,
    isAuthenticated,
    sendFriendRequest: sendFriendRequestMutation.mutateAsync,
    isSendingFriendRequest: sendFriendRequestMutation.isPending,
    addFriends: addFriendsMutation.mutateAsync,
    isAddingFriends: addFriendsMutation.isPending,
    acceptFriendRequest: acceptFriendRequestMutation.mutateAsync,
    isAcceptingFriendRequest: acceptFriendRequestMutation.isPending,
    rejectFriendRequest: rejectFriendRequestMutation.mutateAsync,
    isRejectingFriendRequest: rejectFriendRequestMutation.isPending,
    removeFriend: removeFriendMutation.mutateAsync,
    isRemovingFriend: removeFriendMutation.isPending,
    refetch,
  }
}
