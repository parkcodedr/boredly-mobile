import { loginUser } from "@/api/auth.api";
import { LoginFormData } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginFormData) => loginUser(data),
  });
}
