

import { CreateCampaignFormData } from "@/types/campaign";
import client from "./client";

export async function createCampaign(data: CreateCampaignFormData) {
  const res = await client.post("/campaigns", data);
  return res.data;
}
