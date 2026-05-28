"use client";

import { ChatEvents } from "@/constants/chat";
import { getSocket } from "@/lib/socket";
import { ChatMessage, MessagesResponse } from "@/types/chat";
import { getToken } from "@/utils/token";
import { useQueryClient, InfiniteData } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Socket } from "socket.io-client";

let socket: Socket | null = null;

export function useChatSocket(sessionId?: string) {
  const queryClient = useQueryClient();
  const [socketInstance, setSocketInstance] = useState<Socket | null>(null);

  useEffect(() => {
    let mounted = true;

    getToken().then((authToken) => {
      if (!mounted || !authToken?.accessToken) return;

      const s = getSocket(authToken.accessToken);
      if (mounted) setSocketInstance(s);
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!sessionId || !socketInstance) return;

    socketInstance.emit(ChatEvents.JOIN, sessionId);

    const handleNewMessage = (newMessage: ChatMessage) => {
      queryClient.setQueryData<InfiniteData<MessagesResponse>>(
        ["chat-messages", sessionId],
        (oldData) => {
          if (!oldData) {
            // If no data exists yet, create initial structure
            return {
              pages: [{
                data: [newMessage],
                nextCursor: null
              }],
              pageParams: [undefined]
            };
          }

          // Add the new message to the first page (most recent)
          const updatedPages = oldData.pages.map((page, index) => {
            if (index === 0) {
              return {
                ...page,
                data: [newMessage, ...page.data]
              };
            }
            return page;
          });

          return {
            ...oldData,
            pages: updatedPages
          };
        }
      );
    };

    socketInstance.on(ChatEvents.MESSAGE, handleNewMessage);

    return () => {
      socketInstance.emit(ChatEvents.LEAVE, sessionId);
      socketInstance.off(ChatEvents.MESSAGE, handleNewMessage);
    };
  }, [sessionId, socketInstance, queryClient]);

  return { socket: socketInstance };
}