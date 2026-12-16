"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/** Text labels for the copy button in `CodeBlock` (optional, for localization). */
export interface CodeBlockLabels {
  /** Copy button label. Default: `"Copy"`. */
  copy?: string;
  /** Status label after copying. Default: `"Copied!"`. */
  copied?: string;
  /** `aria-label` of the copy button. Default: `"Copy to clipboard"`. */
  copyAria?: string;
}

/** Internal copy icon (no external icon dependency). */
function CopyIcon({ className }: { className?: string }) {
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
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

/** Internal check icon for the "copied" feedback. */
function CheckIcon({ className }: { className?: string }) {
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
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

/**
 * Copy text to the clipboard with a fallback when the Clipboard API is unavailable
 * (e.g. non-secure contexts or older browsers).
 */
async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the fallback below.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/** Internal hook: copies text and shows a temporary "copied" status. */
function useCopyStatus(text: string, timeout = 1600) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = React.useCallback(async () => {
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), timeout);
  }, [text, timeout]);

  return { copied, copy };
}

const codeBlockVariants = cva("overflow-hidden rounded-lg", {
  variants: {
    variant: {
      /** Sekar panel style (ink border + pop shadow). */
      panel: "border-2 border-border-strong bg-surface shadow-pop-sm",
      /** Flat style for reading areas (thin `border-subtle` border). */
      flat: "border border-border-subtle bg-surface-inset",
    },
  },
  defaultVariants: { variant: "panel" },
});

export interface CodeBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof codeBlockVariants> {
  /** Code rendered as-is (no syntax highlighting). */
  code: string;
  /** Language label in the header, e.g. `"tsx"` or `"sh"`. Default: `"tsx"`. */
  lang?: string;
  /** Copy button label for localization (optional). */
  labels?: CodeBlockLabels;
}

/**
 * Sekar code block with a language label header and a copy button.
 *
 * Lightweight with no syntax highlighter and no extra dependencies. The `"panel"`
 * variant follows Sekar's panel style, while `"flat"` is meant for
 * documentation pages.
 */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  ({ code, lang = "tsx", variant = "panel", labels, className, ...props }, ref) => {
    const { copied, copy } = useCopyStatus(code);
    const flat = variant === "flat";
    const copyText = copied ? (labels?.copied ?? "Copied!") : (labels?.copy ?? "Copy");
    const copyAria = labels?.copyAria ?? "Copy to clipboard";

    return (
      <div
        ref={ref}
        data-slot="code-block"
        className={cn(codeBlockVariants({ variant }), className)}
        {...props}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-2",
            flat
              ? "border-b border-border-subtle py-1 pl-3 pr-1.5"
              : "border-b-2 border-border bg-surface-alt px-3 py-2",
          )}
        >
          <span
            className={cn(
              "text-content-muted",
              flat
                ? "font-mono text-micro font-medium"
                : "font-display text-micro font-semibold uppercase tracking-wider",
            )}
          >
            {lang}
          </span>
          {flat ? (
            <button
              type="button"
              onClick={() => void copy()}
              aria-label={copyAria}
              title={copied ? copyText : copyAria}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-content-muted transition-colors hover:bg-surface hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              {copied ? (
                <CheckIcon className="h-4 w-4 text-accent-strong" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void copy()}
              aria-label={copyAria}
              title={copyAria}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border-2 border-border-strong bg-surface px-2 font-display text-micro font-semibold text-content shadow-pop-sm transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface-alt hover:shadow-pop-md focus-visible:outline-none"
            >
              {copied ? (
                <CheckIcon className="h-3.5 w-3.5 text-accent-strong" />
              ) : (
                <CopyIcon className="h-3.5 w-3.5" />
              )}
              <span>{copyText}</span>
            </button>
          )}
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-content">
          <code>{code}</code>
        </pre>
      </div>
    );
  },
);
CodeBlock.displayName = "CodeBlock";
