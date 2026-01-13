import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { TaskCard } from '../components/TaskCard';
import { Modal } from '../components/Modal';
import { CreateTaskForm } from '../components/CreateTaskForm';
import type { TaskPriority } from '../types/task';

export function TasksPage() {
    const { tasks, addTask } = useTasks();
    const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredTasks = tasks.filter(t => {
        if (filter === 'todo') return t.status !== 'done';
        if (filter === 'done') return t.status === 'done';
        return true;
    });

    const handleCreateTask = (title: string, description: string, priority: TaskPriority) => {
        addTask(title, description, priority);
        setIsModalOpen(false);
    };

    return (
        <div style={{ paddingBottom: '6rem' }}> {/* Padding for floating button */}

            {/* Header */}
            <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Mis Tareas</h1>
                <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-secondary)', padding: '4px', borderRadius: 'var(--radius-lg)' }}>
                    {(['all', 'todo', 'done'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                background: filter === f ? 'var(--bg-tertiary)' : 'transparent',
                                color: filter === f ? 'var(--text-primary)' : 'var(--text-muted)',
                                border: 'none',
                                padding: '0.25rem 0.75rem',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.875rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                textTransform: 'capitalize'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Task List */}
            <div className="task-list">
                <AnimatePresence mode="popLayout">
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map(task => (
                            <TaskCard key={task.id} task={task} />
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '4rem' }}
                        >
                            <p>No hay tareas en esta vista.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Floating Add Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsModalOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '7rem', // Adjusted to be above navbar
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    background: 'var(--primary)',
                    borderRadius: '50%',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 10px 25px -5px rgba(139, 92, 246, 0.5)',
                    cursor: 'pointer',
                    zIndex: 50
                }}
            >
                <Plus size={32} />
            </motion.button>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nueva Tarea">
                <CreateTaskForm onSubmit={handleCreateTask} onCancel={() => setIsModalOpen(false)} />
            </Modal>

        </div>
    );
}
