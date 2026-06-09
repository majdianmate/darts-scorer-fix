import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'

import { auth, db } from '#/lib/firebase.ts'

export type UserProfile = {
  uid: string
  name: string
  displayName: string
  email: string
  photoURL: string | null
  createdAt?: unknown
  updatedAt?: unknown
}

const googleProvider = new GoogleAuthProvider()

async function upsertUserProfile(
  user: User,
  profile: { name: string; displayName: string },
) {
  const ref = doc(db, 'users', user.uid)
  const existing = await getDoc(ref)

  if (existing.exists()) {
    await setDoc(
      ref,
      {
        displayName: profile.displayName,
        name: profile.name,
        email: user.email ?? '',
        photoURL: user.photoURL ?? null,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )
    return
  }

  await setDoc(ref, {
    uid: user.uid,
    name: profile.name,
    displayName: profile.displayName,
    email: user.email ?? '',
    photoURL: user.photoURL ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function signUpWithEmail(input: {
  name: string
  displayName: string
  email: string
  password: string
}) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    input.email,
    input.password,
  )

  await updateProfile(credential.user, {
    displayName: input.displayName,
  })

  await upsertUserProfile(credential.user, {
    name: input.name,
    displayName: input.displayName,
  })

  return credential.user
}

export async function signInWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return credential.user
}

export async function signInWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider)
  const user = credential.user

  const fallbackName =
    user.displayName ?? user.email?.split('@')[0] ?? 'User'

  await upsertUserProfile(user, {
    name: fallbackName,
    displayName: user.displayName ?? fallbackName,
  })

  return user
}

export async function signOut() {
  await firebaseSignOut(auth)
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snapshot = await getDoc(doc(db, 'users', uid))
  if (!snapshot.exists()) return null
  return snapshot.data() as UserProfile
}

export function mapFirebaseUser(user: User) {
  return {
    id: user.uid,
    email: user.email ?? '',
    name: user.displayName,
    displayName: user.displayName,
    photoURL: user.photoURL,
  }
}
