import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckSquare, Wallet, Calendar } from 'lucide-react';

const navItems = [
    { path: '/', label: 'Inicio', icon: LayoutDashboard },
    { path: '/tasks', label: 'Tareas', icon: CheckSquare },
    { path: '/finance', label: 'Finanzas', icon: Wallet },
    { path: '/calendar', label: 'Agenda', icon: Calendar },
];

export function Navbar() {
    const location = useLocation();

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="navbar"
            style={{
                position: 'fixed',
                bottom: '2rem', // Moved to bottom
                left: '38%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '400px', // Smaller width looks better at bottom
                background: 'rgba(24, 24, 27, 0.8)', // Slightly more opaque
                backdropFilter: 'blur(16px)', // Higher blur
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--radius-full)',
                padding: '0.75rem 1.5rem',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            }}
        >
            {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;

                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '0.5rem',
                            color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                            transition: 'color 0.3s ease',
                            textDecoration: 'none'
                        }}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="nav-pill"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'rgba(139, 92, 246, 0.15)', // Primary with low opacity
                                    borderRadius: 'var(--radius-full)',
                                }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                        )}
                        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    </Link>
                );
            })}
        </motion.nav>
    );
}
