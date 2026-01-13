import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import type { Transaction } from '../types/finance';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currency';

interface TransactionCardProps {
    transaction: Transaction;
}

export function TransactionCard({ transaction }: TransactionCardProps) {
    const { deleteTransaction, currency } = useFinance();
    const isIncome = transaction.type === 'income';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="transaction-card"
            style={{
                background: 'rgba(255, 255, 255, 0.03)',
                borderBottom: '1px solid var(--border)',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'default',
                position: 'relative'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: isIncome ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isIncome ? '#22c55e' : '#ef4444'
                }}>
                    {isIncome ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                </div>
                <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{transaction.description}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{transaction.category}</span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: isIncome ? '#22c55e' : 'var(--text-primary)'
                }}>
                    {isIncome ? '+' : '-'} {formatCurrency(transaction.amount, currency)}
                </span>
                <button
                    onClick={() => deleteTransaction(transaction.id)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        opacity: 0.5,
                        padding: '4px'
                    }}
                    title="Eliminar"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </motion.div>
    );
}
