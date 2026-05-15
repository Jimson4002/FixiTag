/*
 * FIREBASE CONFIGURATION — PLACEHOLDER
 *
 * Replace the values below with your real Firebase project credentials
 * once the Firebase project has been created in the Firebase Console.
 *
 * Steps to get these values:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create or select your project
 * 3. Go to Project Settings > General > Your apps > Web app
 * 4. Copy the firebaseConfig values below
 *
 * DO NOT commit real credentials. Use environment variables (.env) in production.
 */

export const firebaseConfig = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

/*
 * FIRESTORE COLLECTION NAMES
 * Centralizing collection names prevents typos and makes refactoring easier.
 */
export const COLLECTIONS = {
  USERS: 'users',
  CLIENT_PROFILES: 'clientProfiles',
  HANDYMAN_PROFILES: 'handymanProfiles',
  ADMIN_PROFILES: 'adminProfiles',
  CATEGORIES: 'categories',
  SKILLS: 'skills',
  SCHEDULES: 'schedules',
  UNAVAILABLE_BLOCKS: 'unavailableBlocks',
  SERVICE_REQUESTS: 'serviceRequests',
  TRANSACTIONS: 'transactions',
  FEEDBACK: 'feedback',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
} as const;

/*
 * FIREBASE STORAGE PATHS
 */
export const STORAGE_PATHS = {
  PROFILE_PICTURES: 'profile-pictures',
  VERIFICATION_DOCUMENTS: 'verification-documents',
  CATEGORY_IMAGES: 'category-images',
} as const;
