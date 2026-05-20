import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProject } from '../api/projects';
import { getTasksByProject, createTask, deleteTask } from '../api/tasks';
import { useForm } from 'react-hook-form';
import TaskCard from '../components/TaskCard';
import type { TaskRequest } from '../types';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const projectId = Number(id);
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const tasksKey = ['tasks', projectId];

  const { data: project } = useQuery({ queryKey: ['project', projectId], queryFn: () => getProject(projectId) });
  const { data: tasks, isLoading } = useQuery({ queryKey: tasksKey, queryFn: () => getTasksByProject(projectId) });

  const { register, handleSubmit, reset } = useForm<Omit<TaskRequest, 'projectId'>>();

  const createMutation = useMutation({
    mutationFn: (data: Omit<TaskRequest, 'projectId'>) => createTask({ ...data, projectId }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: tasksKey }); reset(); setShowForm(false); },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: tasksKey }),
  });

  const byStatus = (status: string) => tasks?.filter((t) => t.status === status) ?? [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project?.name}</h1>
          {project?.description && <p className="text-gray-500 text-sm mt-1">{project.description}</p>}
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg shrink-0"
        >
          {showForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit((data) => createMutation.mutate(data))}
          className="bg-white border border-gray-200 rounded-xl p-4 mb-6 space-y-3 mt-4"
        >
          <input
            {...register('title', { required: true })}
            placeholder="Task title"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            {...register('description')}
            placeholder="Description (optional)"
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          <div className="flex gap-3">
            <select {...register('priority')} className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1">
              <option value="MEDIUM">Medium priority</option>
              <option value="HIGH">High priority</option>
              <option value="LOW">Low priority</option>
            </select>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg">
              Add Task
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <p className="text-gray-400 text-sm mt-4">Loading tasks…</p>
      ) : (
        <div className="grid grid-cols-3 gap-4 mt-6">
          {(['TODO', 'IN_PROGRESS', 'DONE'] as const).map((status) => (
            <div key={status}>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">
                {status.replace('_', ' ')} ({byStatus(status).length})
              </h2>
              <div className="space-y-2">
                {byStatus(status).map((task) => (
                  <div key={task.id} className="relative group">
                    <TaskCard task={task} queryKey={tasksKey} />
                    <button
                      onClick={() => deleteMutation.mutate(task.id)}
                      className="absolute top-2 right-2 text-gray-300 hover:text-red-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {byStatus(status).length === 0 && (
                  <p className="text-xs text-gray-300 text-center py-4 border border-dashed border-gray-200 rounded-lg">
                    Empty
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
