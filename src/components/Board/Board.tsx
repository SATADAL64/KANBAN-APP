import { useState, useCallback } from 'react';
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    TouchSensor,
    useSensor,
    useSensors,
    closestCorners,
} from '@dnd-kit/core';
import type { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core';
import type { Task, Status } from '../../types';
import { COLUMNS } from '../../types';
import Column from './Column';
import TaskCard from './TaskCard';
import './Board.css';

interface BoardProps {
    getFilteredTasks: (status: Status) => Task[];
    moveTask: (id: string, newStatus: Status) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    onAddTask: (status?: Status) => void;
}

export default function Board({ getFilteredTasks, moveTask, onEdit, onDelete, onAddTask }: BoardProps) {
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 150,
                tolerance: 5,
            },
        })
    );

    const handleDragStart = useCallback((event: DragStartEvent) => {
        const task = event.active.data.current?.task as Task | undefined;
        if (task) setActiveTask(task);
    }, []);

    const handleDragOver = useCallback((event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeTask = active.data.current?.task as Task | undefined;
        if (!activeTask) return;

        // Determine target column
        const overTask = over.data.current?.task as Task | undefined;
        const targetStatus = overTask ? overTask.status : (over.id as Status);

        // Only move if status changed
        if (activeTask.status !== targetStatus && COLUMNS.some(c => c.id === targetStatus)) {
            moveTask(activeTask.id, targetStatus);
            activeTask.status = targetStatus;
        }
    }, [moveTask]);

    const handleDragEnd = useCallback((event: DragEndEvent) => {
        const { active, over } = event;
        setActiveTask(null);

        if (!over) return;

        const activeTask = active.data.current?.task as Task | undefined;
        if (!activeTask) return;

        const overTask = over.data.current?.task as Task | undefined;
        const targetStatus = overTask ? overTask.status : (over.id as Status);

        if (COLUMNS.some(c => c.id === targetStatus)) {
            moveTask(activeTask.id, targetStatus);
        }
    }, [moveTask]);

    return (
        <section className="board">
            <div className="board__header">
                <h2 className="board__title">Your Board</h2>
                <p className="board__subtitle">Drag tasks between columns to update their status</p>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className="board__columns">
                    {COLUMNS.map(column => (
                        <Column
                            key={column.id}
                            column={column}
                            tasks={getFilteredTasks(column.id)}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onAddTask={() => onAddTask(column.id)}
                        />
                    ))}
                </div>

                <DragOverlay dropAnimation={null}>
                    {activeTask ? (
                        <TaskCard
                            task={activeTask}
                            onEdit={() => { }}
                            onDelete={() => { }}
                            overlay
                        />
                    ) : null}
                </DragOverlay>
            </DndContext>
        </section>
    );
}
