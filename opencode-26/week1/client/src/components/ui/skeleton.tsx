import { cn } from '@/lib/utils';
import React from 'react';

export type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse motion-reduce:animate-none rounded-md bg-[#1a1a1a]',
        className
      )}
      {...props}
    />
  );
}
