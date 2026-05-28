import client from "@/api/client";
import { fundWallet } from "@/api/wallet.api";
import { TxnResponse, WalletResponse } from "@/types/wallet";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const useWallet = () =>
  useQuery<WalletResponse>({
    queryKey: ["wallet"],
    queryFn: () => client.get("/wallet").then((res) => res.data),
  });

export const useTransactions = () =>
  useInfiniteQuery<TxnResponse>({
    queryKey: ["transactions"],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await client.get<TxnResponse>(
        `/wallet/transactions?page=${pageParam}&limit=10`
      );
      return res.data;
    },
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
  });

export function useFundWallet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (amount: number) => fundWallet(amount),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wallet"] });

      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}
