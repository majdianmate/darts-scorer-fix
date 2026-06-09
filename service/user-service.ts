import type { AuthCredentials, User } from "../types/user-types";
import { auth, db } from "@/lib/firebase";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";

export const getUserData = async (userId: string) => {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    return userSnap.data() as User;
}

export const getUsersData = async (userIds: string[]): Promise<Record<string, User>> => {
    const unique = [...new Set(userIds.filter(Boolean))];
    if (!unique.length) return {};
  
    const usersMap: Record<string, User> = {};
  
    await Promise.all(
      unique.map(async (uid) => {
        const snap = await getDoc(doc(db, "users", uid));
        if (snap.exists()) {
          usersMap[uid] = { id: snap.id, ...snap.data() } as User;
        }
      }),
    );
  
    return usersMap;
  }