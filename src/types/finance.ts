export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: string;
    amount: number;
    description: string;
    type: TransactionType;
    category: string;
    date: Date;
    userId: string;
}

export interface FinanceSummary {
    totalBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
}
