'use client';

import Link from 'next/link';
import { Project } from '@/types';
import { Card } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { CalendarIcon, CurrencyDollarIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { formatDate, formatCurrency } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    draft: 'default',
    open: 'info',
    in_progress: 'warning',
    on_hold: 'warning',
    completed: 'success',
    cancelled: 'danger',
  } as const;

  const statusLabels = {
    draft: 'Draft',
    open: 'Open',
    in_progress: 'In Progress',
    on_hold: 'On Hold',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  return (
    <Link href={`/projects/${project.id}`}>
      <Card 
        hover 
        className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                {project.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {project.description}
              </p>
            </div>
            <Badge variant={statusColors[project.status]}>
              {statusLabels[project.status]}
            </Badge>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
            {project.budget && (
              <div className="flex items-center space-x-2">
                <CurrencyDollarIcon className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(project.budget)}
                </span>
              </div>
            )}
            {project.deadline && (
              <div className="flex items-center space-x-2">
                <CalendarIcon className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {formatDate(project.deadline)}
                </span>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <UserGroupIcon className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {project.freelancers.length} members
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">Client:</span>
              <Avatar
                src={project.client.profile_picture}
                name={`${project.client.first_name} ${project.client.last_name}`}
                size="sm"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {project.client.first_name} {project.client.last_name}
              </span>
            </div>
            {project.freelancers.length > 0 && (
              <div className="flex -space-x-2">
                {project.freelancers.slice(0, 3).map((freelancer) => (
                  <Avatar
                    key={freelancer.id}
                    src={freelancer.profile_picture}
                    name={`${freelancer.first_name} ${freelancer.last_name}`}
                    size="sm"
                  />
                ))}
                {project.freelancers.length > 3 && (
                  <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-gray-400 ring-2 ring-white dark:ring-gray-800">
                    +{project.freelancers.length - 3}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
