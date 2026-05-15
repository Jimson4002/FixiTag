import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getFirebaseApp } from './firebase';

let storageInstance: FirebaseStorage;

export function getStorageInstance(): FirebaseStorage {
  if (!storageInstance) {
    storageInstance = getStorage(getFirebaseApp());
  }
  return storageInstance;
}

export const storage = getStorageInstance();
