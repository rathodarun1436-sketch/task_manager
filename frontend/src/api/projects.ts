import api from './axios';
import type { ProjectResponse, ProjectRequest } from '../types';

export const getProjects = () => api.get<ProjectResponse[]>('/projects').then((r) => r.data);
export const getMyProjects = () => api.get<ProjectResponse[]>('/projects/my').then((r) => r.data);
export const getProject = (id: number) => api.get<ProjectResponse>(`/projects/${id}`).then((r) => r.data);
export const createProject = (data: ProjectRequest) => api.post<ProjectResponse>('/projects', data).then((r) => r.data);
export const updateProject = (id: number, data: ProjectRequest) =>
  api.put<ProjectResponse>(`/projects/${id}`, data).then((r) => r.data);
export const deleteProject = (id: number) => api.delete(`/projects/${id}`);
