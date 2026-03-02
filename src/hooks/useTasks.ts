'use client';

import { useAppContext } from '@/contexts/AppContext';

export function useTasks() {
  const { state, dispatch } = useAppContext();

  const tasks = state.tasks;
  const priorityTasks = tasks.filter((t) => t.isPriority);
  const priorityCount = priorityTasks.length;

  const addTask = (title: string) => {
    if (!title.trim()) return;
    dispatch({ type: 'ADD_TASK', payload: { title: title.trim() } });
  };

  const updateTask = (id: string, title: string) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, title } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: { id } });
  };

  const togglePriority = (id: string) => {
    dispatch({ type: 'TOGGLE_PRIORITY', payload: { id } });
  };

  const toggleComplete = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK_COMPLETE', payload: { id } });
  };

  return { tasks, priorityTasks, priorityCount, addTask, updateTask, deleteTask, togglePriority, toggleComplete };
}
