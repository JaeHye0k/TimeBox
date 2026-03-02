'use client';

import { useTasks } from '@/hooks/useTasks';
import { MAX_PRIORITY_COUNT } from '@/lib/constants';
import TaskItem from '@/components/common/TaskItem';

export default function PrioritySelector() {
  const { tasks, priorityCount, togglePriority } = useTasks();

  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8 text-sm">
        먼저 Brain Dump에서 할 일을 추가해 주세요.
      </p>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">
        오늘 가장 중요한 <strong>{MAX_PRIORITY_COUNT}가지</strong>를 선택하세요.{' '}
        <span className="text-blue-500 font-medium">
          ({priorityCount}/{MAX_PRIORITY_COUNT})
        </span>
      </p>
      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            showPriority
            onTogglePriority={togglePriority}
            priorityDisabled={priorityCount >= MAX_PRIORITY_COUNT}
          />
        ))}
      </div>
    </div>
  );
}
