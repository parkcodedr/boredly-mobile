import {
  acceptJoinRequest,
  browBoredRequest,
  createBoredRequest,
  getMyActiveRequest,
  joinBoredRequest,
  rejectJoinRequest,
} from "@/api/requests.api";
import {
  AcceptJoinRequestPayload,
  CreateBoredRequestPayload,
} from "@/types/request";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCreateBoredRequest() {
  return useMutation({
    mutationFn: (payload: CreateBoredRequestPayload) =>
      createBoredRequest(payload),
  });
}

export function useMyRequest() {
  return useQuery({
    queryKey: ["my-request"],
    queryFn: getMyActiveRequest,
    staleTime: 10_000,
  });
}

export function useBrowseRequests() {
  return useQuery({
    queryKey: ["browse-requests"],
    queryFn: browBoredRequest,
    staleTime: 5_000,
  });
}

export function useAcceptJoinRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AcceptJoinRequestPayload) =>
      acceptJoinRequest(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-request"] });
      queryClient.invalidateQueries({ queryKey: ["browse-requests"] });
    },
  });
}

export function useRejectJoinRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AcceptJoinRequestPayload) =>
      rejectJoinRequest(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-request"] });
      queryClient.invalidateQueries({ queryKey: ["browse-requests"] });
    },
  });
}

export function useJoinBoredRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) => joinBoredRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-request"] });
      queryClient.invalidateQueries({ queryKey: ["browse-requests"] });
    },
  });
}
