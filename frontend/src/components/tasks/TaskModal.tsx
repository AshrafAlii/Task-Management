'use client';

import { useState, useEffect, FormEvent } from 'react';
import { Task, CreateTaskInput, UpdateTaskInput, TaskStatus, Priority } from '@/types';
import { X, Save, Plus } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateTaskInput | UpdateTaskInput) => Promise<void>;
  task?: Task | null;
}

const emptyForm = {
  title: '',
  description: '',
  status: 'PENDING' as TaskStatus,
  priority: 'MEDIUM' as Priority,
  dueDate: '',
};

export default function TaskModal({ isOpen, onClose, onSave, task }: TaskModalProps) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [task, isOpen]);

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.length > 255) errs.title = 'Title too long';
    if (form.description.length > 2000) errs.description = 'Description too long';
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setIsSaving(true);
    try {
      const payload: CreateTaskInput | UpdateTaskInput = {
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate || undefined,
      };
      await onSave(payload);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg card shadow-xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {task ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="label" htmlFor="title">Title *</label>
            <input
              id="title"
              value={form.title}
              onChange={e => update('title', e.target.value)}
              className={`input ${errors.title ? 'input-error' : ''}`}
              placeholder="What needs to be done?"
              autoFocus
            />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="label" htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={e => update('description', e.target.value)}
              className={`input resize-none h-24 ${errors.description ? 'input-error' : ''}`}
              placeholder="Add more details..."
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="status">Status</label>
              <select
                id="status"
                value={form.status}
                onChange={e => update('status', e.target.value)}
                className="input"
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div>
              <label className="label" htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={form.priority}
                onChange={e => update('priority', e.target.value)}
                className="input"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={form.dueDate}
              onChange={e => update('dueDate', e.target.value)}
              className="input"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isSaving} className="btn-primary flex-1">
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {task ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {task ? 'Save Changes' : 'Create Task'}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
