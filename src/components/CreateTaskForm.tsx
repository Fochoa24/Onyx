import { useState } from 'react';
import type { TaskPriority } from '../types/task';

interface CreateTaskFormProps {
    onSubmit: (title: string, description: string, priority: TaskPriority) => void;
    onCancel: () => void;
}

export function CreateTaskForm({ onSubmit, onCancel }: CreateTaskFormProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<TaskPriority>('medium');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onSubmit(title, description, priority);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Title Input */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Título</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej: Comprar leche"
                    autoFocus
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        fontSize: '1rem',
                        outline: 'none'
                    }}
                />
            </div>

            {/* Description Input */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Descripción (Opcional)</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detalles adicionales..."
                    rows={3}
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        fontSize: '0.875rem',
                        outline: 'none',
                        resize: 'none',
                        fontFamily: 'inherit'
                    }}
                />
            </div>

            {/* Priority Selector */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Prioridad</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {(['low', 'medium', 'high'] as const).map((p) => (
                        <button
                            key={p}
                            type="button"
                            onClick={() => setPriority(p)}
                            style={{
                                flex: 1,
                                padding: '0.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: priority === p ? `1px solid var(--${p === 'high' ? 'accent' : 'primary'})` : '1px solid var(--border)',
                                background: priority === p ? `rgba(139, 92, 246, 0.1)` : 'transparent',
                                color: priority === p ? 'var(--text-primary)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                textTransform: 'capitalize',
                                fontSize: '0.875rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            {p === 'low' ? 'Baja' : p === 'medium' ? 'Media' : 'Alta'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        flex: 1,
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border)',
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        cursor: 'pointer'
                    }}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={!title.trim()}
                    style={{
                        flex: 1,
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        background: 'var(--primary)',
                        color: 'white',
                        fontWeight: 500,
                        cursor: title.trim() ? 'pointer' : 'not-allowed',
                        opacity: title.trim() ? 1 : 0.5
                    }}
                >
                    Crear Tarea
                </button>
            </div>

        </form>
    );
}
