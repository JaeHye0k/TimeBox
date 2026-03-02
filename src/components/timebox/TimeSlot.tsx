'use client';

import { Task, TimeBlock } from '@/lib/types';
import TaskChip from './TaskChip';

interface TimeSlotProps {
  slotIndex: number;
  block?: TimeBlock;
  task?: Task;
  color?: string;
  isFirstSlotOfBlock?: boolean;
  blockSpan?: number;
  onSlotClick: (slotIndex: number) => void;
  onToggleComplete?: (id: string) => void;
  onRemoveBlock?: (blockId: string) => void;
}

export default function TimeSlot({
  slotIndex,
  block,
  task,
  color,
  isFirstSlotOfBlock = false,
  blockSpan = 1,
  onSlotClick,
  onToggleComplete,
  onRemoveBlock,
}: TimeSlotProps) {
  const hasBlock = !!block;

  return (
    <td
      className={`relative border border-gray-200 h-8 cursor-pointer transition-colors ${
        hasBlock ? '' : 'hover:bg-blue-50'
      }`}
      onClick={() => {
        if (!hasBlock) onSlotClick(slotIndex);
      }}
    >
      {isFirstSlotOfBlock && task && color && block && (
        <TaskChip
          task={task}
          color={color}
          spanSlots={blockSpan}
          onToggleComplete={onToggleComplete}
          onRemove={() => onRemoveBlock?.(block.id)}
        />
      )}
    </td>
  );
}
