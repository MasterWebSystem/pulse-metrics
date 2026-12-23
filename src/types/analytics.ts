export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'completed' | 'pending';

export interface Transaction {
  id: string;
  title: string;
  client: string;
  category: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  date: string; 
}

export interface MonthlyMetric {
  month: string;
  income: number;
  expense: number;
}

