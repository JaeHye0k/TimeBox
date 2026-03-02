'use client';

import { useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { useTimeBlocks } from '@/hooks/useTimeBlocks';
import { TIME_CONFIG, TASK_COLORS } from '@/lib/constants';
import TimeSlot from './TimeSlot';

function slotToTime(slotIndex: number): string {
  const totalMinutes = (TIME_CONFIG.START_HOUR * 60) + (slotIndex * TIME_CONFIG.SLOT_MINUTES);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

export default function TimeTable() {
  const { priorityTasks, toggleComplete } = useTasks();
  const { timeBlocks, assignBlock, unassignBlock, getBlockBySlot } = useTimeBlocks();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const taskColorMap = new Map<string, string>();
  priorityTasks.forEach((t, i) => {
    taskColorMap.set(t.id, TASK_COLORS[i % TASK_COLORS.length]);
  });

  const handleSlotClick = (slotIndex: number) => {
    if (!selectedTaskId) return;
    assignBlock(selectedTaskId, slotIndex, slotIndex + 1);
  };

  const hours = [];
  for (let h = TIME_CONFIG.START_HOUR; h < TIME_CONFIG.END_HOUR; h++) {
    hours.push(h);
  }

  return (
    <div>
      {/* Task selector */}
      <div className="mb-4">
        <p className="text-sm text-gray-500 mb-2">배치할 태스크를 선택한 후, 시간표를 클릭하세요.</p>
        <div className="flex gap-2 flex-wrap">
          {priorityTasks.map((task, i) => {
            const color = TASK_COLORS[i % TASK_COLORS.length];
            const isSelected = selectedTaskId === task.id;
            return (
              <button
                key={task.id}
                onClick={() => setSelectedTaskId(isSelected ? null : task.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'text-white ring-2 ring-offset-2'
                    : 'text-white opacity-70 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: color,
                  '--tw-ring-color': color,
                } as React.CSSProperties}
              >
                {task.title}
              </button>
            );
          })}
        </div>
        {priorityTasks.length === 0 && (
          <p className="text-sm text-gray-400">우선순위 태스크가 없습니다. 이전 단계에서 선택해 주세요.</p>
        )}
      </div>

      {/* Time table */}
      <div className="overflow-auto border border-gray-200 rounded-lg">
        <table className="w-full border-collapse table-fixed">
          <thead>
            <tr className="bg-gray-50">
              <th className="w-16 text-xs text-gray-500 font-normal py-1 border border-gray-200">시간</th>
              <th className="text-xs text-gray-500 font-normal py-1 border border-gray-200">:00</th>
              <th className="text-xs text-gray-500 font-normal py-1 border border-gray-200">:30</th>
            </tr>
          </thead>
          <tbody>
            {hours.map((h) => {
              const slot1 = (h - TIME_CONFIG.START_HOUR) * 2;
              const slot2 = slot1 + 1;

              const renderSlot = (slotIndex: number) => {
                const block = getBlockBySlot(slotIndex);
                const task = block ? priorityTasks.find((t) => t.id === block.taskId) : undefined;
                const color = block ? taskColorMap.get(block.taskId) : undefined;
                const isFirstSlotOfBlock = block ? block.startSlot === slotIndex : false;
                const blockSpan = block ? block.endSlot - block.startSlot : 1;

                return (
                  <TimeSlot
                    key={slotIndex}
                    slotIndex={slotIndex}
                    block={block}
                    task={task}
                    color={color}
                    isFirstSlotOfBlock={isFirstSlotOfBlock}
                    blockSpan={blockSpan}
                    onSlotClick={handleSlotClick}
                    onToggleComplete={toggleComplete}
                    onRemoveBlock={unassignBlock}
                  />
                );
              };

              return (
                <tr key={h}>
                  <td className="text-xs text-gray-500 text-center py-0 border border-gray-200 bg-gray-50">
                    {slotToTime(slot1)}
                  </td>
                  {renderSlot(slot1)}
                  {renderSlot(slot2)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
