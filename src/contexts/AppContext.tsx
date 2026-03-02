'use client';

import { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { AppState, AppAction, Task } from '@/lib/types';
import { MAX_PRIORITY_COUNT } from '@/lib/constants';
import { loadState, saveState } from '@/lib/storage';

const initialState: AppState = {
  tasks: [],
  timeBlocks: [],
  currentStep: 1,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: action.payload.title,
        isPriority: false,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      };
      return { ...state, tasks: [...state.tasks, newTask] };
    }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, title: action.payload.title } : t
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload.id),
        timeBlocks: state.timeBlocks.filter((b) => b.taskId !== action.payload.id),
      };
    case 'TOGGLE_PRIORITY': {
      const target = state.tasks.find((t) => t.id === action.payload.id);
      if (!target) return state;
      const currentCount = state.tasks.filter((t) => t.isPriority).length;
      if (!target.isPriority && currentCount >= MAX_PRIORITY_COUNT) return state;
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, isPriority: !t.isPriority } : t
        ),
      };
    }
    case 'TOGGLE_TASK_COMPLETE':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, isCompleted: !t.isCompleted } : t
        ),
      };
    case 'ASSIGN_TIME_BLOCK': {
      const block = action.payload;
      const hasConflict = state.timeBlocks.some(
        (b) => b.startSlot < block.endSlot && b.endSlot > block.startSlot
      );
      if (hasConflict) return state;
      return { ...state, timeBlocks: [...state.timeBlocks, block] };
    }
    case 'UNASSIGN_TIME_BLOCK':
      return {
        ...state,
        timeBlocks: state.timeBlocks.filter((b) => b.id !== action.payload.id),
      };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload.step };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const initialized = useRef(false);

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      dispatch({ type: 'LOAD_STATE', payload: saved });
    }
    initialized.current = true;
  }, []);

  useEffect(() => {
    if (initialized.current) {
      saveState(state);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
