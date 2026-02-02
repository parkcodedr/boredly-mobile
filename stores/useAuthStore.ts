import { TokenType } from "@/types/auth";
import { deleteToken, getToken, saveToken } from "@/utils/token";
import { create } from "zustand";

interface AuthState {
  token: TokenType | null;
  refreshToken: string | null;
  expiresAt: number | null;
  isAuthenticated: boolean;
  setToken: (data: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }) => void;
  logout: () => void;
  loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  refreshToken: null,
  expiresAt: null,
  isAuthenticated: false,

  setToken: ({ accessToken, refreshToken, expiresIn }) => {
    const expiresAt = Date.now() + expiresIn * 1000;
    const token = { accessToken, refreshToken, expiresAt };
    saveToken({ accessToken, refreshToken, expiresIn });
    set({
      token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    deleteToken();
    set({
      token: null,
      refreshToken: null,
      expiresAt: null,
      isAuthenticated: false,
    });
  },

  loadToken: async () => {
    const token = await getToken();

    if (token && token.accessToken && Date.now() < token.expiresAt) {
      set({
        token,
        isAuthenticated: true,
      });
    } else {
      set({
        token: null,
        isAuthenticated: false,
      });
      deleteToken();
    }
  },
}));
