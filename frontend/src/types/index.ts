export interface AuthResponse {
  token: string;
  username: string;
  role: string;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface ProjectResponse {
  id: number;
  name: string;
  description: string;
  ownerUsername: string;
  createdAt: string;
  taskCount: number;
}

export interface TaskResponse {
  id: number;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  projectId: number;
  projectName: string;
  assigneeUsername: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectRequest {
  name: string;
  description?: string;
}

export interface TaskRequest {
  title: string;
  description?: string;
  projectId: number;
  status?: string;
  priority?: string;
  assigneeId?: number;
}
