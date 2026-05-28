
import { userStorage } from "@/utils/user.storage";
import { create } from "zustand";

export interface UserProfile {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions?: string[];
  accountId?: string;
  status?: string;
}

interface UserState {
  user: UserProfile | null;
  isHydrated: boolean;

  setUser: (user: UserProfile) => Promise<void>;
  clearUser: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isHydrated: false,

  setUser: async (user) => {
    await userStorage.save(user);
    set({ user });
  },

  clearUser: async () => {
    await userStorage.delete();
    set({ user: null });
  },

  hydrate: async () => {
    try {
      const user = await userStorage.get();
      set({ user, isHydrated: true });
    } catch {
      set({ isHydrated: true });
    }
  },
}));
