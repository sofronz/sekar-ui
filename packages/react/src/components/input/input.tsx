import * as React from "react";
import { cn } from "../../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

/**
 * Input teks Sekar (v2).
 *
 * Panel opak (`k-panel-alt`) + border 2px, radius 8px, fokus glow violet.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        "k-panel-alt flex h-10 w-full rounded-md px-3 py-2 font-display text-sm text-content transition-[box-shadow,border-color] duration-150 placeholder:text-content-muted focus-visible:border-accent-strong focus-visible:shadow-pop-lg focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
