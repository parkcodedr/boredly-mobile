import { LoginFormData, RegisterFormData, UserProfile } from "@/types/auth";
import client from "./client";

export async function registerUser(payload: RegisterFormData) {
  const response = await client.post("/auth/signup", payload);

  return response.data;
}

export async function loginUser(payload: LoginFormData) {
  const response = await client.post("/auth/signin", payload);

  return response.data;
}

export async function forgotPassword(email: string) {
  const { data } = await client.post("/auth/forgot-password-otp", { email });
  return data;
}

export async function getProfile(): Promise<UserProfile> {
  const { data } = await client.get("/user/me");
  return data;
}

export async function verifyOtp(email: string, otp: string) {
  const response = await client.post("/auth/verify-otp", { email, otp });
  return response.data;
}

export async function resetPassword(token: string, password: string) {
  const { data } = await client.post("/auth/reset-password", {
    token,
    password,
  });
  return data;
}
