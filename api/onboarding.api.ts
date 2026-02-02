import { OnboardingPayload } from "@/types/onboarding";
import client from "./client";

export async function completeOnboarding(payload: OnboardingPayload) {
  const { data } = await client.patch("/onboarding/basic", payload);
  return data;
}
