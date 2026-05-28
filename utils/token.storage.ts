import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "auth_token";

export const tokenStorage = {
  async save(token: any) {
    await SecureStore.setItemAsync(TOKEN_KEY, JSON.stringify(token));
  },

  async get() {
    const value = await SecureStore.getItemAsync(TOKEN_KEY);
    return value ? JSON.parse(value) : null;
  },

  async delete() {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};
