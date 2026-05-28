import * as SecureStore from "expo-secure-store";

const USER_KEY = "user_profile";

export const userStorage = {
  async save(user: any) {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
  },

  async get() {
    const value = await SecureStore.getItemAsync(USER_KEY);
    return value ? JSON.parse(value) : null;
  },

  async delete() {
    await SecureStore.deleteItemAsync(USER_KEY);
  },
};
