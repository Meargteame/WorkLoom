import api from '@/lib/api';

export interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  status: string;
  deadline: string | null;
  client_id: number;
  freelancer_id: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface ProjectCreate {
  title: string;
  description: string;
  budget: number;
  deadline?: string;
}

export interface ProjectUpdate {
  title?: string;
  description?: string;
  budget?: number;
  status?: string;
  deadline?: string;
  freelancer_id?: number;
}

export const projectService = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get('/projects/');
    return response.data;
  },

  getById: async (id: number): Promise<Project> => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  create: async (data: ProjectCreate): Promise<Project> => {
    const response = await api.post('/projects/', data);
    return response.data;
  },

  update: async (id: number, data: ProjectUpdate): Promise<Project> => {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },
};
