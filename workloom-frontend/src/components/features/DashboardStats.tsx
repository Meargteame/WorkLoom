'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  prefix?: string;
  suffix?: string;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}

export function StatCard({ title, value, icon, trend, prefix = '', suffix = '', color = 'blue' }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <Card hover className="overflow-hidden">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              {title}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {prefix}{displayValue.toLocaleString()}{suffix}
            </p>
            {trend && (
              <p className={cn(
                'text-sm mt-2 flex items-center',
                trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              )}>
                <span>{trend.isPositive ? '↑' : '↓'}</span>
                <span className="ml-1">{Math.abs(trend.value)}%</span>
                <span className="ml-1 text-gray-500">vs last month</span>
              </p>
            )}
          </div>
          <div className={cn(
            'h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white',
            colorClasses[color]
          )}>
            {icon}
          </div>
        </div>
      </div>
    </Card>
  );
}
