import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Task, Priority, Status } from '../../types';
import './Modal.css';

interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (title: string, description: string, priority: Priority, dueDate: string) => void;
    editingTask?: Task | null;
    defaultStatus?: Status;
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

function getTodayISO(): string {
    return new Date().toISOString().split('T')[0];
}

export default function TaskModal({ isOpen, onClose, onSave, editingTask }: TaskModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    const [dueDate, setDueDate] = useState('');
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            if (editingTask) {
                setTitle(editingTask.title);
                setDescription(editingTask.description || '');
                setPriority(editingTask.priority);
                setDueDate(editingTask.dueDate || '');
            } else {
                setTitle('');
                setDescription('');
                setPriority('medium');
                setDueDate(getTodayISO());
            }
            setError('');
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen, editingTask]);

    const handleSubmit = () => {
        const trimmed = title.trim();
        if (!trimmed) {
            setError('Title is required');
            inputRef.current?.focus();
            return;
        }
        onSave(trimmed, description.trim(), priority, dueDate);
        onClose();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
        if (e.key === 'Escape') {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e: React.MouseEvent) => e.stopPropagation()}
                        onKeyDown={handleKeyDown}
                    >
                        <h3 className="modal__title">
                            {editingTask ? 'Edit Task' : 'New Task'}
                        </h3>

                        <div className="modal__field">
                            <label className="modal__label">Title</label>
                            <input
                                ref={inputRef}
                                className="modal__input"
                                type="text"
                                placeholder="What needs to be done?"
                                value={title}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setTitle(e.target.value); setError(''); }}
                            />
                            {error && <div className="modal__error">{error}</div>}
                        </div>

                        <div className="modal__field">
                            <label className="modal__label">Description</label>
                            <textarea
                                className="modal__textarea"
                                placeholder="Optional details…"
                                value={description}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="modal__field-row">
                            <div className="modal__field modal__field--half">
                                <label className="modal__label">Priority</label>
                                <div className="modal__priority-group">
                                    {PRIORITIES.map(p => (
                                        <button
                                            key={p}
                                            className={`modal__priority-btn modal__priority-btn--${p} ${
                                                priority === p ? 'modal__priority-btn--active' : ''
                                            }`}
                                            onClick={() => setPriority(p)}
                                            type="button"
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="modal__field modal__field--half">
                                <label className="modal__label">Due Date</label>
                                <input
                                    className="modal__input modal__input--date"
                                    type="date"
                                    value={dueDate}
                                    min={getTodayISO()}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDueDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="modal__actions">
                            <button className="modal__btn modal__btn--secondary" onClick={onClose}>
                                Cancel
                            </button>
                            <button className="modal__btn modal__btn--primary" onClick={handleSubmit}>
                                {editingTask ? 'Save Changes' : 'Create Task'}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
