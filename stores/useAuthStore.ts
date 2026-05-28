import { tokenStorage } from "@/utils/token.storage";
import { create } from "zustand";


type TokenPayload = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
};

interface AuthState {
  token: TokenPayload | null;
  isAuthenticated: boolean;
  isHydrated: boolean;

  setToken: (data: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }) => Promise<void>;

  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isAuthenticated: false,
  isHydrated: false,

  setToken: async ({ accessToken, refreshToken, expiresIn }) => {
    const token = {
      accessToken,
      refreshToken,
      expiresAt: Date.now() + expiresIn * 1000,
    };

    await tokenStorage.save(token);

    set({
      token,
      isAuthenticated: true,
    });
  },

  logout: async () => {
    await tokenStorage.delete();

    set({
      token: null,
      isAuthenticated: false,
    });
  },

  hydrate: async () => {
    try {
      const token = await tokenStorage.get();

      if (!token) {
        set({ isHydrated: true });
        return;
      }

      if (Date.now() > token.expiresAt) {
        await tokenStorage.delete();
        set({ token: null, isAuthenticated: false, isHydrated: true });
        return;
      }

      set({
        token,
        isAuthenticated: true,
        isHydrated: true,
      });
    } catch {
      set({ isHydrated: true });
    }
  },
}));
