import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  shadow?: 'sm' | 'md' | 'lg' | 'xl' | 'none';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, variant = 'default', shadow = 'sm', children, ...props }, ref) => {
    const baseClasses = 'bg-white dark:bg-gray-800 rounded-lg border transition-all duration-200';
    
    const variants = {
      default: 'border-gray-200 dark:border-gray-700',
      primary: 'border-primary-200 dark:border-primary-700 bg-primary-50/30 dark:bg-primary-900/10',
      secondary: 'border-gray-200 dark:border-gray-700',
      success: 'border-green-200 dark:border-green-700 bg-green-50/30 dark:bg-green-900/10',
      warning: 'border-yellow-200 dark:border-yellow-700 bg-yellow-50/30 dark:bg-yellow-900/10',
      danger: 'border-red-200 dark:border-red-700 bg-red-50/30 dark:bg-red-900/10',
    };
    
    const shadows = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    };
    
    const hoverEffects = hover 
      ? 'hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 hover:-translate-y-0.5' 
      : '';

    return (
      <div
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant],
          shadows[shadow],
          hoverEffects,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pb-4', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-lg font-semibold text-gray-900 dark:text-white', className)} {...props} />
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm text-gray-500 dark:text-gray-400 mt-1', className)} {...props} />
  )
);
CardDescription.displayName = 'CardDescription';

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0 flex items-center', className)} {...props} />
  )
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };