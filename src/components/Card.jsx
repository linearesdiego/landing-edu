import React from 'react';
import { cn } from '@/lib/utils';

export function Card({ children, className, interactive = false, ...props }) {
  return (
    <div
      className={cn(
        'card-base',
        interactive && 'card-interactive',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div className={cn('p-6 pb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }) {
  return (
    <div className={cn('p-6 pt-4 mt-auto', className)} {...props}>
      {children}
    </div>
  );
}