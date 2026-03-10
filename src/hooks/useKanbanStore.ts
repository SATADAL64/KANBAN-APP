import { useState, useEffect, useCallback } from 'react';
import type { Task, Priority, Status } from '../types';
import { saveTasks, loadTasks } from '../lib/storage';
import { v4 as uuidv4 } from 'uuid';

const PRIORITY_ORDER: Record<Priority, number> = {
    high: 1,
    medium: 2,
    low: 3,
};

function sortByPriority(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
}

export function useKanbanStore() {
    const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
    const [searchQuery, setSearchQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');

    // Auto-save on every change
    useEffect(() => {
        saveTasks(tasks);
    }, [tasks]);

    const addTask = useCallback((title: string, description: string, priority: Priority, dueDate: string) => {
        const newTask: Task = {
            id: uuidv4(),
            title: title.trim(),
            description: description.trim() || undefined,
            status: 'todo',
            priority,
            dueDate,
            createdAt: Date.now(),
        };
        setTasks(prev => [newTask, ...prev]);
    }, []);

    const updateTask = useCallback((id: string, updates: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>>) => {
        setTasks(prev =>
            prev.map(t => (t.id === id ? { ...t, ...updates } : t))
        );
    }, []);

    const deleteTask = useCallback((id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    }, []);

    const moveTask = useCallback((id: string, newStatus: Status) => {
        setTasks(prev =>
            prev.map(t => (t.id === id ? { ...t, status: newStatus } : t))
        );
    }, []);

    const getFilteredTasks = useCallback(
        (status: Status) => {
            const filtered = tasks.filter(t => {
                if (t.status !== status) return false;
                if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
                if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
                return true;
            });
            return sortByPriority(filtered);
        },
        [tasks, searchQuery, priorityFilter]
    );

    return {
        tasks,
        setTasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        getFilteredTasks,
        searchQuery,
        setSearchQuery,
        priorityFilter,
        setPriorityFilter,
    };
}
