"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { Button } from "../button/button";

/** Localizable messages for `FileUpload` (placeholders: `{name}`, `{max}`, `{maxFiles}`). */
export interface FileUploadMessages {
  /** Dropzone heading text. Default: "Drag & drop files here or". */
  dropzone?: string;
  /** Button label on the dropzone. Default: "Choose file". */
  button?: string;
  /** Helper text under the heading. Default: "Click or drag files to upload". */
  hint?: string;
  /** Accessible label for the remove-file button. */
  remove?: string;
  /** Message when a file is too large. */
  tooLarge?: string;
  /** Message when a file type does not match `accept`. */
  invalidType?: string;
  /** Message when the file count limit is exceeded. */
  maxFiles?: string;
}

export interface FileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled file list. */
  value?: File[];
  /** Initial file list when uncontrolled. */
  defaultValue?: File[];
  /** Callback fired when the file list changes. */
  onChange?: (files: File[]) => void;
  /** File type filter (same format as the `accept` attribute, e.g. `image/*,.pdf`). */
  accept?: string;
  /** Allow more than one file. Default `false`. */
  multiple?: boolean;
  /** Maximum size per file in MB. */
  maxSizeMb?: number;
  /** Maximum number of files. */
  maxFiles?: number;
  /** Disable the dropzone & input. */
  disabled?: boolean;
  /** Main dropzone heading (overrides the `dropzone` message). */
  label?: string;
  /** Helper text (overrides the `hint` message). */
  hint?: string;
  /** Choose-file button label (overrides the `button` message). */
  buttonLabel?: string;
  /** Localized/bilingual strings for internal messages. */
  messages?: FileUploadMessages;
  /** Show the selected file list. Default `true`. */
  showFileList?: boolean;
  /** `name` attribute for the file input (useful for native form submission). */
  name?: string;
}

const DEFAULT_MESSAGES: Required<FileUploadMessages> = {
  dropzone: "Drag & drop files here or",
  button: "Choose file",
  hint: "Click or drag files to upload",
  remove: "Remove file",
  tooLarge: "{name} is larger than {max} MB",
  invalidType: "{name} is not an accepted file type",
  maxFiles: "You can add at most {maxFiles} files",
};

/** Format a file size (bytes) into a compact KB/MB string. */
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** Check whether a file matches the `accept` string (mime, `image/*` wildcard, or `.pdf` extension). */
export function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  const patterns = accept
    .split(",")
    .map((pattern) => pattern.trim().toLowerCase())
    .filter(Boolean);
  if (patterns.length === 0) return true;
  const type = (file.type || "").toLowerCase();
  const name = file.name.toLowerCase();
  return patterns.some((pattern) => {
    if (pattern.startsWith(".")) return name.endsWith(pattern);
    if (pattern.endsWith("/*")) return type.startsWith(pattern.slice(0, -1));
    return type === pattern;
  });
}

/** Get the file extension for the badge (max 4 characters). */
function fileExtension(name: string): string {
  const ext = name.includes(".") ? name.split(".").pop() ?? "" : "";
  return ext.slice(0, 4).toUpperCase() || "FILE";
}

