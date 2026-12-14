import * as React from "react";
import { cn } from "../../lib/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Placeholder loading berdenyut dengan warna panel sekunder. */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md border-2 border-border bg-surface-alt shadow-pop-sm", className)}
      {...props}
    />
  );
}
