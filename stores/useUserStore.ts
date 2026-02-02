import { UserProfile } from "@/types/auth";
import { create } from "zustand";



type UserState = {
  user: UserProfile | null;
  setUser: (profile: UserProfile) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (profile) => set({ user: profile }),
  clearUser: () => set({ user: null }),
}));
