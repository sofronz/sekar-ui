"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

interface AccordionContextValue {
  openValues: string[];
  toggle: (value: string) => void;
  baseId: string;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

interface AccordionItemContextValue {
  value: string;
  open: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
}

const AccordionItemContext = React.createContext<AccordionItemContextValue | null>(null);

/** Get the Accordion root context; throws when used outside the root. */
function useAccordionContext(component: string): AccordionContextValue {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) throw new Error(`${component} harus dipakai di dalam <Accordion>`);
  return ctx;
}

/** Get the Accordion item context; throws when used outside an item. */
function useAccordionItemContext(component: string): AccordionItemContextValue {
  const ctx = React.useContext(AccordionItemContext);
  if (!ctx) throw new Error(`${component} harus dipakai di dalam <AccordionItem>`);
  return ctx;
}

/** Internal chevron icon with no external icon dependency. */
function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

interface AccordionBaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Allow all items to collapse when the active item is clicked (single mode). Default: `true`. */
  collapsible?: boolean;
}

interface AccordionSingleProps extends AccordionBaseProps {
  /** Only one item may be open at a time (or all collapsed). */
  type: "single";
  /** Active item value (controlled). */
  value?: string;
  /** Initial active item value (uncontrolled). */
  defaultValue?: string;
  /** Callback fired when the active item changes; `""` means all collapsed. */
  onValueChange?: (value: string) => void;
}

interface AccordionMultipleProps extends AccordionBaseProps {
  /** Multiple items may be open at once. */
  type: "multiple";
  /** List of active item values (controlled). */
  value?: string[];
  /** Initial list of active item values (uncontrolled). */
  defaultValue?: string[];
  /** Callback fired when the active item list changes. */
  onValueChange?: (value: string[]) => void;
}

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps;

/**
 * Sekar Accordion (single / multiple, controlled / uncontrolled).
 *
 * With no external dependencies: the trigger uses a `<button>` with
 * `aria-expanded`/`aria-controls`, content uses `role="region"`, and keyboard
 * navigation uses ArrowUp/ArrowDown/Home/End between triggers.
 */
type AccordionImplementationProps = React.HTMLAttributes<HTMLDivElement> & {
  type: "single" | "multiple";
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
};

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>((props, ref) => {
  const {
    type,
    collapsible = true,
    value: controlled,
    defaultValue,
    onValueChange,
    className,
    ...rest
  } = props as AccordionImplementationProps;

  const [uncontrolled, setUncontrolled] = React.useState<string[]>(() => {
    if (type === "single") return defaultValue ? [String(defaultValue)] : [];
    return Array.isArray(defaultValue) ? defaultValue : [];
  });

  const openValues = React.useMemo<string[]>(() => {
    if (controlled !== undefined) {
      return Array.isArray(controlled) ? controlled : controlled ? [controlled] : [];
    }
    return uncontrolled;
  }, [controlled, uncontrolled]);

  const baseId = React.useId();

  const toggle = React.useCallback(
    (itemValue: string) => {
      const isOpen = openValues.includes(itemValue);
      let next: string[];
      if (type === "single") {
        if (isOpen) {
          if (!collapsible) return;
          next = [];
        } else {
          next = [itemValue];
        }
      } else {
        next = isOpen
          ? openValues.filter((value) => value !== itemValue)
          : [...openValues, itemValue];
      }

      if (controlled === undefined) setUncontrolled(next);
      if (type === "single") {
        (onValueChange as ((value: string) => void) | undefined)?.(next[0] ?? "");
      } else {
        (onValueChange as ((value: string[]) => void) | undefined)?.(next);
      }
    },
    [openValues, type, collapsible, controlled, onValueChange],
  );

  const context = React.useMemo<AccordionContextValue>(
    () => ({ openValues, toggle, baseId }),
    [openValues, toggle, baseId],
  );

  return (
    <AccordionContext.Provider value={context}>
      <div
        ref={ref}
        data-slot="accordion"
        className={cn("flex flex-col gap-2", className)}
        {...rest}
      />
    </AccordionContext.Provider>
  );
});
Accordion.displayName = "Accordion";

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique value for the item within an accordion. */
  value: string;
  /** Disable this item. */
  disabled?: boolean;
}

/** A single accordion item framed by a Sekar panel. */
export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled = false, className, ...props }, ref) => {
    const ctx = useAccordionContext("AccordionItem");
    const open = ctx.openValues.includes(value);
    const itemId = `${ctx.baseId}-${value}`;

    const itemContext = React.useMemo<AccordionItemContextValue>(
      () => ({
        value,
        open,
        disabled,
        triggerId: `${itemId}-trigger`,
        contentId: `${itemId}-content`,
      }),
      [value, open, disabled, itemId],
    );

    return (
      <AccordionItemContext.Provider value={itemContext}>
        <div
          ref={ref}
          data-slot="accordion-item"
          data-state={open ? "open" : "closed"}
          className={cn("k-panel overflow-hidden", className)}
          {...props}
        />
      </AccordionItemContext.Provider>
    );
  },
);
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

/** Accordion item header button; click/Enter/Space toggles open/closed. */
export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, onClick, onKeyDown, disabled, children, ...props }, ref) => {
    const ctx = useAccordionContext("AccordionTrigger");
    const item = useAccordionItemContext("AccordionTrigger");
    const isDisabled = disabled || item.disabled;

    return (
      <button
        ref={ref}
        type="button"
        id={item.triggerId}
        data-slot="accordion-trigger"
        data-state={item.open ? "open" : "closed"}
        aria-expanded={item.open}
        aria-controls={item.contentId}
        disabled={isDisabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) ctx.toggle(item.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
          if (!keys.includes(event.key)) return;
          const root = event.currentTarget.closest('[data-slot="accordion"]');
          if (!root) return;
          const triggers = Array.from(
            root.querySelectorAll<HTMLButtonElement>(
              '[data-slot="accordion-trigger"]:not([disabled])',
            ),
          );
          if (triggers.length === 0) return;
          const current = triggers.indexOf(event.currentTarget);
          let next = current;
          if (event.key === "ArrowDown") next = (current + 1) % triggers.length;
          if (event.key === "ArrowUp") next = (current - 1 + triggers.length) % triggers.length;
          if (event.key === "Home") next = 0;
          if (event.key === "End") next = triggers.length - 1;
          event.preventDefault();
          triggers[next]?.focus();
        }}
        className={cn(
          "flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-display text-sm font-semibold text-content transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-strong disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <ChevronIcon
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
            item.open && "rotate-180",
          )}
        />
      </button>
    );
  },
);
AccordionTrigger.displayName = "AccordionTrigger";

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Keep content rendered when closed (e.g. for exit animations). */
  forceMount?: boolean;
}

/** Accordion item content panel with a grid-rows height animation. */
export const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, forceMount = false, children, ...props }, ref) => {
    const item = useAccordionItemContext("AccordionContent");
    if (!item.open && !forceMount) return null;

    return (
      <div
        ref={ref}
        id={item.contentId}
        role="region"
        aria-labelledby={item.triggerId}
        data-slot="accordion-content"
        data-state={item.open ? "open" : "closed"}
        className="grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: item.open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "px-4 pb-3 text-sm leading-relaxed text-content-muted",
              className,
            )}
            {...props}
          >
            {children}
          </div>
        </div>
      </div>
    );
  },
);
AccordionContent.displayName = "AccordionContent";
