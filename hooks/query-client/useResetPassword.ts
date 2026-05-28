import { resetPassword } from "@/api/auth.api";
import { ResetPasswordPayload } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

export function useResetPassword() {
  return useMutation({
    mutationFn: ({ token, password }: ResetPasswordPayload) =>
      resetPassword(token, password),
  });
}
