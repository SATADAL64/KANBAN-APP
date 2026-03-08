import type { Task } from '../types';

const STORAGE_KEY = 'kanban_pro_tasks_v1';

export function saveTasks(tasks: Task[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
        console.error('Failed to save tasks:', e);
    }
}

export function loadTasks(): Task[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) as Task[];
    } catch (e) {
        console.error('Failed to load tasks:', e);
        return [];
    }
}