/** Fill `{key}` placeholders in a message template. */
function template(text: string, vars: Record<string, string | number>): string {
  let result = text;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{${key}}`, String(value));
  }
  return result;
}

/**
 * Sekar-style file upload input: dropzone with a strong border, choose-file
 * button, selected file list (name, size, remove), and validation for `accept`,
 * `maxSizeMb`, and `maxFiles`.
 *
 * Supports controlled (`value` + `onChange`) and uncontrolled (`defaultValue`)
 * modes. Accepts click, drag & drop, and keyboard via the choose-file button.
 */
export const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      value: controlled,
      defaultValue = [],
      onChange,
      accept,
      multiple = false,
      maxSizeMb,
      maxFiles,
      disabled = false,
      label,
      hint,
      buttonLabel,
      messages,
      showFileList = true,
      name,
      className,
      ...props
    },
    ref,
  ) => {
    const inputId = React.useId();
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [uncontrolled, setUncontrolled] = React.useState<File[]>(defaultValue);
    const files = controlled ?? uncontrolled;
    const [dragging, setDragging] = React.useState(false);
    const [errors, setErrors] = React.useState<string[]>([]);

    const msg = { ...DEFAULT_MESSAGES, ...messages };

    const commit = (next: File[]) => {
      if (controlled === undefined) setUncontrolled(next);
      onChange?.(next);
    };

    const addFiles = (incoming: FileList | File[]) => {
      if (disabled) return;
      const list = Array.from(incoming);
      if (list.length === 0) return;

      const nextErrors: string[] = [];
      const accepted: File[] = [];

      for (const file of list) {
        if (!matchesAccept(file, accept)) {
          nextErrors.push(template(msg.invalidType, { name: file.name }));
          continue;
        }
        if (maxSizeMb !== undefined && file.size > maxSizeMb * 1024 * 1024) {
          nextErrors.push(template(msg.tooLarge, { name: file.name, max: maxSizeMb }));
          continue;
        }
        accepted.push(file);
      }

      if (accepted.length === 0) {
        setErrors(nextErrors);
        return;
      }

      let next: File[];
      if (multiple) {
        next = [...files, ...accepted];
        if (maxFiles !== undefined && next.length > maxFiles) {
          next = next.slice(0, maxFiles);
          nextErrors.push(template(msg.maxFiles, { maxFiles }));
        }
      } else {
        next = [accepted[0]!];
      }

      setErrors(nextErrors);
      commit(next);
    };

    const openPicker = () => {
      if (disabled) return;
      inputRef.current?.click();
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) addFiles(event.target.files);
      event.target.value = "";
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragging(false);
      if (event.dataTransfer?.files) addFiles(event.dataTransfer.files);
    };

    const removeAt = (index: number) => {
      if (disabled) return;
      setErrors([]);
      commit(files.filter((_, i) => i !== index));
    };

    return (
      <div
        ref={ref}
        data-slot="file-upload"
        className={cn("flex flex-col gap-2", className)}
        {...props}
      >
        <div
          onClick={openPicker}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "k-panel-alt flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed px-4 py-6 text-center transition-[border-color,background-color,box-shadow] duration-150 focus-within:border-accent-strong focus-within:shadow-pop-lg",
            dragging ? "border-accent-strong bg-accent-soft" : "border-border-strong",
            disabled && "pointer-events-none opacity-50",
          )}
        >
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={handleInputChange}
            className="sr-only"
            tabIndex={-1}
          />
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-border-strong bg-surface text-accent-strong shadow-pop-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width={20}
              height={20}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16V4" />
              <path d="m7 9 5-5 5 5" />
              <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
          </span>
          <div className="flex flex-col gap-0.5">
            <p className="font-display text-sm font-semibold text-content">
              {label ?? msg.dropzone}
            </p>
            <p className="text-xs text-content-muted">{hint ?? msg.hint}</p>
          </div>
          <Button size="sm" variant="primary" disabled={disabled} tabIndex={-1}>
            {buttonLabel ?? msg.button}
          </Button>
        </div>

        {errors.length > 0 ? (
          <div role="alert" className="flex flex-col gap-1">
            {errors.map((error, index) => (
              <p key={index} className="text-xs font-semibold text-danger-text">
                {error}
              </p>
            ))}
          </div>
        ) : null}

        {showFileList && files.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${index}`}
                className="k-panel flex items-center gap-2 rounded-md p-2"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-border bg-surface-alt font-display text-[10px] font-bold uppercase tracking-wide text-content-muted">
                  {fileExtension(file.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-semibold text-content">
                    {file.name}
                  </p>
                  <p className="text-[11px] text-content-muted">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                {!disabled ? (
                  <button
                    type="button"
                    aria-label={`${msg.remove}: ${file.name}`}
                    title={msg.remove}
                    onClick={() => removeAt(index)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-transparent text-content-muted transition-colors hover:border-border-strong hover:bg-surface-alt hover:text-content focus-visible:outline-none focus-visible:border-border-strong"
                  >
                    ×
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  },
);
FileUpload.displayName = "FileUpload";
