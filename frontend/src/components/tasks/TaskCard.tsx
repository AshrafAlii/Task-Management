'use client';

import { Task } from '@/types';
import {
  statusColors, statusLabels, priorityColors, priorityLabels,
  formatDate, isOverdue, cn,
} from '@/lib/utils';
import { Pencil, Trash2, CheckCircle2, Circle, Calendar, Flag } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const overdue = isOverdue(task.dueDate) && task.status !== 'COMPLETED';

  return (
    <div
      className={cn(
        'card p-4 hover:shadow-md transition-all duration-200 group',
        task.status === 'COMPLETED' && 'opacity-75'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Toggle button */}
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 flex-shrink-0 text-gray-400 hover:text-primary-600 transition-colors"
          title={task.status === 'COMPLETED' ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.status === 'COMPLETED' ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                'text-sm font-medium text-gray-900 leading-snug',
                task.status === 'COMPLETED' && 'line-through text-gray-400'
              )}
            >
              {task.title}
            </h3>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 rounded-md text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                title="Edit task"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(task)}
                className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
          )}

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            <span className={cn('badge', statusColors[task.status])}>
              {statusLabels[task.status]}
            </span>
            <span className={cn('badge', priorityColors[task.priority])}>
              <Flag className="w-3 h-3 mr-1" />
              {priorityLabels[task.priority]}
            </span>
            {task.dueDate && (
              <span className={cn(
                'badge',
                overdue
                  ? 'bg-red-100 text-red-800 border border-red-200'
                  : 'bg-gray-100 text-gray-600 border border-gray-200'
              )}>
                <Calendar className="w-3 h-3 mr-1" />
                {overdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
