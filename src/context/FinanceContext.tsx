import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Transaction, TransactionType, FinanceSummary } from '../types/finance';
import type { CurrencyCode } from '../utils/currency';
import {
    collection,
    query,
    where,
    onSnapshot,
    addDoc,
    deleteDoc,
    doc,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

interface FinanceContextType {
    transactions: Transaction[];
    summary: FinanceSummary;
    currency: CurrencyCode;
    setCurrency: (currency: CurrencyCode) => void;
    addTransaction: (amount: number, description: string, type: TransactionType, category: string) => void;
    deleteTransaction: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [currency, setCurrency] = useState<CurrencyCode>('USD');
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [summary, setSummary] = useState<FinanceSummary>({
        totalBalance: 0,
        monthlyIncome: 0,
        monthlyExpenses: 0
    });

    // Subscribe to Transactions
    useEffect(() => {
        if (!user) {
            setTransactions([]);
            return;
        }

        const q = query(
            collection(db, 'transactions'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const txData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                date: doc.data().createdAt?.toDate() || new Date() // Handle Firestore timestamp
            })) as Transaction[];
            setTransactions(txData);
        }, (error) => {
            console.error("FinanceContext: Snapshot Error", error);
        });

        return () => unsubscribe();
    }, [user]);

    // Recalculate summary when transactions change
    useEffect(() => {
        const newSummary = transactions.reduce((acc, curr) => {
            const amount = Number(curr.amount); // Ensure number

            if (curr.type === 'income') {
                acc.monthlyIncome += amount;
                acc.totalBalance += amount;
            } else {
                acc.monthlyExpenses += amount;
                acc.totalBalance -= amount;
            }
            return acc;
        }, { totalBalance: 0, monthlyIncome: 0, monthlyExpenses: 0 });

        setSummary(newSummary);
    }, [transactions]);

    const addTransaction = async (amount: number, description: string, type: TransactionType, category: string) => {
        if (!user) return;

        try {
            await addDoc(collection(db, 'transactions'), {
                amount: Number(amount),
                description,
                type,
                category,
                createdAt: serverTimestamp(),
                userId: user.uid
            });
        } catch (error) {
            console.error("Error adding transaction: ", error);
        }
    };

    const deleteTransaction = async (id: string) => {
        try {
            await deleteDoc(doc(db, 'transactions', id));
        } catch (error) {
            console.error("Error deleting transaction: ", error);
        }
    };

    return (
        <FinanceContext.Provider value={{ transactions, summary, currency, setCurrency, addTransaction, deleteTransaction }}>
            {children}
        </FinanceContext.Provider>
    );
}

export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (!context) throw new Error('useFinance must be used within a FinanceProvider');
    return context;
};
