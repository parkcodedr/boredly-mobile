import client from "./client";

export async function fundWallet(amount: number) {
  const { data } = await client.post("/wallet/deposit", { amount });
  return data; 
}
