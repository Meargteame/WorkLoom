import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectService, ProjectCreate, ProjectUpdate } from '@/services/project.service';
import { showToast } from '@/components/ui/Toast';

export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: projectService.getAll,
  });
};

export const useProject = (id: number) => {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => projectService.getById(id),
    enabled: !!id,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProjectCreate) => projectService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      showToast('Project created successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to create project', 'error');
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProjectUpdate }) =>
      projectService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      showToast('Project updated successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to update project', 'error');
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => projectService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      showToast('Project deleted successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to delete project', 'error');
    },
  });
};
