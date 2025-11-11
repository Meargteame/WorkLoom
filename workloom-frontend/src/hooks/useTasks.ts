import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService, TaskCreate, TaskUpdate } from '@/services/task.service';
import { showToast } from '@/components/ui/Toast';

export const useTasks = (projectId?: number) => {
  return useQuery({
    queryKey: projectId ? ['tasks', projectId] : ['tasks'],
    queryFn: () => taskService.getAll(projectId),
  });
};

export const useTask = (id: number) => {
  return useQuery({
    queryKey: ['tasks', id],
    queryFn: () => taskService.getById(id),
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TaskCreate) => taskService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      showToast('Task created successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to create task', 'error');
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: TaskUpdate }) =>
      taskService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      showToast('Task updated successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to update task', 'error');
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => taskService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      showToast('Task deleted successfully!', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.detail || 'Failed to delete task', 'error');
    },
  });
};
