'use client';

import { Task } from '@/types';
import { CheckCircle2, Clock, ListTodo, AlertCircle } from 'lucide-react';

interface StatsBarProps {
  tasks: Task[];
  total: number;
}

export default function StatsBar({ tasks, total }: StatsBarProps) {
  const completed = tasks.filter(t => t.status === 'COMPLETED').length;
  const inProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length;
  const pending = tasks.filter(t => t.status === 'PENDING').length;
  const overdue = tasks.filter(t => {
    if (!t.dueDate || t.status === 'COMPLETED') return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  const stats = [
    { label: 'Total', value: total, icon: ListTodo, color: 'text-gray-600 bg-gray-100' },
    { label: 'Pending', value: pending, icon: Clock, color: 'text-yellow-700 bg-yellow-100' },
    { label: 'In Progress', value: inProgress, icon: AlertCircle, color: 'text-blue-700 bg-blue-100' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-green-700 bg-green-100' },
  ];

  if (overdue > 0) {
    stats.push({ label: 'Overdue', value: overdue, icon: AlertCircle, color: 'text-red-700 bg-red-100' });
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.slice(0, 4).map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="card p-4 flex items-center gap-3">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
