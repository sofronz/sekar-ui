"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { Button } from "../button/button";

/** Accessibility labels for Carousel controls (optional, for localization). */
export interface CarouselLabels {
  /** `aria-label` of the previous button. Default: `"Previous slide"`. */
  previous?: string;
  /** `aria-label` of the next button. Default: `"Next slide"`. */
  next?: string;
  /** `aria-label` prefix of slide indicators. Default: `"Go to slide"`. */
  goTo?: string;
}

/** Built-in Carousel controls mode. */
export type CarouselControls = "none" | "buttons" | "dots" | "both";

interface CarouselContextValue {
  scrollRef: React.MutableRefObject<HTMLDivElement | null>;
  canPrev: boolean;
  canNext: boolean;
  count: number;
  current: number;
  loop: boolean;
  labels: Required<CarouselLabels>;
  scrollPrev: () => void;
  scrollNext: () => void;
  goTo: (index: number) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

/** Get the Carousel context; throws a clear error when used outside the root. */
function useCarouselContext(component: string): CarouselContextValue {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error(`${component} harus dipakai di dalam <Carousel>`);
  return ctx;
}

/** Internal chevron icon with no external icon dependency. */
function ChevronIcon({ direction, className }: { direction: "left" | "right"; className?: string }) {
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
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Wrap navigation at the ends of the list. Default: `false`. */
  loop?: boolean;
  /** Accessibility labels for buttons & indicators. */
  labels?: CarouselLabels;
  /**
   * Built-in navigation controls: `"none"` (swipe/scroll only), `"buttons"`
   * (prev/next), `"dots"` (indicators), or `"both"`. Default: `"none"`.
   *
   * Controls can also be composed manually using `CarouselPrevious`,
   * `CarouselNext`, and `CarouselDots`.
   */
  controls?: CarouselControls;
}

/**
 * Native scroll-snap based carousel (no external dependencies).
 * Compose `CarouselContent` → `CarouselItem` inside it, then pick controls
 * via the `controls` prop or add `CarouselPrevious` / `CarouselNext` /
 * `CarouselDots` manually.
 */
export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ loop = false, labels, controls = "none", children, className, ...props }, ref) => {
    const scrollRef = React.useRef<HTMLDivElement | null>(null);
    const [canPrev, setCanPrev] = React.useState(false);
    const [canNext, setCanNext] = React.useState(false);
    const [count, setCount] = React.useState(0);
    const [current, setCurrent] = React.useState(0);

    const resolvedLabels = React.useMemo<Required<CarouselLabels>>(
      () => ({
        previous: labels?.previous ?? "Previous slide",
        next: labels?.next ?? "Next slide",
        goTo: labels?.goTo ?? "Go to slide",
      }),
      [labels],
    );

    const getItems = React.useCallback((): HTMLElement[] => {
      const track = scrollRef.current;
      if (!track) return [];
      return Array.from(track.querySelectorAll<HTMLElement>('[data-slot="carousel-item"]'));
    }, []);

    const update = React.useCallback(() => {
      const track = scrollRef.current;
      if (!track) return;
      const items = getItems();
      const nextCanPrev = track.scrollLeft > 1;
      const nextCanNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 1;
      setCanPrev(nextCanPrev);
      setCanNext(nextCanNext);
      setCount(items.length);
      if (items.length > 0) {
        const firstLeft = items[0]?.offsetLeft ?? 0;
        let active = 0;
        let closest = Number.POSITIVE_INFINITY;
        items.forEach((item, index) => {
          const distance = Math.abs(item.offsetLeft - firstLeft - track.scrollLeft);
          if (distance < closest) {
            closest = distance;
            active = index;
          }
        });
        setCurrent(active);
      } else {
        setCurrent(0);
      }
    }, [getItems]);

    React.useEffect(() => {
      const track = scrollRef.current;
      if (!track) return;
      update();
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      let observer: ResizeObserver | undefined;
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(update);
        observer.observe(track);
      }
      return () => {
        track.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
        observer?.disconnect();
      };
    }, [update]);

    const step = React.useCallback(
      (direction: 1 | -1) => {
        const track = scrollRef.current;
        if (!track) return;
        const items = getItems();
        if (items.length === 0) return;
        const first = items[0]!;
        const second = items[1];
        const distance = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
        track.scrollBy({ left: direction * distance, behavior: "smooth" });
      },
      [getItems],
    );

    const scrollPrev = React.useCallback(() => {
      const track = scrollRef.current;
      if (!track) return;
      if (!loop && !canPrev) return;
      if (loop && !canPrev) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
        return;
      }
      step(-1);
    }, [loop, canPrev, step]);

    const scrollNext = React.useCallback(() => {
      const track = scrollRef.current;
      if (!track) return;
      if (!loop && !canNext) return;
      if (loop && !canNext) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      step(1);
    }, [loop, canNext, step]);

    const goTo = React.useCallback(
      (index: number) => {
        const track = scrollRef.current;
        if (!track) return;
        const items = getItems();
        const target = items[index];
        const first = items[0];
        if (!target || !first) return;
        track.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "smooth" });
      },
      [getItems],
    );

    const context = React.useMemo<CarouselContextValue>(
      () => ({
        scrollRef,
        canPrev,
        canNext,
        count,
        current,
        loop,
        labels: resolvedLabels,
        scrollPrev,
        scrollNext,
        goTo,
      }),
      [canPrev, canNext, count, current, loop, resolvedLabels, scrollPrev, scrollNext, goTo],
    );

    const showButtons = controls === "buttons" || controls === "both";
    const showDots = controls === "dots" || controls === "both";

    return (
      <CarouselContext.Provider value={context}>
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          data-slot="carousel"
          className={cn("relative", className)}
          {...props}
        >
          {children}
          {showButtons ? (
            <>
              <CarouselPrevious />
              <CarouselNext />
            </>
          ) : null}
          {showDots ? <CarouselDots className="mt-3" /> : null}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

export interface CarouselContentProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Horizontal scroll track with scroll-snap. */
export const CarouselContent = React.forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, ...props }, ref) => {
    const ctx = useCarouselContext("CarouselContent");
    return (
      <div
        ref={(node) => {
          ctx.scrollRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        data-slot="carousel-content"
        className={cn("flex touch-pan-x snap-x snap-mandatory overflow-x-auto", className)}
        {...props}
      />
    );
  },
);
CarouselContent.displayName = "CarouselContent";

export interface CarouselItemProps extends React.HTMLAttributes<HTMLDivElement> {}

/** One carousel slide; fills the track width by default, override `basis-*` if needed. */
export const CarouselItem = React.forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 basis-full snap-start", className)}
      {...props}
    />
  ),
);
CarouselItem.displayName = "CarouselItem";

