import { useAuthStore } from "@/stores/useAuthStore";
import { getEnv } from "@/utils/env";
import { getToken, saveToken } from "@/utils/token";
import axios from "axios";

const client = axios.create({
  baseURL: getEnv("API_URL"),
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: any) => void;
}[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token!);
  });
  failedQueue = [];
};

client.interceptors.request.use(async (config) => {
  const token = await getToken();

  if (token?.accessToken && token?.expiresAt) {
    const now = Date.now();
    const isExpired = token.expiresAt < now;

    if (!isExpired) {
      config.headers.Authorization = `Bearer ${token.accessToken}`;
    }
  }

  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    console.log({error});
    

    // Retry only once
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const token = await getToken();
      if (!token?.refreshToken) {
        await useAuthStore.getState().logout();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((newAccessToken) => {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return client(originalRequest);
        });
      }

      isRefreshing = true;

      try {
        const res = await axios.post(
          `${getEnv("API_URL")}/auth/refresh-token`,
          {
            refreshToken: token.refreshToken,
          }
        );

        const newToken = res?.data?.token;

        const expiresAt = Date.now() + newToken.expiresIn * 1000;

        await saveToken({
          accessToken: newToken.accessToken,
          refreshToken: newToken.refreshToken,
          expiresIn: newToken.expiresIn,
        });

        useAuthStore.getState().setToken({
          accessToken: newToken.accessToken,
          refreshToken: newToken.refreshToken,
          expiresIn: newToken.expiresIn,
        });

        processQueue(null, newToken.accessToken);

        originalRequest.headers.Authorization = `Bearer ${newToken.accessToken}`;
        return client(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        await useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default client;
