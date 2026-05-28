import { AddSocialAccountInput, SocialAccount } from "@/types/account";
import client from "./client";

export async function getSocialAccounts() {
  const { data } = await client.get<SocialAccount[]>("/social-accounts");
  return data;
}

export async function addSocialAccount(payload: AddSocialAccountInput) {
  const { data } = await client.post("/social-accounts", payload);
  return data;
}

export async function getSocialAuthUrl(platform: string) {
  const res = await client.get(
    `/social-auth/${platform}/auth-url?isMobile=true`
  );
  return res.data;
}
