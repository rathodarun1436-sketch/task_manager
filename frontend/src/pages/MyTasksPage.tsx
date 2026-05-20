import { useQuery } from '@tanstack/react-query';
import { getMyTasks } from '../api/tasks';
import TaskCard from '../components/TaskCard';

const queryKey = ['my-tasks'];

export default function MyTasksPage() {
  const { data: tasks, isLoading } = useQuery({ queryKey, queryFn: getMyTasks });

  const byStatus = (status: string) => tasks?.filter((t) => t.status === status) ?? [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Tasks</h1>

      {isLoading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : tasks?.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No tasks assigned to you yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {(['TODO', 'IN_PROGRESS', 'DONE'] as const).map((status) => (
            <div key={status}>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">
                {status.replace('_', ' ')} ({byStatus(status).length})
              </h2>
              <div className="space-y-2">
                {byStatus(status).map((task) => (
                  <TaskCard key={task.id} task={task} queryKey={queryKey} />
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
