"use client";

import * as React from "react";
import { cn } from "../../lib/cn";
import { Button } from "../button/button";

/** Pesan yang bisa dilokalkan untuk `FileUpload` (placeholder: `{name}`, `{max}`, `{maxFiles}`). */
export interface FileUploadMessages {
  /** Teks judul dropzone. Default: "Drag & drop files here or". */
  dropzone?: string;
  /** Label tombol pada dropzone. Default: "Choose file". */
  button?: string;
  /** Teks bantuan di bawah judul. Default: "Click or drag files to upload". */
  hint?: string;
  /** Label aksesibel tombol hapus file. */
  remove?: string;
  /** Pesan file terlalu besar. */
  tooLarge?: string;
  /** Pesan tipe file tidak sesuai `accept`. */
  invalidType?: string;
  /** Pesan melebihi batas jumlah file. */
  maxFiles?: string;
}

export interface FileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Daftar file terkontrol. */
  value?: File[];
  /** Daftar file awal saat tidak terkontrol. */
  defaultValue?: File[];
  /** Callback saat daftar file berubah. */
  onChange?: (files: File[]) => void;
  /** Filter tipe file (format atribut `accept`, mis. `image/*,.pdf`). */
  accept?: string;
  /** Izinkan lebih dari satu file. Default `false`. */
  multiple?: boolean;
  /** Batas ukuran per file dalam MB. */
  maxSizeMb?: number;
  /** Batas maksimum jumlah file. */
  maxFiles?: number;
  /** Nonaktifkan dropzone & input. */
  disabled?: boolean;
  /** Judul utama dropzone (menggantikan pesan `dropzone`). */
  label?: string;
  /** Teks bantuan (menggantikan pesan `hint`). */
  hint?: string;
  /** Label tombol pilih file (menggantikan pesan `button`). */
  buttonLabel?: string;
  /** Teks dwibahasa/lokal untuk pesan internal. */
  messages?: FileUploadMessages;
  /** Tampilkan daftar file terpilih. Default `true`. */
  showFileList?: boolean;
  /** Atribut `name` untuk input file (berguna pada submit form native). */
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

/** Format ukuran file (bytes) menjadi KB/MB yang ringkas. */
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** Cek apakah file cocok dengan string `accept` (mime, wildcard `image/*`, atau ekstensi `.pdf`). */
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

/** Ambil ekstensi file untuk badge (maks. 4 karakter). */
function fileExtension(name: string): string {
  const ext = name.includes(".") ? name.split(".").pop() ?? "" : "";
  return ext.slice(0, 4).toUpperCase() || "FILE";
}

/** Isi placeholder `{key}` pada template pesan. */
function template(text: string, vars: Record<string, string | number>): string {
  let result = text;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{${key}}`, String(value));
  }
  return result;
}

/**
 * Input upload file bergaya Sekar: dropzone dengan border tegas, tombol pilih
 * file, daftar file terpilih (nama, ukuran, hapus), validasi `accept`,
 * `maxSizeMb`, dan `maxFiles`.
 *
 * Mendukung mode terkontrol (`value` + `onChange`) maupun tidak terkontrol
 * (`defaultValue`). Dapat menerima klik, drag & drop, serta keyboard lewat
 * tombol pilih file.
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
