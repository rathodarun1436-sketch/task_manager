import api from './axios';
import type { TaskResponse, TaskRequest } from '../types';

export const getTasksByProject = (projectId: number) =>
  api.get<TaskResponse[]>(`/tasks/project/${projectId}`).then((r) => r.data);
export const getMyTasks = () => api.get<TaskResponse[]>('/tasks/my').then((r) => r.data);
export const getTask = (id: number) => api.get<TaskResponse>(`/tasks/${id}`).then((r) => r.data);
export const createTask = (data: TaskRequest) => api.post<TaskResponse>('/tasks', data).then((r) => r.data);
export const updateTask = (id: number, data: TaskRequest) =>
  api.put<TaskResponse>(`/tasks/${id}`, data).then((r) => r.data);
export const updateTaskStatus = (id: number, status: string) =>
  api.patch<TaskResponse>(`/tasks/${id}/status?status=${status}`).then((r) => r.data);
export const deleteTask = (id: number) => api.delete(`/tasks/${id}`);
