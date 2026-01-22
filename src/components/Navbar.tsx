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
                bottom: 0,
                left: 0,
                right: 0,
                width: '100%',
                maxWidth: '100vw',
                background: 'rgba(9, 9, 11, 0.85)', // Darker background for contrast
                backdropFilter: 'blur(20px)',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)', // Only top border
                borderBottom: 'none',
                borderLeft: 'none',
                borderRight: 'none',
                borderRadius: '0', // No radius for bottom bar
                padding: '0.75rem 1.5rem calc(0.75rem + env(safe-area-inset-bottom)) 1.5rem', // Safe area for iOS
                zIndex: 100,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.4)', // Shadow upwards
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
