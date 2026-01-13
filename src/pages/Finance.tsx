import { motion } from 'framer-motion';
import { Plus, Minus, Wallet, Globe } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { TransactionCard } from '../components/TransactionCard';
import { formatCurrency, currencies, type CurrencyCode } from '../utils/currency';

export function FinancePage() {
    const { transactions, summary, addTransaction, currency, setCurrency } = useFinance();

    const handleAddTransaction = (type: 'income' | 'expense') => {
        // Temporary Mock Interaction
        const desc = prompt('Descripción del movimiento:');
        if (!desc) return;
        const amountStr = prompt('Monto:');
        if (!amountStr) return;
        const amount = parseFloat(amountStr);

        if (!isNaN(amount)) {
            addTransaction(amount, desc, type, 'General');
        }
    };

    return (
        <div style={{ paddingBottom: '6rem' }}>

            <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Wallet size={24} color="var(--primary)" />
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Billetera</h1>
                </div>

                {/* Currency Selector */}
                <div style={{ position: 'relative' }}>
                    <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                        style={{
                            appearance: 'none',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '0.5rem 2rem 0.5rem 2.5rem', // Left padding for icon
                            fontSize: '0.875rem',
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        {Object.entries(currencies).map(([code, { symbol }]) => (
                            <option key={code} value={code}>
                                {symbol} {code}
                            </option>
                        ))}
                    </select>
                    <Globe
                        size={14}
                        style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                    />
                </div>
            </div>

            {/* Balance Card - Premium Look */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{
                    background: 'linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary))',
                    borderRadius: '1.5rem',
                    padding: '2rem',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.5)',
                    marginBottom: '2rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Glow Effect */}
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-10%',
                    width: '200px',
                    height: '200px',
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 60%)',
                    pointerEvents: 'none'
                }} />

                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Balance Total</span>
                <h2 style={{ fontSize: '3rem', fontWeight: 800, margin: '0.5rem 0', color: 'white' }}>
                    {formatCurrency(summary.totalBalance, currency)}
                </h2>

                <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>
                    <div>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} /> Ingresos
                        </span>
                        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#22c55e' }}>+{formatCurrency(summary.monthlyIncome, currency)}</p>
                    </div>
                    <div>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444' }} /> Gastos
                        </span>
                        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ef4444' }}>-{formatCurrency(summary.monthlyExpenses, currency)}</p>
                    </div>
                </div>
            </motion.div>

            {/* Actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => handleAddTransaction('income')}
                    style={{
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        padding: '1rem',
                        borderRadius: '1rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.2s'
                    }}
                >
                    <Plus size={20} /> Ingreso
                </button>
                <button
                    onClick={() => handleAddTransaction('expense')}
                    style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        color: '#ef4444',
                        padding: '1rem',
                        borderRadius: '1rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.2s'
                    }}
                >
                    <Minus size={20} /> Gasto
                </button>
            </div>

            {/* History */}
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Movimientos Recientes</h3>
            <div className="transaction-list">
                {transactions.length > 0 ? (
                    transactions.map(tx => (
                        <TransactionCard key={tx.id} transaction={tx} />
                    ))
                ) : (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No hay movimientos aún.</p>
                )}
            </div>

        </div>
    );
}
