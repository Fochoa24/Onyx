import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { CheckSquare, Wallet, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
    const { user } = useAuth();
    const { tasks } = useTasks();

    const pendingTasks = tasks.filter(t => t.status !== 'done').length;

    // Get time of day for greeting
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';

    // Date formatting
    const today = new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="home-container"
            >
                {/* Header Section */}
                <motion.header variants={itemVariants} style={{ marginBottom: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)', textTransform: 'capitalize', marginBottom: '0.25rem' }}>
                        {today}
                    </p>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                        {greeting}, <br />
                        <span style={{ color: 'var(--primary)' }}>{user?.displayName || 'Usuario'}</span>
                    </h1>
                </motion.header>

                {/* Quick Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                    {/* Tasks Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        style={{
                            background: 'var(--bg-secondary)',
                            padding: '1.25rem',
                            borderRadius: '1.5rem',
                            border: '1px solid var(--border)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{
                            position: 'absolute', top: 0, right: 0, padding: '1rem',
                            color: 'var(--primary)', opacity: 0.1
                        }}>
                            <CheckSquare size={48} />
                        </div>

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                background: 'rgba(139, 92, 246, 0.1)',
                                width: '40px', height: '40px', borderRadius: '12px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1rem', color: 'var(--primary)'
                            }}>
                                <CheckSquare size={20} />
                            </div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{pendingTasks}</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Tareas pendientes</p>
                        </div>
                    </motion.div>

                    {/* Finance Card (Placeholder data) */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        style={{
                            background: 'var(--bg-secondary)',
                            padding: '1.25rem',
                            borderRadius: '1.5rem',
                            border: '1px solid var(--border)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{
                            position: 'absolute', top: 0, right: 0, padding: '1rem',
                            color: 'var(--accent)', opacity: 0.1
                        }}>
                            <Wallet size={48} />
                        </div>

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                background: 'rgba(236, 72, 153, 0.1)',
                                width: '40px', height: '40px', borderRadius: '12px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1rem', color: 'var(--accent)'
                            }}>
                                <TrendingUp size={20} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>$1,250</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Balance total</p>
                        </div>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div variants={itemVariants} style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: '600' }}>Acciones rápidas</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

                        <Link to="/tasks" style={{ textDecoration: 'none' }}>
                            <motion.div
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '1rem',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: '1rem',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.75rem',
                                        color: 'white'
                                    }}>
                                        <Plus size={20} />
                                    </div>
                                    <span style={{ fontWeight: '500' }}>Nueva Tarea</span>
                                </div>
                                <ArrowRight size={20} color="var(--text-muted)" />
                            </motion.div>
                        </Link>

                        <Link to="/finance" style={{ textDecoration: 'none' }}>
                            <motion.div
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '1rem',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: '1rem',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        background: 'var(--accent)', padding: '0.5rem', borderRadius: '0.75rem',
                                        color: 'white'
                                    }}>
                                        <Wallet size={20} />
                                    </div>
                                    <span style={{ fontWeight: '500' }}>Registrar Gasto</span>
                                </div>
                                <ArrowRight size={20} color="var(--text-muted)" />
                            </motion.div>
                        </Link>

                    </div>
                </motion.div>

                {/* Motivational Quote or Insight */}
                <motion.div
                    variants={itemVariants}
                    style={{
                        padding: '1.5rem',
                        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)',
                        borderRadius: '1.5rem',
                        border: '1px solid var(--border)',
                        textAlign: 'center'
                    }}
                >
                    <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        "La disciplina es el puente entre metas y logros."
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                        - Jim Rohn
                    </p>
                </motion.div>

            </motion.div>
        </div>
    );
}
