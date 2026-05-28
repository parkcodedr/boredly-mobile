import {
  addSocialAccount,
  getSocialAccounts,
  getSocialAuthUrl,
} from "@/api/settings.api";
import { AddSocialAccountInput } from "@/types/account";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useSocialAccounts() {
  return useQuery({
    queryKey: ["social-accounts"],
    queryFn: getSocialAccounts,
  });
}

export function useAddSocialAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AddSocialAccountInput) => addSocialAccount(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["social-accounts"] });
    },
  });
}

export function useSocialAuthUrl() {
  return useMutation({
    mutationFn: (platform: string) => getSocialAuthUrl(platform),
  });
}
