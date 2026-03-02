import { TIME_CONFIG } from './constants';

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function slotToTime(slot: number): string {
  const totalMinutes = TIME_CONFIG.START_HOUR * 60 + slot * TIME_CONFIG.SLOT_MINUTES;
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  return formatTime(hour, minute);
}
