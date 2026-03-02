import { STORAGE_KEYS } from './constants';
import type { AppState, Task, TimeBlock, Step } from './types';

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable
  }
}

export function loadState(): AppState | null {
  if (typeof window === 'undefined') return null;
  try {
    const tasks = loadFromStorage<Task[]>(STORAGE_KEYS.TASKS, []);
    const timeBlocks = loadFromStorage<TimeBlock[]>(STORAGE_KEYS.TIME_BLOCKS, []);
    const currentStep = loadFromStorage<Step>(STORAGE_KEYS.CURRENT_STEP, 1);
    return { tasks, timeBlocks, currentStep };
  } catch {
    return null;
  }
}

export function saveState(state: AppState): void {
  saveToStorage(STORAGE_KEYS.TASKS, state.tasks);
  saveToStorage(STORAGE_KEYS.TIME_BLOCKS, state.timeBlocks);
  saveToStorage(STORAGE_KEYS.CURRENT_STEP, state.currentStep);
}

export function clearState(): void {
  if (typeof window === 'undefined') return;
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  } catch {
    // localStorage unavailable
  }
}
