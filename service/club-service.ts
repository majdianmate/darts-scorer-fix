import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'

import { db } from '@/lib/firebase'
import type { User } from '../types/user-types.ts'
import {
  ClubMemberStatus,
  ClubRole,
  type Club,
  type ClubDoc,
  type ClubMember,
  type ClubMemberDoc,
} from '../types/club-types.ts'

const clubsRef = () => collection(db, 'clubs')
const clubMembersRef = () => collection(db, 'clubMembers')

async function fetchUser(userId: string): Promise<User> {
  const snap = await getDoc(doc(db, 'users', userId))
  if (!snap.exists()) {
    throw new Error(`User not found: ${userId}`)
  }

  return { id: snap.id, ...snap.data() } as User
}

async function fetchMembershipDocs(clubId: string) {
  const snapshot = await getDocs(
    query(clubMembersRef(), where('clubId', '==', clubId)),
  )

  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as ClubMemberDoc),
  }))
}

async function hydrateMembership(
  membership: ClubMemberDoc & { id: string },
): Promise<ClubMember> {
  const user = membership.userId
    ? await fetchUser(membership.userId)
    : ({
        id: `guest-${membership.id}`,
        name: membership.guestName ?? 'Guest',
        displayName: membership.guestName ?? 'Guest',
        email: '',
        image: '',
        username: membership.joinCode ?? 'guest',
        createdAt: membership.invitedAt,
        updatedAt: membership.invitedAt,
      } as User)

  const invitedBy = membership.invitedById
    ? await fetchUser(membership.invitedById)
    : null

  return {
    ...membership,
    user,
    invitedBy,
  }
}

async function buildClub(clubId: string, clubData: ClubDoc): Promise<Club> {
  const [createdBy, membershipDocs] = await Promise.all([
    fetchUser(clubData.createdById),
    fetchMembershipDocs(clubId),
  ])

  const memberships = await Promise.all(
    membershipDocs.map((membership) => hydrateMembership(membership)),
  )

  const members = memberships.filter(
    (membership) => membership.status === ClubMemberStatus.ACCEPTED,
  )
  const invitations = memberships.filter(
    (membership) => membership.status === ClubMemberStatus.PENDING,
  )

  return {
    id: clubId,
    ...clubData,
    createdBy,
    members,
    invitations,
    squads: [],
  }
}

export async function getClub(clubId: string): Promise<Club> {
  const clubSnap = await getDoc(doc(clubsRef(), clubId))
  if (!clubSnap.exists()) {
    throw new Error('Club not found.')
  }

  return buildClub(clubSnap.id, clubSnap.data() as ClubDoc)
}

export async function getClubsForUser(userId: string): Promise<Club[]> {
  const membershipSnap = await getDocs(
    query(
      clubMembersRef(),
      where('userId', '==', userId),
      where('status', '==', ClubMemberStatus.ACCEPTED),
    ),
  )

  const clubIds = [
    ...new Set(membershipSnap.docs.map((docSnap) => docSnap.data().clubId)),
  ]

  if (clubIds.length === 0) return []

  const clubs = await Promise.all(
    clubIds.map(async (clubId) => {
      try {
        return await getClub(clubId)
      } catch {
        return null
      }
    }),
  )

  return clubs.filter((club): club is Club => club !== null)
}

export async function createClub(
  creator: User,
  data: Pick<ClubDoc, 'name' | 'description'>,
): Promise<Club> {
  const trimmedName = data.name.trim()
  if (!trimmedName) {
    throw new Error('Club name is required.')
  }

  const now = serverTimestamp()
  const clubRef = await addDoc(clubsRef(), {
    name: trimmedName,
    description: data.description.trim(),
    createdById: creator.id,
    createdAt: now,
    updatedAt: now,
  } satisfies Omit<ClubDoc, 'createdAt' | 'updatedAt'> & {
    createdAt: ReturnType<typeof serverTimestamp>
    updatedAt: ReturnType<typeof serverTimestamp>
  })

  await addDoc(clubMembersRef(), {
    clubId: clubRef.id,
    userId: creator.id,
    guestName: null,
    joinCode: null,
    role: ClubRole.LEADER,
    status: ClubMemberStatus.ACCEPTED,
    invitedById: creator.id,
    invitedAt: now,
    acceptedAt: now,
  } satisfies Omit<ClubMemberDoc, 'invitedAt' | 'acceptedAt'> & {
    invitedAt: ReturnType<typeof serverTimestamp>
    acceptedAt: ReturnType<typeof serverTimestamp>
  })

  return getClub(clubRef.id)
}

export async function updateClub(
  clubId: string,
  data: Partial<Pick<ClubDoc, 'name' | 'description'>>,
): Promise<Club> {
  const clubRef = doc(clubsRef(), clubId)
  const clubSnap = await getDoc(clubRef)

  if (!clubSnap.exists()) {
    throw new Error('Club not found.')
  }

  const updates: Partial<Pick<ClubDoc, 'name' | 'description'>> = {}

  if (data.name !== undefined) {
    const trimmedName = data.name.trim()
    if (!trimmedName) {
      throw new Error('Club name cannot be empty.')
    }
    updates.name = trimmedName
  }

  if (data.description !== undefined) {
    updates.description = data.description.trim()
  }

  if (Object.keys(updates).length === 0) {
    return getClub(clubId)
  }

  await updateDoc(clubRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  })

  return getClub(clubId)
}

export async function deleteClub(clubId: string): Promise<void> {
  const clubRef = doc(clubsRef(), clubId)
  const clubSnap = await getDoc(clubRef)

  if (!clubSnap.exists()) {
    throw new Error('Club not found.')
  }

  const membershipSnap = await getDocs(
    query(clubMembersRef(), where('clubId', '==', clubId)),
  )

  const batch = writeBatch(db)

  for (const membership of membershipSnap.docs) {
    batch.delete(membership.ref)
  }

  batch.delete(clubRef)
  await batch.commit()
}
