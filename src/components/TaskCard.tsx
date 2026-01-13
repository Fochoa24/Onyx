import { motion } from 'framer-motion';
import { Check, Trash2, Clock, AlertCircle } from 'lucide-react';
import type { Task } from '../types/task';
import { useTasks } from '../context/TaskContext';

interface TaskCardProps {
    task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
    const { toggleTaskStatus, deleteTask } = useTasks();

    const isDone = task.status === 'done';
    const priorityColor =
        task.priority === 'high' ? 'var(--accent)' :
            task.priority === 'medium' ? 'var(--primary)' :
                'var(--text-muted)';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            className="task-card"
            style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1rem',
                marginBottom: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Priority Indicator Line */}
            <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '4px',
                background: priorityColor,
                opacity: isDone ? 0.3 : 1
            }} />

            {/* Checkbox */}
            <button
                onClick={() => toggleTaskStatus(task.id)}
                style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    border: isDone ? `2px solid var(--primary)` : '2px solid var(--text-muted)',
                    background: isDone ? 'var(--primary)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'all 0.2s ease'
                }}
            >
                {isDone && <Check size={16} color="white" strokeWidth={3} />}
            </button>

            {/* Content */}
            <div style={{ flex: 1, opacity: isDone ? 0.5 : 1, textDecoration: isDone ? 'line-through' : 'none' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{task.title}</h3>
                {task.description && (
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {task.description}
                    </p>
                )}
            </div>

            {/* Actions / Meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {task.priority === 'high' && !isDone && (
                    <div title="High Priority" style={{ color: 'var(--accent)' }}>
                        <AlertCircle size={16} />
                    </div>
                )}
                <button
                    onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                        opacity: 0.5,
                    }}
                    onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseOut={(e) => e.currentTarget.style.opacity = '0.5'}
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.div>
    );
}
