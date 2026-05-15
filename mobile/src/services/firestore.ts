import { getFirestore, Firestore } from 'firebase/firestore';
import { getFirebaseApp } from './firebase';

let dbInstance: Firestore;

export function getDb(): Firestore {
  if (!dbInstance) {
    dbInstance = getFirestore(getFirebaseApp());
  }
  return dbInstance;
}

export const db = getDb();
