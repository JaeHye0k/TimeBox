'use client';

import { Task } from '@/lib/types';

interface TaskChipProps {
  task: Task;
  color: string;
  onToggleComplete?: (id: string) => void;
  onRemove?: () => void;
  spanSlots?: number;
}

export default function TaskChip({ task, color, onToggleComplete, onRemove, spanSlots = 1 }: TaskChipProps) {
  return (
    <div
      className="absolute inset-x-0 rounded px-1.5 py-0.5 text-white text-xs flex items-center gap-1 overflow-hidden"
      style={{
        backgroundColor: color,
        opacity: task.isCompleted ? 0.6 : 1,
        height: `${spanSlots * 100}%`,
        top: 0,
        zIndex: 10,
      }}
    >
      {onToggleComplete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(task.id);
          }}
          className={`flex-shrink-0 w-3.5 h-3.5 rounded-sm border border-white/50 ${
            task.isCompleted ? 'bg-white/30' : ''
          }`}
        >
          {task.isCompleted && (
            <svg className="w-full h-full" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      )}
      <span className={`truncate ${task.isCompleted ? 'line-through' : ''}`}>
        {task.title}
      </span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="flex-shrink-0 ml-auto text-white/70 hover:text-white"
        >
          &times;
        </button>
      )}
    </div>
  );
}
