'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import Navbar from '@/components/layout/Navbar';
import TaskCard from '@/components/tasks/TaskCard';
import TaskModal from '@/components/tasks/TaskModal';
import DeleteModal from '@/components/tasks/DeleteModal';
import TaskFiltersBar from '@/components/tasks/TaskFiltersBar';
import StatsBar from '@/components/tasks/StatsBar';
import Pagination from '@/components/ui/Pagination';
import { useTasks } from '@/hooks/useTasks';
import { Task, TaskFilters, CreateTaskInput, UpdateTaskInput } from '@/types';
import { Plus, ClipboardList } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const DEFAULT_FILTERS: TaskFilters = {
  page: 1,
  limit: 10,
  status: '',
  priority: '',
  search: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks, pagination, isLoading, fetchTasks, createTask, updateTask, deleteTask, toggleTask } = useTasks();

  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const searchTimeout = useRef<ReturnType<typeof setTimeout>>();

  const loadTasks = useCallback((f: TaskFilters) => {
    fetchTasks(f);
  }, [fetchTasks]);

  useEffect(() => {
    loadTasks(filters);
  }, []);

  const handleFilterChange = (newFilters: TaskFilters) => {
    clearTimeout(searchTimeout.current);
    const updated = { ...newFilters };

    if (newFilters.search !== filters.search) {
      searchTimeout.current = setTimeout(() => {
        setFilters(updated);
        loadTasks(updated);
      }, 400);
    } else {
      setFilters(updated);
      loadTasks(updated);
    }
    setFilters(updated);
  };

  const handlePageChange = (page: number) => {
    const updated = { ...filters, page };
    setFilters(updated);
    loadTasks(updated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreate = async (data: CreateTaskInput | UpdateTaskInput) => {
    const task = await createTask(data as CreateTaskInput);
    if (task) loadTasks({ ...filters, page: 1 });
  };

  const handleUpdate = async (data: CreateTaskInput | UpdateTaskInput) => {
    if (!editTask) return;
    const task = await updateTask(editTask.id, data as UpdateTaskInput);
    if (task) loadTasks(filters);
    setEditTask(null);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const success = await deleteTask(deleteTarget.id);
    setIsDeleting(false);
    if (success) {
      setDeleteTarget(null);
      const newPage = tasks.length === 1 && filters.page! > 1
        ? filters.page! - 1
        : filters.page;
      loadTasks({ ...filters, page: newPage });
    }
  };

  const handleToggle = async (id: string) => {
    const task = await toggleTask(id);
    if (task) loadTasks(filters);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {greeting()}, {user?.username}! 👋
              </h1>
              <p className="text-gray-500 mt-0.5 text-sm">Here&apos;s what&apos;s on your plate today</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Task</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mb-6">
            <StatsBar tasks={tasks} total={pagination.total} />
          </div>

          {/* Filters */}
          <div className="card p-4 mb-4">
            <TaskFiltersBar filters={filters} onChange={handleFilterChange} />
          </div>

          {/* Task list */}
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="flex gap-3">
                    <div className="w-5 h-5 bg-gray-200 rounded-full mt-0.5" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                      <div className="flex gap-2">
                        <div className="h-5 bg-gray-100 rounded-full w-16" />
                        <div className="h-5 bg-gray-100 rounded-full w-14" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <div className="card p-16 text-center animate-fade-in">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-gray-900 font-medium mb-1">No tasks found</h3>
              <p className="text-gray-500 text-sm mb-4">
                {filters.search || filters.status || filters.priority
                  ? 'Try adjusting your filters'
                  : 'Create your first task to get started'}
              </p>
              {!filters.search && !filters.status && !filters.priority && (
                <button onClick={() => setShowCreateModal(true)} className="btn-primary mx-auto">
                  <Plus className="w-4 h-4" />
                  Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3 animate-fade-in">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={setEditTask}
                  onDelete={setDeleteTarget}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && pagination.totalPages > 1 && (
            <div className="mt-4">
              <Pagination
                {...pagination}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </main>

        {/* Modals */}
        <TaskModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreate}
        />

        <TaskModal
          isOpen={!!editTask}
          onClose={() => setEditTask(null)}
          onSave={handleUpdate}
          task={editTask}
        />

        <DeleteModal
          isOpen={!!deleteTarget}
          taskTitle={deleteTarget?.title || ''}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          isDeleting={isDeleting}
        />
      </div>
    </ProtectedRoute>
  );
}
