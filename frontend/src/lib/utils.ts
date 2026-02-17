import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TaskStatus, Priority } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const statusColors: Record<TaskStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
  IN_PROGRESS: 'bg-blue-100 text-blue-800 border border-blue-200',
  COMPLETED: 'bg-green-100 text-green-800 border border-green-200',
};

export const priorityColors: Record<Priority, string> = {
  LOW: 'bg-gray-100 text-gray-700 border border-gray-200',
  MEDIUM: 'bg-orange-100 text-orange-800 border border-orange-200',
  HIGH: 'bg-red-100 text-red-800 border border-red-200',
};

export const statusLabels: Record<TaskStatus, string> = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
};

export const priorityLabels: Record<Priority, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
};

export function formatDate(date: string | Date | undefined | null): string {
  if (!date) return '—';
  try {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}

export function isOverdue(dueDate: string | undefined | null): boolean {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}
