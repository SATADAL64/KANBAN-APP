import { AnimatePresence, motion } from 'framer-motion';
import './Modal.css';

interface DeleteConfirmProps {
    isOpen: boolean;
    taskTitle: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function DeleteConfirm({ isOpen, taskTitle, onConfirm, onCancel }: DeleteConfirmProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onCancel}
                >
                    <motion.div
                        className="modal"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        onClick={e => e.stopPropagation()}
                    >
                        <h3 className="modal__title">Delete Task</h3>
                        <p className="modal__delete-msg">
                            Are you sure you want to delete "<strong>{taskTitle}</strong>"?
                            This action cannot be undone.
                        </p>
                        <div className="modal__actions">
                            <button className="modal__btn modal__btn--secondary" onClick={onCancel}>
                                Cancel
                            </button>
                            <button className="modal__btn modal__btn--danger" onClick={onConfirm}>
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
