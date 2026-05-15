import { create } from 'zustand';
import type {
  User,
  UserRole,
  ClientProfile,
  HandymanProfile,
} from '@fixitag/shared';

interface AuthState {
  user: User | null;
  clientProfile: ClientProfile | null;
  handymanProfile: HandymanProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  role: UserRole | null;

  setUser: (user: User | null) => void;
  setClientProfile: (profile: ClientProfile | null) => void;
  setHandymanProfile: (profile: HandymanProfile | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  clientProfile: null,
  handymanProfile: null,
  isLoading: true,
  isAuthenticated: false,
  role: null,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
      role: user?.role ?? null,
    }),

  setClientProfile: (profile) => set({ clientProfile: profile }),

  setHandymanProfile: (profile) => set({ handymanProfile: profile }),

  setLoading: (loading) => set({ isLoading: loading }),

  logout: () =>
    set({
      user: null,
      clientProfile: null,
      handymanProfile: null,
      isAuthenticated: false,
      role: null,
    }),
}));
