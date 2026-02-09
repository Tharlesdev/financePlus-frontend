export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  created_at: string;
  category_id?: string;
  category?: string;
}
