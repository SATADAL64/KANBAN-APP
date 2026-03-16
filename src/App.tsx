import { useState, useRef, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { useLenis } from './hooks/useLenis';
import { useTheme } from './hooks/useTheme';
import { useKanbanStore } from './hooks/useKanbanStore';
import type { Task, Status } from './types';
import Hero from './components/Hero/Hero';
import Interstitial from './components/Hero/Interstitial';
import Board from './components/Board/Board';
import TaskModal from './components/Modals/TaskModal';
import DeleteConfirm from './components/Modals/DeleteConfirm';
import SearchBar from './components/UI/SearchBar';
import ThemeToggle from './components/UI/ThemeToggle';
import './App.css';

function App() {
  useLenis();
  const { theme, toggleTheme } = useTheme();
  const store = useKanbanStore();
  const boardRef = useRef<HTMLDivElement>(null);

  // Modal state
  const [isTaskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<Status>('todo');

  // Delete confirm state
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  const scrollToBoard = useCallback(() => {
    boardRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAddTask = useCallback((status?: Status) => {
    setEditingTask(null);
    setDefaultStatus(status || 'todo');
    setTaskModalOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  }, []);

  const handleDeleteRequest = useCallback((id: string) => {
    const task = store.tasks.find(t => t.id === id);
    if (task) setDeleteTarget(task);
  }, [store.tasks]);

  const handleSaveTask = useCallback(
    (title: string, description: string, priority: Task['priority'], dueDate: string) => {
      if (editingTask) {
        store.updateTask(editingTask.id, { title, description: description || undefined, priority, dueDate });
      } else {
        store.addTask(title, description, priority, dueDate);
      }
    },
    [editingTask, store]
  );

  const handleConfirmDelete = useCallback(() => {
    if (deleteTarget) {
      store.deleteTask(deleteTarget.id);
      setDeleteTarget(null);
    }
  }, [deleteTarget, store]);

  return (
    <div className="app">
      <div className="app__noise" />

      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      <Hero onScrollToBoard={scrollToBoard} />

      <Interstitial />

      <div ref={boardRef} className="app__board-section">
        <SearchBar
          searchQuery={store.searchQuery}
          onSearchChange={store.setSearchQuery}
          priorityFilter={store.priorityFilter}
          onPriorityChange={store.setPriorityFilter}
        />

        <Board
          getFilteredTasks={store.getFilteredTasks}
          moveTask={store.moveTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteRequest}
          onAddTask={handleAddTask}
        />
      </div>

      {/* Mobile FAB */}
      <button className="app__fab" onClick={() => handleAddTask()} aria-label="Add task">
        +
      </button>

      {/* Task Create / Edit Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSave={handleSaveTask}
        editingTask={editingTask}
        defaultStatus={defaultStatus}
      />

      {/* Delete Confirm Modal */}
      <DeleteConfirm
        isOpen={!!deleteTarget}
        taskTitle={deleteTarget?.title || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Analytics />
    </div>
  );
}

export default App;
