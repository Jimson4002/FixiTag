import { create } from 'zustand';
import type { User } from '@fixitag/shared';

interface AdminAuthState {
  admin: User | null;
  isLoading: boolean;
  setAdmin: (admin: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAdminAuthStore = create<AdminAuthState>((set) => ({
  admin: null,
  isLoading: true,
  setAdmin: (admin) => set({ admin }),
  setLoading: (isLoading) => set({ isLoading }),
}));
