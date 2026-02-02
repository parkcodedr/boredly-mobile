import { completeOnboarding } from "@/api/onboarding.api";
import { OnboardingPayload } from "@/types/onboarding";
import { useMutation } from "@tanstack/react-query";

export function useCompleteOnboarding() {
  return useMutation({
    mutationFn: (payload: OnboardingPayload) => completeOnboarding(payload),
  });
}
