'use client';

import { TaskFilters, TaskStatus, Priority } from '@/types';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useRef } from 'react';

interface TaskFiltersBarProps {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
}

export default function TaskFiltersBar({ filters, onChange }: TaskFiltersBarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  const hasFilters = filters.status || filters.priority || filters.search;

  const clearFilters = () => {
    onChange({ ...filters, status: '', priority: '', search: '', page: 1 });
    if (searchRef.current) searchRef.current.value = '';
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          ref={searchRef}
          type="text"
          placeholder="Search tasks..."
          defaultValue={filters.search}
          onChange={e => onChange({ ...filters, search: e.target.value, page: 1 })}
          className="input pl-9"
        />
      </div>

      <div className="flex gap-2 items-center">
        <SlidersHorizontal className="w-4 h-4 text-gray-400 flex-shrink-0" />

        {/* Status filter */}
        <select
          value={filters.status || ''}
          onChange={e => onChange({ ...filters, status: e.target.value as TaskStatus | '', page: 1 })}
          className="input w-auto"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        {/* Priority filter */}
        <select
          value={filters.priority || ''}
          onChange={e => onChange({ ...filters, priority: e.target.value as Priority | '', page: 1 })}
          className="input w-auto"
        >
          <option value="">All Priority</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        {/* Sort */}
        <select
          value={`${filters.sortBy || 'createdAt'}-${filters.sortOrder || 'desc'}`}
          onChange={e => {
            const [sortBy, sortOrder] = e.target.value.split('-');
            onChange({ ...filters, sortBy, sortOrder: sortOrder as 'asc' | 'desc', page: 1 });
          }}
          className="input w-auto hidden sm:block"
        >
          <option value="createdAt-desc">Newest</option>
          <option value="createdAt-asc">Oldest</option>
          <option value="dueDate-asc">Due Soon</option>
          <option value="title-asc">A–Z</option>
          <option value="priority-desc">Priority</option>
        </select>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="btn-ghost text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>
    </div>
  );
}
