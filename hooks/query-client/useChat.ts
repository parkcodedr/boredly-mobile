import {
  getChatSession,
  getMessages,
  getMyActiveChatSession,
  sendMessage,
} from "@/api/chat.api";
import {
  ChatMessage,
  ChatSessionResponse,
  MessagesResponse,
} from "@/types/chat";

import {
  InfiniteData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export function useChatSession(sessionId: string) {
  return useQuery({
    queryKey: ["chat-session", sessionId],
    queryFn: () => getChatSession(sessionId),
  });
}

export function useChatMessages(sessionId: string) {
  return useInfiniteQuery<
    ChatMessage[],
    Error,
    InfiniteData<MessagesResponse>,
    ["chat-messages", string],
    string | undefined
  >({
    queryKey: ["chat-messages", sessionId],
    queryFn: ({ pageParam }) =>
      getMessages({
        sessionId,
        //limit: 50,
        cursor: pageParam,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.length > 0 ? lastPage[lastPage.length - 1].id : undefined,
    enabled: !!sessionId,
    staleTime: 3000,
    initialPageParam: undefined,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendMessage,
    retry: false,
    onSuccess: (_, { sessionId }) => {
      queryClient.invalidateQueries({ queryKey: ["chat-messages", sessionId] });
    },
  });
}

export function useMyActiveChatSession() {
  return useQuery<ChatSessionResponse>({
    queryKey: ["chat-session", "active"],
    queryFn: getMyActiveChatSession,
    staleTime: 5_000,
    refetchOnWindowFocus: true,
  });
}
