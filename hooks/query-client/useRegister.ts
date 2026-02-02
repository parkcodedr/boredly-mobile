
import { registerUser } from "@/api/auth.api";
import { RegisterFormData } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterFormData) => registerUser(data),
  });
}
