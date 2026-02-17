import { useState, useCallback } from 'react';
import api from '@/lib/api';
import { Task, PaginatedTasks, TaskFilters, CreateTaskInput, UpdateTaskInput } from '@/types';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState({
    total: 0, page: 1, limit: 10, totalPages: 0, hasNext: false, hasPrev: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchTasks = useCallback(async (filters: TaskFilters = {}) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.page) params.set('page', String(filters.page));
      if (filters.limit) params.set('limit', String(filters.limit));
      if (filters.status) params.set('status', filters.status);
      if (filters.priority) params.set('priority', filters.priority);
      if (filters.search) params.set('search', filters.search);
      if (filters.sortBy) params.set('sortBy', filters.sortBy);
      if (filters.sortOrder) params.set('sortOrder', filters.sortOrder);

      const { data } = await api.get<PaginatedTasks>(`/tasks?${params}`);
      setTasks(data.data);
      setPagination(data.pagination);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (input: CreateTaskInput): Promise<Task | null> => {
    try {
      const { data } = await api.post<{ data: Task; message: string }>('/tasks', input);
      toast.success('Task created successfully!');
      return data.data;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to create task');
      return null;
    }
  }, []);

  const updateTask = useCallback(async (id: string, input: UpdateTaskInput): Promise<Task | null> => {
    try {
      const { data } = await api.patch<{ data: Task; message: string }>(`/tasks/${id}`, input);
      toast.success('Task updated successfully!');
      return data.data;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to update task');
      return null;
    }
  }, []);

  const deleteTask = useCallback(async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted successfully!');
      return true;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to delete task');
      return false;
    }
  }, []);

  const toggleTask = useCallback(async (id: string): Promise<Task | null> => {
    try {
      const { data } = await api.post<{ data: Task; message: string }>(`/tasks/${id}/toggle`);
      toast.success(data.message);
      return data.data;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to toggle task');
      return null;
    }
  }, []);

  return {
    tasks,
    pagination,
    isLoading,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
}
