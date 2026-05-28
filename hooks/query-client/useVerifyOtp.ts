import { verifyOtp } from "@/api/auth.api";
import { VerifyOtpPayload } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

export function useVerifyOtp() {
  return useMutation({
    mutationFn: ({ email, otp }: VerifyOtpPayload) => verifyOtp(email, otp),
  });
}
