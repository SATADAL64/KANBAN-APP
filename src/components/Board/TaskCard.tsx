import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task, Priority } from '../../types';

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    overlay?: boolean;
}

const PRIORITY_COLORS: Record<Priority, string> = {
    low: 'var(--priority-low)',
    medium: 'var(--priority-medium)',
    high: 'var(--priority-high)',
};

function formatDueDate(dateStr: string): string {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(date);
}

function getDueDateStatus(dateStr: string): 'overdue' | 'today' | 'upcoming' | '' {
    if (!dateStr) return '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dateStr + 'T00:00:00');
    due.setHours(0, 0, 0, 0);
    const diff = due.getTime() - today.getTime();
    if (diff < 0) return 'overdue';
    if (diff === 0) return 'today';
    return 'upcoming';
}

const TaskCard = React.memo(function TaskCard({ task, onEdit, onDelete, overlay }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id, data: { task } });

    const style: React.CSSProperties = overlay
        ? {}
        : {
            transform: CSS.Transform.toString(transform),
            transition,
            opacity: isDragging ? 0.4 : 1,
        };

    const dueStatus = getDueDateStatus(task.dueDate);

    const className = [
        'task-card',
        isDragging && 'task-card--dragging',
        overlay && 'task-card--overlay',
        task.priority === 'high' && 'task-card--high',
        (dueStatus === 'overdue' || dueStatus === 'today') && 'task-card--urgent',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div ref={setNodeRef} style={style} className={className} {...attributes} {...listeners}>
            <div className="task-card__priority-bar" style={{ background: PRIORITY_COLORS[task.priority] }} />

            <div className="task-card__top-row">
                <span className="task-card__title">{task.title}</span>
                <div className="task-card__actions">
                    <button
                        className="task-card__action-btn"
                        onClick={(e) => { e.stopPropagation(); onEdit(task); }}
                        aria-label="Edit task"
                    >
                        ✏️
                    </button>
                    <button
                        className="task-card__action-btn task-card__action-btn--delete"
                        onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                        aria-label="Delete task"
                    >
                        🗑
                    </button>
                </div>
            </div>

            {task.description && (
                <p className="task-card__description">{task.description}</p>
            )}

            <div className="task-card__footer">
                <span className={`task-card__priority-badge task-card__priority-badge--${task.priority}`}>
                    <span
                        style={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            background: PRIORITY_COLORS[task.priority],
                            display: 'inline-block',
                        }}
                    />
                    {task.priority}
                </span>

                {task.dueDate && (
                    <span className={`task-card__due task-card__due--${dueStatus}`}>
                        📅 {dueStatus === 'overdue' ? 'Due date passed' : dueStatus === 'today' ? 'Due today' : formatDueDate(task.dueDate)}
                    </span>
                )}
            </div>
        </div>
    );
});

export default TaskCard;
