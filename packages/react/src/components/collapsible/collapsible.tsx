"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

interface CollapsibleContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  disabled: boolean;
  triggerId: string;
  contentId: string;
}

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

/** Get the Collapsible context; throws a clear error when used outside the root. */
function useCollapsibleContext(component: string): CollapsibleContextValue {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) throw new Error(`${component} harus dipakai di dalam <Collapsible>`);
  return ctx;
}

export interface CollapsibleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Callback fired when the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Disable open/close. */
  disabled?: boolean;
}

/**
 * Simple disclosure (controlled / uncontrolled) to show or hide
 * arbitrary content.
 */
export const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    { open: controlled, defaultOpen = false, onOpenChange, disabled = false, className, ...props },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
    const open = controlled ?? uncontrolled;
    const baseId = React.useId();

    const setOpen = React.useCallback(
      (next: boolean) => {
        if (disabled) return;
        if (controlled === undefined) setUncontrolled(next);
        onOpenChange?.(next);
      },
      [controlled, disabled, onOpenChange],
    );

    const context = React.useMemo<CollapsibleContextValue>(
      () => ({
        open,
        setOpen,
        toggle: () => setOpen(!open),
        disabled,
        triggerId: `${baseId}-trigger`,
        contentId: `${baseId}-content`,
      }),
      [open, setOpen, disabled, baseId],
    );

    return (
      <CollapsibleContext.Provider value={context}>
        <div
          ref={ref}
          data-slot="collapsible"
          data-state={open ? "open" : "closed"}
          className={cn("flex flex-col", className)}
          {...props}
        />
      </CollapsibleContext.Provider>
    );
  },
);
Collapsible.displayName = "Collapsible";

export interface CollapsibleTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

/** Button that toggles the Collapsible open/closed. */
export const CollapsibleTrigger = React.forwardRef<
  HTMLButtonElement,
  CollapsibleTriggerProps
>(({ className, onClick, disabled, ...props }, ref) => {
  const ctx = useCollapsibleContext("CollapsibleTrigger");
  return (
    <button
      ref={ref}
      type="button"
      id={ctx.triggerId}
      data-slot="collapsible-trigger"
      data-state={ctx.open ? "open" : "closed"}
      aria-expanded={ctx.open}
      aria-controls={ctx.contentId}
      disabled={disabled || ctx.disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) ctx.toggle();
      }}
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-md border-2 border-border bg-surface px-3 py-2 text-left font-display text-sm font-semibold text-content transition-[background-color,border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong disabled:pointer-events-none disabled:opacity-50",
        ctx.open && "shadow-pop-sm",
        className,
      )}
      {...props}
    />
  );
});
CollapsibleTrigger.displayName = "CollapsibleTrigger";

export interface CollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Keep content rendered when closed (e.g. for exit animations). */
  forceMount?: boolean;
}

/** Collapsible content panel with a grid-rows height animation. */
export const CollapsibleContent = React.forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ className, forceMount = false, children, ...props }, ref) => {
    const ctx = useCollapsibleContext("CollapsibleContent");
    if (!ctx.open && !forceMount) return null;

    return (
      <div
        ref={ref}
        id={ctx.contentId}
        role="region"
        aria-labelledby={ctx.triggerId}
        data-slot="collapsible-content"
        data-state={ctx.open ? "open" : "closed"}
        className="grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: ctx.open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className={cn("pt-2", className)} {...props}>
            {children}
          </div>
        </div>
      </div>
    );
  },
);
CollapsibleContent.displayName = "CollapsibleContent";
