import type { TaskResponse } from '../types';
import { updateTaskStatus } from '../api/tasks';
import { useQueryClient } from '@tanstack/react-query';

const priorityColors: Record<string, string> = {
  HIGH: 'bg-red-100 text-red-700',
  MEDIUM: 'bg-yellow-100 text-yellow-700',
  LOW: 'bg-green-100 text-green-700',
};

const statusColors: Record<string, string> = {
  TODO: 'bg-gray-100 text-gray-600',
  IN_PROGRESS: 'bg-blue-100 text-blue-700',
  DONE: 'bg-green-100 text-green-700',
};

const nextStatus: Record<string, string> = {
  TODO: 'IN_PROGRESS',
  IN_PROGRESS: 'DONE',
  DONE: 'TODO',
};

interface Props {
  task: TaskResponse;
  queryKey: unknown[];
}

export default function TaskCard({ task, queryKey }: Props) {
  const qc = useQueryClient();

  const advance = async () => {
    await updateTaskStatus(task.id, nextStatus[task.status]);
    qc.invalidateQueries({ queryKey });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-gray-900 text-sm">{task.title}</h3>
        <button
          onClick={advance}
          className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${statusColors[task.status]}`}
        >
          {task.status.replace('_', ' ')}
        </button>
      </div>
      {task.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center gap-2 mt-3">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        {task.assigneeUsername && (
          <span className="text-xs text-gray-400">@{task.assigneeUsername}</span>
        )}
      </div>
    </div>
  );
}
