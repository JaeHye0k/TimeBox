import { AppState } from './types';
import { STORAGE_KEYS } from './constants';

export function loadState(): AppState | null {
  if (typeof window === 'undefined') return null;
  try {
    const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
    const timeBlocks = localStorage.getItem(STORAGE_KEYS.TIME_BLOCKS);
    const currentStep = localStorage.getItem(STORAGE_KEYS.CURRENT_STEP);

    if (!tasks) return null;

    return {
      tasks: JSON.parse(tasks),
      timeBlocks: timeBlocks ? JSON.parse(timeBlocks) : [],
      currentStep: currentStep ? (JSON.parse(currentStep) as AppState['currentStep']) : 1,
    };
  } catch {
    return null;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.TIME_BLOCKS, JSON.stringify(state.timeBlocks));
    localStorage.setItem(STORAGE_KEYS.CURRENT_STEP, JSON.stringify(state.currentStep));
  } catch {
    // localStorage quota exceeded or unavailable
  }
}

export function clearState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.TASKS);
  localStorage.removeItem(STORAGE_KEYS.TIME_BLOCKS);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_STEP);
}
