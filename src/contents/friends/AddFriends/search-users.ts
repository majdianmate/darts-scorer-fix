import { collection, getDocs } from 'firebase/firestore'
import MiniSearch from 'minisearch'

import { db } from '#/lib/firebase.ts'
import type { User } from '../../../../types/user-types'

export async function searchUsers(searchTerm: string): Promise<User[]> {
  if (!searchTerm || searchTerm.length < 3) return []

  const usersRef = collection(db, 'users')
  const snapshot = await getDocs(usersRef)
  const allUsers = snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as User[]

  const miniSearch = new MiniSearch({
    fields: ['name', 'displayName', 'username', 'email'],
    storeFields: [
      'name',
      'displayName',
      'username',
      'email',
      'image',
      'createdAt',
      'updatedAt',
    ],
    searchOptions: {
      prefix: true,
      fuzzy: 0.2,
    },
  })

  miniSearch.addAll(allUsers)

  const results = miniSearch.search(searchTerm)

  return results.map(
    (result) =>
      ({
        id: result.id,
        name: result.name,
        displayName: result.displayName,
        username: result.username,
        email: result.email,
        image: result.image,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      }) as User,
  )
}
