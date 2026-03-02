export const STORAGE_KEYS = {
  TASKS: 'timebox:tasks',
  TIME_BLOCKS: 'timebox:timeBlocks',
  CURRENT_STEP: 'timebox:currentStep',
} as const;

export const MAX_PRIORITY_COUNT = 3;

export const TIME_CONFIG = {
  START_HOUR: 6,
  END_HOUR: 24,
  SLOT_MINUTES: 30,
  TOTAL_SLOTS: 36,
} as const;

export const TASK_COLORS = ['#3B82F6', '#10B981', '#F59E0B'] as const;
