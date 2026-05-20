import { useQuery } from '@tanstack/react-query';
import { getMyProjects } from '../api/projects';
import { getMyTasks } from '../api/tasks';
import { authStore } from '../store/authStore';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { data: projects } = useQuery({ queryKey: ['my-projects'], queryFn: getMyProjects });
  const { data: tasks } = useQuery({ queryKey: ['my-tasks'], queryFn: getMyTasks });

  const done = tasks?.filter((t) => t.status === 'DONE').length ?? 0;
  const inProgress = tasks?.filter((t) => t.status === 'IN_PROGRESS').length ?? 0;
  const todo = tasks?.filter((t) => t.status === 'TODO').length ?? 0;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        Welcome back, {authStore.getUsername()}
      </h1>
      <p className="text-gray-500 text-sm mb-6">Here's your overview</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'My Projects', value: projects?.length ?? 0, color: 'bg-indigo-50 text-indigo-700' },
          { label: 'Tasks In Progress', value: inProgress, color: 'bg-blue-50 text-blue-700' },
          { label: 'Tasks Done', value: done, color: 'bg-green-50 text-green-700' },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl p-5 ${stat.color}`}>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm mt-1 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-800">Recent Projects</h2>
            <Link to="/projects" className="text-sm text-indigo-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-2">
            {projects?.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.id}`}
                className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-indigo-300 transition-colors"
              >
                <span className="text-sm font-medium text-gray-800">{p.name}</span>
                <span className="text-xs text-gray-400">{p.taskCount} tasks</span>
              </Link>
            )) ?? <p className="text-sm text-gray-400">No projects yet</p>}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-800">Pending Tasks</h2>
            <Link to="/my-tasks" className="text-sm text-indigo-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-2">
            {tasks?.filter((t) => t.status !== 'DONE').slice(0, 4).map((t) => (
              <div key={t.id} className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                <p className="text-sm font-medium text-gray-800">{t.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{t.projectName}</p>
              </div>
            )) ?? <p className="text-sm text-gray-400">No tasks assigned</p>}
            {todo + inProgress === 0 && tasks && tasks.length > 0 && (
              <p className="text-sm text-green-600 font-medium">All tasks complete!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
