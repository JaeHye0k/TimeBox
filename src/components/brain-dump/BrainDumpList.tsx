'use client';

import { useTasks } from '@/hooks/useTasks';
import TaskItem from '@/components/common/TaskItem';

export default function BrainDumpList() {
  const { tasks, updateTask, deleteTask } = useTasks();

  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8 text-sm">
        아직 할 일이 없습니다. 위에서 추가해 보세요.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      ))}
    </div>
  );
}
