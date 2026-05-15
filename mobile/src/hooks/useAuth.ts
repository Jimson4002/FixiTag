import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { initFirebase } from '../services/firebase';
import { onAuthChange, fetchUserProfile } from '../services/auth';
import type { User } from '@fixitag/shared';

export function useAuth() {
  const { user, setUser, isLoading, setLoading, logout } = useAuthStore();

  useEffect(() => {
    initFirebase();

    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        const profile = await fetchUserProfile(firebaseUser.uid);
        setUser(profile);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, isLoading, logout };
}

export function useCurrentUser() {
  const { user, role, clientProfile, handymanProfile, isAuthenticated } =
    useAuthStore();

  return {
    user: user as User | null,
    role,
    clientProfile,
    handymanProfile,
    isAuthenticated,
  };
}
