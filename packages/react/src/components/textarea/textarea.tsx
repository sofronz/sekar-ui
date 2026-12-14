import * as React from "react";
import { cn } from "../../lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

/** Textarea Sekar (v2). Meneruskan ref ke <textarea>. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      data-slot="textarea"
      className={cn(
        "k-panel-alt flex min-h-20 w-full rounded-md px-3 py-2 font-display text-sm text-content transition-[box-shadow,border-color] duration-150 placeholder:text-content-muted focus-visible:border-accent-strong focus-visible:shadow-pop-lg focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
