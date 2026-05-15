import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@fixitag/shared';
import type { User } from '@fixitag/shared';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function loginAdmin(
  email: string,
  password: string
): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, credential.user.uid));

  if (!userDoc.exists()) {
    await signOut(auth);
    throw new Error('Account not found.');
  }

  const userData = userDoc.data() as Omit<User, 'id'>;

  if (userData.role !== 'admin') {
    await signOut(auth);
    throw new Error('Access denied. Admin only.');
  }

  return { id: userDoc.id, ...userData } as User;
}

export async function logoutAdmin(): Promise<void> {
  await signOut(auth);
}

export function onAdminAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      callback(null);
      return;
    }
    const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid));
    if (!userDoc.exists() || (userDoc.data() as { role: string }).role !== 'admin') {
      callback(null);
      return;
    }
    callback({ id: userDoc.id, ...userDoc.data() } as User);
  });
}
