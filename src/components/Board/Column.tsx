import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { AnimatePresence, motion } from 'framer-motion';
import type { Task, Column as ColumnType } from '../../types';
import TaskCard from './TaskCard';

interface ColumnProps {
    column: ColumnType;
    tasks: Task[];
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    onAddTask: () => void;
}

const EMPTY_ICONS: Record<string, string> = {
    todo: '📋',
    inprogress: '⚡',
    done: '✅',
};

const Column = React.memo(function Column({ column, tasks, onEdit, onDelete, onAddTask }: ColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id: column.id });
    const taskIds = tasks.map(t => t.id);

    return (
        <div className={`column ${isOver ? 'column--over' : ''}`} ref={setNodeRef}>
            <div className="column__header">
                <div className="column__title-group">
                    <span className="column__title">{column.title}</span>
                    <span className="column__count">{tasks.length}</span>
                </div>
                <button className="column__add-btn" onClick={onAddTask}>
                    + Add
                </button>
            </div>

            <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
                <div className="column__tasks">
                    {tasks.length === 0 ? (
                        <div className="column__empty">
                            <span className="column__empty-icon">{EMPTY_ICONS[column.id] || '📋'}</span>
                            <span className="column__empty-text">No tasks yet</span>
                        </div>
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {tasks.map(task => (
                                <motion.div
                                    key={task.id}
                                    initial={{ opacity: 0, x: -30, scale: 0.95 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: 30, scale: 0.95 }}
                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                    layout
                                >
                                    <TaskCard
                                        task={task}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </SortableContext>
        </div>
    );
});

export default Column;
