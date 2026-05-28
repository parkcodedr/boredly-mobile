import client from "@/api/client";
import { Task } from "@/types/task";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

type TaskApiResponse = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  tasks: Task[];
};

export const useTasks = (limit: number = 10) => {
  return useInfiniteQuery({
    queryKey: ["tasks", limit],
    queryFn: async ({ pageParam = 1 }) => {
      const { data } = await client.get<TaskApiResponse>(
        `/task/available?page=${pageParam}&limit=${limit}`
      );
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.page + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
  });
};

export function useClaimTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (campaignId: string) => {
      const res = await client.post(`/task/${campaignId}/submit`, {
        campaignId,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
}