export interface CarouselButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

/**
 * Button to navigate to the previous slide.
 *
 * Uses `-mt-5` (not `-translate-y-1/2`) so it doesn't clash with `Button`'s
 * built-in hover transform.
 */
export const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, onClick, disabled, ...props }, ref) => {
    const ctx = useCarouselContext("CarouselPrevious");
    return (
      <Button
        ref={ref}
        type="button"
        variant="outline"
        size="icon"
        aria-label={ctx.labels.previous}
        disabled={disabled || (!ctx.loop && !ctx.canPrev)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) ctx.scrollPrev();
        }}
        className={cn("absolute left-2 top-1/2 z-10 -mt-5", className)}
        {...props}
      >
        <ChevronIcon direction="left" className="h-4 w-4" />
      </Button>
    );
  },
);
CarouselPrevious.displayName = "CarouselPrevious";

/** Button to navigate to the next slide (see the positioning note in `CarouselPrevious`). */
export const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, onClick, disabled, ...props }, ref) => {
    const ctx = useCarouselContext("CarouselNext");
    return (
      <Button
        ref={ref}
        type="button"
        variant="outline"
        size="icon"
        aria-label={ctx.labels.next}
        disabled={disabled || (!ctx.loop && !ctx.canNext)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) ctx.scrollNext();
        }}
        className={cn("absolute right-2 top-1/2 z-10 -mt-5", className)}
        {...props}
      >
        <ChevronIcon direction="right" className="h-4 w-4" />
      </Button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";

export interface CarouselDotsProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Dot indicators per slide; click to jump to that slide. */
export const CarouselDots = React.forwardRef<HTMLDivElement, CarouselDotsProps>(
  ({ className, ...props }, ref) => {
    const ctx = useCarouselContext("CarouselDots");
    if (ctx.count <= 1) return null;
    return (
      <div
        ref={ref}
        data-slot="carousel-dots"
        className={cn("flex items-center justify-center gap-1.5", className)}
        {...props}
      >
        {Array.from({ length: ctx.count }).map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${ctx.labels.goTo} ${index + 1}`}
            aria-current={index === ctx.current ? "true" : undefined}
            onClick={() => ctx.goTo(index)}
            className={cn(
              "h-2.5 w-2.5 rounded-full border-2 border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
              index === ctx.current ? "bg-accent" : "bg-surface hover:bg-surface-alt",
            )}
          />
        ))}
      </div>
    );
  },
);
CarouselDots.displayName = "CarouselDots";
