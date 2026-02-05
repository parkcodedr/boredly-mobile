export type Mood = "bored" | "lonely" | "relaxed" | "vibing";

export type RequestIntent = "chat" | "listen" | "vent" | "vibe";

export interface CreateBoredRequestPayload {
  intent: RequestIntent;
  message?: string;
  maxJoiners: number;
  expiresInMinutes: number;
}

export type RequestStatus = "ACTIVE" | "EXPIRED" | "ENDED";

export type ParticipantStatus = "PENDING" | "ACCEPTED" | "REJECTED";

export interface RequestParticipant {
  id: string;
  requestId: string;
  userId: string;
  status: ParticipantStatus;
  joinedAt: string;
}

export interface BoredRequest {
  id: string;
  userId: string;
  intent: "chat" | "listen" | "vent" | "vibe";
  message?: string;
  status: RequestStatus;
  maxJoiners: number;
  expiresAt: string;
  createdAt: string;
  participants: RequestParticipant[];
}

export interface AcceptJoinRequestPayload {
  requestId: string;
  participantUserId: string;
}
