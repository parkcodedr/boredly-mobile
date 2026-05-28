import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "auth_token";

export const saveToken = async ({
  accessToken,
  refreshToken,
  expiresIn,
}: {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}) => {
  const expiresAt = Date.now() + expiresIn * 1000;
  await SecureStore.setItemAsync(
    TOKEN_KEY,
    JSON.stringify({ accessToken, refreshToken, expiresAt })
  );
};

export async function getToken() {
  const raw = await SecureStore.getItemAsync(TOKEN_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function deleteToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}
