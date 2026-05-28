import {
  AcceptJoinRequestPayload,
  BoredRequest,
  CreateBoredRequestPayload,
} from "@/types/request";
import client from "./client";

export async function createBoredRequest(payload: CreateBoredRequestPayload) {
  const { data } = await client.post("/bored-requests", payload);
  return data;
}

export async function getMyActiveRequest(): Promise<BoredRequest | null> {
  const { data } = await client.get("/bored-requests/me");
  return data?.request ?? null;
}

export async function browBoredRequest(): Promise<BoredRequest[] | null> {
  const { data } = await client.get("/bored-requests");
  return data ?? null;
}

export async function acceptJoinRequest(payload: AcceptJoinRequestPayload) {
  const { data } = await client.post("/bored-requests/approve", payload);
  return data;
}

export async function rejectJoinRequest(payload: AcceptJoinRequestPayload) {
  const { data } = await client.post("/bored-requests/reject", payload);
  return data;
}

export async function joinBoredRequest(requestId: string) {
  const { data } = await client.post(`/bored-requests/${requestId}/join`);
  return data;
}
