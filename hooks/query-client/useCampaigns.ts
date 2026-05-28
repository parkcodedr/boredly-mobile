import { createCampaign } from "@/api/campaign.api";
import client from "@/api/client";
import { Campaign, CreateCampaignFormData } from "@/types/campaign";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

type CampaignApiResponse = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  campaigns: Campaign[];
};

type CampaignFilters = {
  socialType?: string;
  taskType?: string;
  status?: string;
};

export const useCampaigns = (
  filters: CampaignFilters = {},
  limit: number = 10
) => {
  return useInfiniteQuery({
    queryKey: ["campaigns", filters, limit],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams({
        page: pageParam.toString(),
        limit: limit.toString(),
        ...(filters.socialType && { socialType: filters.socialType }),
        ...(filters.taskType && { taskType: filters.taskType }),
        ...(filters.status && { status: filters.status }),
      });

      const { data } = await client.get<CampaignApiResponse>(
        `/campaigns?${params}`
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

export function useCreateCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateCampaignFormData) => createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["campaigns"],
      });
    },
  });
}
