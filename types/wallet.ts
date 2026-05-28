export type WalletResponse = {
  balance: number;
  reserved: number;
  totalEarnings: number;
};

export type Transaction = {
  id: string;
  type: string;
  amount: number;
  date: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
};

export type TxnResponse = {
  page: number;
  totalPages: number;
  data: Transaction[];
};
