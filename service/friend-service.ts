import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore'

import { db } from '@/lib/firebase'
import { getUsersData } from './user-service'
import {
  FriendshipStatus,
  type Friend,
  type Friendship,
  type FriendshipDoc,
} from '../types/friend-types'

function buildFriendshipId(senderId: string, receiverId: string) {
  return `${senderId}_${receiverId}`
}

function mapDocs(docs: { id: string; data: () => unknown }[]): FriendshipDoc[] {
  return docs.map((d) => ({
    ...(d.data() as FriendshipDoc),
    id: d.id,
  }))
}

async function hydrateFriendships(docs: FriendshipDoc[]): Promise<Friendship[]> {
  if (!docs.length) return []

  const userIds = [
    ...new Set(docs.flatMap((f) => [f.senderId, f.receiverId])),
  ]
  const usersMap = await getUsersData(userIds)

  return docs
    .map((fs) => ({
      ...fs,
      id: fs.id!,
      sender: usersMap[fs.senderId],
      receiver: usersMap[fs.receiverId],
    }))
    .filter(
      (friendship): friendship is Friendship =>
        Boolean(friendship.sender && friendship.receiver),
    )
}

export const getFriendsService = async (userId: string): Promise<Friend[]> => {
  const friendshipsRef = collection(db, 'friendships')
  const q = query(
    friendshipsRef,
    where('userIds', 'array-contains', userId),
    where('status', '==', FriendshipStatus.ACCEPTED),
  )

  const snap = await getDocs(q)
  if (snap.empty) return []

  const friendships = await hydrateFriendships(mapDocs(snap.docs))

  return friendships
    .map((friendship) => {
      const friendId = friendship.userIds.find((id) => id !== userId)
      if (!friendId) return null

      const friend = friendship.senderId === friendId
        ? friendship.sender
        : friendship.receiver

      return { friend, friendship }
    })
    .filter((entry): entry is Friend => Boolean(entry?.friend))
}

type CreateFriendshipInput = Pick<FriendshipDoc, 'senderId' | 'receiverId'>

export const createFriendshipService = async ({
  senderId,
  receiverId,
}: CreateFriendshipInput) => {
  if (senderId === receiverId) {
    throw new Error('You cannot add yourself as a friend.')
  }

  const friendshipId = buildFriendshipId(senderId, receiverId)
  const friendshipRef = doc(db, 'friendships', friendshipId)
  const existingFriendship = await getDoc(friendshipRef)

  if (existingFriendship.exists()) {
    const data = existingFriendship.data() as FriendshipDoc

    if (data.status === FriendshipStatus.ACCEPTED) {
      throw new Error('Already friends!')
    }
    if (data.status === FriendshipStatus.PENDING) {
      throw new Error('Request already pending!')
    }
    if (data.status === FriendshipStatus.BLOCKED) {
      throw new Error('Something went wrong!')
    }
  }

  const friendshipData: FriendshipDoc = {
    senderId,
    receiverId,
    status: FriendshipStatus.PENDING,
    createdAt: serverTimestamp() as Timestamp,
    updatedAt: serverTimestamp() as Timestamp,
    userIds: [senderId, receiverId],
  }

  await setDoc(friendshipRef, friendshipData)
}

export const addFriendsService = async (
  senderId: string,
  receiverIds: string[],
) => {
  const uniqueReceiverIds = [
    ...new Set(receiverIds.filter((id) => id && id !== senderId)),
  ]

  for (const receiverId of uniqueReceiverIds) {
    await createFriendshipService({ senderId, receiverId })
  }
}

export const deleteFriendshipService = async (friendshipId: string) => {
  const friendshipRef = doc(db, 'friendships', friendshipId)
  await deleteDoc(friendshipRef)
}

export const removeFriendService = deleteFriendshipService

export const getIncomingFriendRequestsService = async (
  userId: string,
): Promise<Friendship[]> => {
  const friendshipsRef = collection(db, 'friendships')
  const q = query(
    friendshipsRef,
    where('receiverId', '==', userId),
    where('status', '==', FriendshipStatus.PENDING),
  )

  const snap = await getDocs(q)
  if (snap.empty) return []

  return hydrateFriendships(mapDocs(snap.docs))
}

export const acceptFriendRequestService = async (friendshipId: string) => {
  const friendshipRef = doc(db, 'friendships', friendshipId)
  await updateDoc(friendshipRef, {
    status: FriendshipStatus.ACCEPTED,
    updatedAt: serverTimestamp(),
  })
}

export const rejectFriendRequestService = async (friendshipId: string) => {
  await deleteFriendshipService(friendshipId)
}
