import { ChatMessage, ChatSession } from "@/types/chat";
import client from "./client";

export async function getChatSession(sessionId: string): Promise<ChatSession> {
  const { data } = await client.get(`/chat-sessions/${sessionId}`);
  return data;
}

interface FetchMessagesParams {
  sessionId: string;
  cursor?: string;
  limit?: number;
}

export async function getMessages({
  sessionId,
  cursor,
  limit = 50,
}: FetchMessagesParams): Promise<ChatMessage[]> {
  const { data } = await client.get(`/chat-messages/${sessionId}/messages`, {
    params: { cursor },
  });
  return data;
}

export async function sendMessage(payload: {
  sessionId: string;
  content: string;
}) {
  const { data } = await client.post(
    `/chat-messages/${payload.sessionId}/messages`,
    { content: payload.content, sessionId: payload.sessionId },
  );
  return data;
}

export async function getMyActiveChatSession() {
  const { data } = await client.get("/chat-sessions/me/active");
  return data;
}
