'use client';

import { useAuthStore } from '@/store/authStore';
import { useProjects } from '@/hooks/useProjects';
import { useTasks } from '@/hooks/useTasks';
import { StatCard } from '@/components/features/DashboardStats';
import { EarningsChart, TaskCompletionChart, ProjectStatusChart, PerformanceRadarChart } from '@/components/features/Charts';
import { LoadingSpinner } from '@/components/ui/Loading';
import { DollarSign, Briefcase, CheckSquare, Clock } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: tasks, isLoading: tasksLoading } = useTasks();

  if (projectsLoading || tasksLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const totalProjects = projects?.length || 0;
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter(t => t.status === 'completed').length || 0;
  const totalBudget = projects?.reduce((sum, p) => sum + p.budget, 0) || 0;

  const stats = user?.role === 'client' ? [
    { title: 'Total Projects', value: totalProjects, icon: <Briefcase className="h-6 w-6" />, color: 'blue' as const },
    { title: 'Total Tasks', value: totalTasks, icon: <CheckSquare className="h-6 w-6" />, color: 'green' as const },
    { title: 'Completed Tasks', value: completedTasks, icon: <CheckSquare className="h-6 w-6" />, color: 'purple' as const },
    { title: 'Total Budget', value: totalBudget, icon: <DollarSign className="h-6 w-6" />, prefix: '$', color: 'orange' as const },
  ] : [
    { title: 'Total Projects', value: totalProjects, icon: <Briefcase className="h-6 w-6" />, color: 'blue' as const },
    { title: 'Total Tasks', value: totalTasks, icon: <CheckSquare className="h-6 w-6" />, color: 'green' as const },
    { title: 'Completed Tasks', value: completedTasks, icon: <CheckSquare className="h-6 w-6" />, color: 'purple' as const },
    { title: 'In Progress', value: tasks?.filter(t => t.status === 'in_progress').length || 0, icon: <Clock className="h-6 w-6" />, color: 'orange' as const },
  ];

  const earningsData = [
    { month: 'Jan', earnings: 4000 },
    { month: 'Feb', earnings: 5200 },
    { month: 'Mar', earnings: 4800 },
    { month: 'Apr', earnings: 6100 },
    { month: 'May', earnings: 5500 },
    { month: 'Jun', earnings: 7200 },
  ];

  const taskData = [
    { name: 'Week 1', completed: 8, total: 10 },
    { name: 'Week 2', completed: 12, total: 15 },
    { name: 'Week 3', completed: 10, total: 12 },
    { name: 'Week 4', completed: 15, total: 18 },
  ];

  const projectStatusData = [
    { name: 'In Progress', value: 5 },
    { name: 'Completed', value: 8 },
    { name: 'On Hold', value: 2 },
    { name: 'Cancelled', value: 1 },
  ];

  const performanceData = [
    { subject: 'Quality', A: 120, B: 110 },
    { subject: 'Speed', A: 110, B: 115 },
    { subject: 'Communication', A: 90, B: 100 },
    { subject: 'Delivery', A: 100, B: 95 },
    { subject: 'Satisfaction', A: 130, B: 125 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.first_name}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Here's what's happening with your {user?.role === 'client' ? 'projects' : 'work'} today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
          <EarningsChart data={earningsData} />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
          <TaskCompletionChart data={taskData} />
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '600ms' }}>
          <ProjectStatusChart data={projectStatusData} />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '700ms' }}>
          <PerformanceRadarChart data={performanceData} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '800ms' }}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Projects
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
              Connect to backend to see your projects
            </p>
          </div>
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '900ms' }}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Tasks
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
              Connect to backend to see your tasks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}