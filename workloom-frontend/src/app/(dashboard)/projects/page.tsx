'use client';

import { useState } from 'react';
import { useProjects, useCreateProject, useDeleteProject } from '@/hooks/useProjects';
import { useAuthStore } from '@/store/authStore';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Badge from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/Loading';
import EmptyState from '@/components/ui/EmptyState';
import { useForm } from 'react-hook-form';
import { Briefcase, Plus, Trash2, Calendar, DollarSign } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ProjectForm {
  title: string;
  description: string;
  budget: number;
  deadline?: string;
}

export default function ProjectsPage() {
  const { user } = useAuthStore();
  const { data: projects, isLoading } = useProjects();
  const { mutate: createProject, isPending: isCreating } = useCreateProject();
  const { mutate: deleteProject } = useDeleteProject();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProjectForm>();

  const onSubmit = (data: ProjectForm) => {
    createProject(data, {
      onSuccess: () => {
        setIsModalOpen(false);
        reset();
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(id);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
      open: 'default',
      in_progress: 'warning',
      completed: 'success',
      cancelled: 'danger',
    };
    return variants[status] || 'default';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your freelance projects
          </p>
        </div>
        {user?.role === 'client' && (
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus size={20} />
            New Project
          </Button>
        )}
      </div>

      {/* Projects Grid */}
      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} hover className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle>{project.title}</CardTitle>
                    <Badge variant={getStatusBadge(project.status)} className="mt-2">
                      {project.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  {user?.role === 'client' && user.id === project.client_id && (
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <DollarSign size={16} />
                    <span className="font-semibold">{formatCurrency(project.budget)}</span>
                  </div>
                  {project.deadline && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar size={16} />
                      <span>{formatDate(project.deadline)}</span>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.location.href = `/projects/${project.id}`}
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Briefcase size={48} />}
          title="No projects yet"
          description={
            user?.role === 'client'
              ? 'Create your first project to get started'
              : 'No projects available at the moment'
          }
          action={
            user?.role === 'client'
              ? { label: 'Create Project', onClick: () => setIsModalOpen(true) }
              : undefined
          }
        />
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Project Title"
            placeholder="Enter project title"
            error={errors.title?.message}
            {...register('title', { required: 'Title is required' })}
          />

          <Textarea
            label="Description"
            placeholder="Describe your project"
            rows={4}
            error={errors.description?.message}
            {...register('description', { required: 'Description is required' })}
          />

          <Input
            label="Budget ($)"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.budget?.message}
            {...register('budget', {
              required: 'Budget is required',
              min: { value: 0, message: 'Budget must be positive' },
            })}
          />

          <Input
            label="Deadline (Optional)"
            type="date"
            {...register('deadline')}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isCreating} className="flex-1">
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
