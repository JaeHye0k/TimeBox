'use client';

import { useAppContext } from '@/contexts/AppContext';
import { TimeBlock } from '@/lib/types';

export function useTimeBlocks() {
  const { state, dispatch } = useAppContext();

  const timeBlocks = state.timeBlocks;

  const assignBlock = (taskId: string, startSlot: number, endSlot: number) => {
    const block: TimeBlock = {
      id: crypto.randomUUID(),
      taskId,
      startSlot,
      endSlot,
    };
    dispatch({ type: 'ASSIGN_TIME_BLOCK', payload: block });
  };

  const unassignBlock = (id: string) => {
    dispatch({ type: 'UNASSIGN_TIME_BLOCK', payload: { id } });
  };

  const getBlocksByTask = (taskId: string): TimeBlock[] => {
    return timeBlocks.filter((b) => b.taskId === taskId);
  };

  const getBlockBySlot = (slotIndex: number): TimeBlock | undefined => {
    return timeBlocks.find((b) => slotIndex >= b.startSlot && slotIndex < b.endSlot);
  };

  return { timeBlocks, assignBlock, unassignBlock, getBlocksByTask, getBlockBySlot };
}
