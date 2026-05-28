export interface MessageSenderProfile {
  username: string | null;
  avatarUrl: string | null;
}



export interface ChatSessionResponse {
  hasActiveSession: boolean;
  session: ChatSession | null;
}

export interface ChatSession {
  id: string;
  requestId: string;
  startedAt: string;
  endedAt: string | null;
  isActive: boolean;

  request: {
    intent: "chat" | "listen" | "vent" | "vibe";
    message?: string | null;
    user: {
      profile: {
        username: string;
        avatarUrl: string | null;
      };
    };
  };

  participants: SessionParticipant[];
}

export interface SessionParticipant {
  id: string;
  sessionId: string;
  userId: string;
  joinedAt: string;
  leftAt: string | null;
  user: {
    profile: {
      userId: string;
      username: string;
      avatarUrl: string | null;
    };
  };
}


export interface SenderProfile {
  username: string;
  avatarUrl: string | null;
}

export interface MessageSender {
  id: string;
  profile: SenderProfile;
}

export interface ChatMessage {
  id: string;
  content: string;
  sessionId: string;
  senderId: string;
  createdAt: string;
  isSystem: boolean;
  sender: MessageSender;
}

export interface MessagesResponse {
  data: ChatMessage[];
  nextCursor: string | null;
}
