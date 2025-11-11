'use client';

import Link from 'next/link';
import { Task } from '@/types';
import { Card } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { CalendarIcon, FlagIcon } from '@heroicons/react/24/outline';
import { formatDate } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const statusColors = {
    todo: 'default',
    in_progress: 'warning',
    in_review: 'info',
    done: 'success',
    cancelled: 'danger',
  } as const;

  const priorityColors = {
    low: 'default',
    medium: 'info',
    high: 'warning',
    urgent: 'danger',
  } as const;

  return (
    <Link href={`/tasks/${task.id}`}>
      <Card hover className="group cursor-pointer">
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                {task.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                {task.description}
              </p>
            </div>
            <Badge variant={statusColors[task.status]}>
              {task.status.replace('_', ' ')}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <FlagIcon className={`h-4 w-4 ${priorityColors[task.priority]}`} />
                <span className="text-xs text-gray-500 capitalize">{task.priority}</span>
              </div>
              {task.due_date && (
                <div className="flex items-center space-x-1">
                  <CalendarIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-xs text-gray-500">{formatDate(task.due_date)}</span>
                </div>
              )}
            </div>
            {task.assigned_to.length > 0 && (
              <div className="flex -space-x-2">
                {task.assigned_to.slice(0, 2).map((user) => (
                  <Avatar
                    key={user.id}
                    src={user.profile_picture}
                    name={`${user.first_name} ${user.last_name}`}
                    size="sm"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
