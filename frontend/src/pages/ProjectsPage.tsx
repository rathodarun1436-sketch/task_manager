import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProjects, createProject, deleteProject } from '../api/projects';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { authStore } from '../store/authStore';

export default function ProjectsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const { data: projects, isLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects });

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<{ name: string; description: string }>();

  const createMutation = useMutation({
    mutationFn: createProject,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['projects'] }); reset(); setShowForm(false); },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
        >
          {showForm ? 'Cancel' : '+ New Project'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit((data) => createMutation.mutate(data))}
          className="bg-white border border-gray-200 rounded-xl p-5 mb-6 space-y-3"
        >
          <input
            {...register('name', { required: true })}
            placeholder="Project name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            {...register('description')}
            placeholder="Description (optional)"
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg disabled:opacity-60"
          >
            Create Project
          </button>
        </form>
      )}

      {isLoading && <p className="text-gray-400 text-sm">Loading…</p>}

      <div className="grid gap-4">
        {projects?.map((p) => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-5 flex items-start justify-between hover:border-indigo-200 transition-colors">
            <div>
              <Link to={`/projects/${p.id}`} className="font-semibold text-gray-900 hover:text-indigo-600">
                {p.name}
              </Link>
              {p.description && <p className="text-sm text-gray-500 mt-1">{p.description}</p>}
              <div className="flex gap-3 mt-2 text-xs text-gray-400">
                <span>Owner: {p.ownerUsername}</span>
                <span>{p.taskCount} tasks</span>
              </div>
            </div>
            {p.ownerUsername === authStore.getUsername() && (
              <button
                onClick={() => { if (confirm('Delete project?')) deleteMutation.mutate(p.id); }}
                className="text-red-400 hover:text-red-600 text-xs ml-4 shrink-0"
              >
                Delete
              </button>
            )}
          </div>
        ))}
        {projects?.length === 0 && (
          <p className="text-center text-gray-400 py-10">No projects yet. Create your first one!</p>
        )}
      </div>
    </div>
  );
}
