'use client';

import { Task } from '@/lib/types';
import { useState } from 'react';

interface TaskItemProps {
  task: Task;
  onUpdate?: (id: string, title: string) => void;
  onDelete?: (id: string) => void;
  onTogglePriority?: (id: string) => void;
  onToggleComplete?: (id: string) => void;
  showPriority?: boolean;
  showComplete?: boolean;
  priorityDisabled?: boolean;
  color?: string;
}

export default function TaskItem({
  task,
  onUpdate,
  onDelete,
  onTogglePriority,
  onToggleComplete,
  showPriority = false,
  showComplete = false,
  priorityDisabled = false,
  color,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleSubmit = () => {
    const trimmed = editTitle.trim();
    if (trimmed && onUpdate) {
      onUpdate(task.id, trimmed);
    } else {
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white group"
      style={color ? { borderLeftColor: color, borderLeftWidth: '4px' } : undefined}
    >
      {showPriority && onTogglePriority && (
        <button
          onClick={() => onTogglePriority(task.id)}
          disabled={priorityDisabled && !task.isPriority}
          className={`flex-shrink-0 w-5 h-5 rounded-full border-2 transition-colors ${
            task.isPriority
              ? 'bg-blue-500 border-blue-500'
              : priorityDisabled
              ? 'border-gray-200 cursor-not-allowed'
              : 'border-gray-300 hover:border-blue-400'
          }`}
          title={task.isPriority ? '우선순위 해제' : '우선순위 선택'}
        >
          {task.isPriority && (
            <svg className="w-full h-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      )}

      {showComplete && onToggleComplete && (
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`flex-shrink-0 w-5 h-5 rounded border-2 transition-colors ${
            task.isCompleted
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {task.isCompleted && (
            <svg className="w-full h-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      )}

      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSubmit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSubmit();
            if (e.key === 'Escape') {
              setEditTitle(task.title);
              setIsEditing(false);
            }
          }}
          className="flex-1 px-1 py-0 border-b border-blue-400 outline-none text-sm"
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 text-sm cursor-pointer ${
            task.isCompleted ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
          onDoubleClick={() => {
            if (onUpdate) {
              setEditTitle(task.title);
              setIsEditing(true);
            }
          }}
        >
          {task.title}
        </span>
      )}

      {onDelete && (
        <button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity text-sm"
          title="삭제"
        >
          &times;
        </button>
      )}
    </div>
  );
}
