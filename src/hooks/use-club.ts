'use client'

import * as React from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useAuth } from '#/hooks/use-auth.ts'
import { toastError } from '#/lib/toast.ts'
import {
  createClub,
  deleteClub,
  getClub,
  getClubsForUser,
  updateClub,
} from '../../service/club-service.ts'
import { getUserData } from '../../service/user-service.ts'
import type { ClubDoc } from '../../types/club-types.ts'
import type { User } from '../../types/user-types.ts'

export const clubKeys = {
  all: ['clubs'] as const,
  list: (userId: string) => [...clubKeys.all, 'list', userId] as const,
  detail: (clubId: string) => [...clubKeys.all, 'detail', clubId] as const,
}

function invalidateClubListQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  userId: string,
) {
  return queryClient.invalidateQueries({ queryKey: clubKeys.list(userId) })
}

export function useClubs() {
  const { user, isAuthenticated } = useAuth()
  const userId = user?.id
  const queryClient = useQueryClient()

  const clubsQuery = useQuery({
    queryKey: clubKeys.list(userId ?? ''),
    queryFn: () => getClubsForUser(userId!),
    enabled: !!userId,
  })

  React.useEffect(() => {
    if (clubsQuery.error) {
      toastError(clubsQuery.error, 'Failed to load clubs.')
    }
  }, [clubsQuery.error])

  const createClubMutation = useMutation({
    mutationFn: async (data: Pick<ClubDoc, 'name' | 'description'>) => {
      if (!userId) {
        throw new Error('You must be signed in to create a club.')
      }

      const profile = await getUserData(userId)
      const creator = { ...profile, id: userId } as User
      return createClub(creator, data)
    },
    onSuccess: async (club) => {
      if (userId) await invalidateClubListQueries(queryClient, userId)
      queryClient.setQueryData(clubKeys.detail(club.id), club)
      toast.success('Club created successfully.')
    },
    onError: (error) => {
      toastError(error, 'Could not create the club.')
    },
  })

  const removeClubMutation = useMutation({
    mutationFn: deleteClub,
    onSuccess: async (_, clubId) => {
      queryClient.removeQueries({ queryKey: clubKeys.detail(clubId) })
      if (userId) await invalidateClubListQueries(queryClient, userId)
      toast.success('Club removed successfully.')
    },
    onError: (error) => {
      toastError(error, 'Could not remove the club.')
    },
  })

  const refetch = React.useCallback(async () => {
    await clubsQuery.refetch()
  }, [clubsQuery])

  return {
    clubs: clubsQuery.data ?? [],
    isLoading: !!userId && clubsQuery.isLoading,
    isFetching: clubsQuery.isFetching,
    isError: clubsQuery.isError,
    error: clubsQuery.error ?? null,
    isAuthenticated,
    createClub: createClubMutation.mutateAsync,
    isCreatingClub: createClubMutation.isPending,
    removeClub: removeClubMutation.mutateAsync,
    isRemovingClub: removeClubMutation.isPending,
    refetch,
  }
}

export function useClub(clubId: string) {
  const { user } = useAuth()
  const userId = user?.id
  const queryClient = useQueryClient()

  const clubQuery = useQuery({
    queryKey: clubKeys.detail(clubId),
    queryFn: () => getClub(clubId),
    enabled: !!clubId,
  })

  React.useEffect(() => {
    if (clubQuery.error) {
      toastError(clubQuery.error, 'Failed to load club.')
    }
  }, [clubQuery.error])

  const updateClubMutation = useMutation({
    mutationFn: (data: Partial<Pick<ClubDoc, 'name' | 'description'>>) =>
      updateClub(clubId, data),
    onSuccess: async (club) => {
      queryClient.setQueryData(clubKeys.detail(clubId), club)
      if (userId) await invalidateClubListQueries(queryClient, userId)
      toast.success('Club updated successfully.')
    },
    onError: (error) => {
      toastError(error, 'Could not update the club.')
    },
  })

  const removeClubMutation = useMutation({
    mutationFn: () => deleteClub(clubId),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: clubKeys.detail(clubId) })
      if (userId) await invalidateClubListQueries(queryClient, userId)
      toast.success('Club removed successfully.')
    },
    onError: (error) => {
      toastError(error, 'Could not remove the club.')
    },
  })

  return {
    club: clubQuery.data ?? null,
    isLoading: !!clubId && clubQuery.isLoading,
    isFetching: clubQuery.isFetching,
    isError: clubQuery.isError,
    error: clubQuery.error ?? null,
    updateClub: updateClubMutation.mutateAsync,
    isUpdatingClub: updateClubMutation.isPending,
    removeClub: removeClubMutation.mutateAsync,
    isRemovingClub: removeClubMutation.isPending,
    refetch: clubQuery.refetch,
  }
}
