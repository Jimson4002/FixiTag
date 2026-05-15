import {
  initializeAuth,
  getReactNativePersistence,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  sendEmailVerification,
  User as FirebaseUser,
} from 'firebase/auth';
import { getApp } from 'firebase/app';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import type { User, UserRole, ClientProfile, HandymanProfile } from '@fixitag/shared';
import { COLLECTIONS } from '@fixitag/shared';
import { db } from './firestore';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

let auth: ReturnType<typeof initializeAuth>;

export function getAuth() {
  if (!auth) {
    auth = initializeAuth(getApp(), {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  }
  return auth;
}

export async function loginWithEmail(email: string, password: string): Promise<FirebaseUser> {
  const credential = await signInWithEmailAndPassword(getAuth(), email, password);
  return credential.user;
}

export async function registerWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<FirebaseUser> {
  const credential = await createUserWithEmailAndPassword(getAuth(), email, password);
  await updateProfile(credential.user, { displayName });
  return credential.user;
}

export async function logoutUser(): Promise<void> {
  await signOut(getAuth());
}

export function onAuthChange(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(getAuth(), callback);
}

export async function fetchUserProfile(uid: string): Promise<User | null> {
  const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  if (!userDoc.exists()) return null;
  return { id: userDoc.id, ...userDoc.data() } as User;
}

export async function createUserDocument(
  uid: string,
  email: string,
  displayName: string,
  role: UserRole,
  phoneNumber: string
): Promise<void> {
  const userData: Omit<User, 'id'> = {
    uid,
    email,
    displayName,
    phoneNumber,
    role,
    photoURL: null,
    isActive: true,
    fcmToken: null,
    createdAt: serverTimestamp() as unknown as User['createdAt'],
    updatedAt: serverTimestamp() as unknown as User['updatedAt'],
  };

  await setDoc(doc(db, COLLECTIONS.USERS, uid), userData);

  if (role === 'client') {
    const clientData: Omit<ClientProfile, 'id'> = {
      userId: uid,
      address: null,
      city: 'Tagbilaran City',
      barangay: '',
      coordinates: null,
      createdAt: serverTimestamp() as unknown as ClientProfile['createdAt'],
      updatedAt: serverTimestamp() as unknown as ClientProfile['updatedAt'],
    };
    await setDoc(doc(db, COLLECTIONS.CLIENT_PROFILES, uid), clientData);
  }

  if (role === 'handyman') {
    const handymanData: Omit<HandymanProfile, 'id'> = {
      userId: uid,
      address: null,
      city: 'Tagbilaran City',
      barangay: '',
      coordinates: null,
      verificationStatus: 'pending',
      verificationDocuments: [],
      skills: [],
      skillIds: [],
      experience: null,
      bio: null,
      status: 'offline',
      avgRating: 0,
      totalJobs: 0,
      totalEarnings: 0,
      createdAt: serverTimestamp() as unknown as HandymanProfile['createdAt'],
      updatedAt: serverTimestamp() as unknown as HandymanProfile['updatedAt'],
    };
    await setDoc(doc(db, COLLECTIONS.HANDYMAN_PROFILES, uid), handymanData);
  }
}
