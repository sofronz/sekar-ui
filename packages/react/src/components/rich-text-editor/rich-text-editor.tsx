"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface RichTextEditorProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** HTML konten (mode terkontrol). */
  value?: string;
  /** HTML awal saat tidak terkontrol. */
  defaultValue?: string;
  /** Callback saat konten berubah (menerima HTML). */
  onChange?: (html: string) => void;
  /** Teks placeholder saat konten kosong. */
  placeholder?: string;
  /** Nonaktifkan editor & toolbar. */
  disabled?: boolean;
  /** Mode baca saja (toolbar disembunyikan). */
  readOnly?: boolean;
  /** Tinggi minimal area konten (px atau CSS length). Default 180. */
  minHeight?: number | string;
}

type ToolbarAction =
  | "bold"
  | "italic"
  | "underline"
  | "strikeThrough"
  | "formatH2"
  | "formatH3"
  | "unorderedList"
  | "orderedList"
  | "blockquote"
  | "pre"
  | "link"
  | "undo"
  | "redo"
  | "clear";

interface ToolbarButton {
  action: ToolbarAction;
  /** Glyph yang ditampilkan. */
  glyph: string;
  /** Nama aksesibel. */
  label: string;
  /** Kelas tambahan untuk glyph (mis. bold/italic). */
  glyphClassName?: string;
}

const TOOLBAR: ToolbarButton[][] = [
  [
    { action: "bold", glyph: "B", label: "Bold", glyphClassName: "font-bold" },
    { action: "italic", glyph: "I", label: "Italic", glyphClassName: "italic" },
    { action: "underline", glyph: "U", label: "Underline", glyphClassName: "underline" },
    { action: "strikeThrough", glyph: "S", label: "Strikethrough", glyphClassName: "line-through" },
  ],
  [
    { action: "formatH2", glyph: "H2", label: "Heading 2" },
    { action: "formatH3", glyph: "H3", label: "Heading 3" },
  ],
  [
    { action: "unorderedList", glyph: "•≡", label: "Bullet list" },
    { action: "orderedList", glyph: "1≡", label: "Numbered list" },
    { action: "blockquote", glyph: "❝", label: "Quote" },
    { action: "pre", glyph: "</>", label: "Code block" },
  ],
  [
    { action: "link", glyph: "🔗", label: "Insert link" },
    { action: "clear", glyph: "⌫", label: "Clear formatting" },
    { action: "undo", glyph: "↶", label: "Undo" },
    { action: "redo", glyph: "↷", label: "Redo" },
  ],
];

const ALLOWED_TAGS = new Set([
  "P", "BR", "STRONG", "B", "EM", "I", "U", "S", "STRIKE", "DEL",
  "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE",
  "PRE", "CODE", "A", "IMG", "HR", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD",
]);

const SAFE_ATTRS = new Set(["href", "src", "alt", "title", "target", "rel", "colspan", "rowspan"]);

/**
 * Bersihkan HTML hasil paste agar aman ditampilkan di editor.
 *
 * Menghapus elemen berbahaya (script/style/iframe/object/embed), tag yang
 * tidak dikenal (diganti teksnya), serta atribut `on*` dan URL `javascript:`.
 * Ini hanya lapisan baseline; consumer tetap wajib sanitasi di server.
 *
 * @param html HTML mentah dari paste.
 * @returns HTML bersih yang aman ditempel ke editor.
 */
export function sanitizeRichText(html: string): string {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild;
  if (!root) return "";

  const clean = (node: Element) => {
    for (const child of Array.from(node.children)) {
      const tag = child.tagName;
      if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "LINK", "META"].includes(tag)) {
        child.remove();
        continue;
      }
      clean(child);
      if (!ALLOWED_TAGS.has(tag)) {
        const parent = child.parentNode;
        if (parent) {
          while (child.firstChild) parent.insertBefore(child.firstChild, child);
          child.remove();
          continue;
        }
      }
      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        const value = attr.value.trim().toLowerCase();
        if (!SAFE_ATTRS.has(name)) {
          child.removeAttribute(attr.name);
        } else if ((name === "href" || name === "src") && value.startsWith("javascript:")) {
          child.removeAttribute(attr.name);
        }
      }
      if (tag === "A") {
        child.setAttribute("rel", "noopener noreferrer");
      }
    }
  };

  clean(root);
  return root.innerHTML;
}

/** Jalankan perintah format pada dokumen dengan aman (bila tersedia). */
function exec(command: string, value?: string): boolean {
  try {
    if (typeof document === "undefined" || typeof document.execCommand !== "function") {
      return false;
    }
    return document.execCommand(command, false, value);
  } catch {
    return false;
  }
}

/** Cek status aktif perintah format. */
function queryState(command: string): boolean {
  try {
    return typeof document !== "undefined" && !!document.queryCommandState?.(command);
  } catch {
    return false;
  }
}

/** Ambil nama block aktif (`h2`, `h3`, `blockquote`, `pre`). */
function queryBlock(): string {
  try {
    return (document.queryCommandValue?.("formatBlock") ?? "").toLowerCase().replace(/[<>]/g, "");
  } catch {
    return "";
  }
}

/**
 * Editor teks kaya ringan tanpa dependency eksternal.
 *
 * Toolbar menyediakan format dasar (bold/italic/underline/strike, heading
 * H2/H3, list, quote, code block, link, clear formatting, undo/redo). Konten
 * berupa string HTML dan dapat dirender di luar editor memakai class
 * `.k-prose` / `.k-editor-content`.
 *
 * Catatan keamanan: HTML yang dihasilkan tidak disanitasi untuk penyimpanan;
 * lakukan sanitasi di server sebelum menampilkan konten dari pengguna lain.
 */
export const RichTextEditor = React.forwardRef<HTMLDivElement, RichTextEditorProps>(
  (
    {
      value: controlled,
      defaultValue = "",
      onChange,
      placeholder,
      disabled = false,
      readOnly = false,
      minHeight = 180,
      className,
      "aria-label": ariaLabel = "Rich text editor",
      ...props
    },
    ref,
  ) => {
    const editorRef = React.useRef<HTMLDivElement | null>(null);
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const html = controlled ?? uncontrolled;
    const [active, setActive] = React.useState<Record<string, boolean>>({});
    const [block, setBlock] = React.useState("");
    const editable = !disabled && !readOnly;

    const setEditorRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        editorRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    // Sinkronkan HTML eksternal ke DOM hanya bila berbeda (mencegah caret jump).
    React.useEffect(() => {
      const el = editorRef.current;
      if (!el) return;
      if (el.innerHTML !== html) {
        el.innerHTML = html;
      }
    }, [html]);

    const syncFromEditor = React.useCallback(() => {
      const el = editorRef.current;
      if (!el) return;
      const next = el.innerHTML;
      if (controlled === undefined) setUncontrolled(next);
      onChange?.(next);
    }, [controlled, onChange]);

    const refreshState = React.useCallback(() => {
      if (typeof document === "undefined") return;
      const el = editorRef.current;
      if (!el) return;
      const selection = document.getSelection();
      const anchor = selection?.anchorNode;
      const inside = !!anchor && (anchor === el || el.contains(anchor));
      if (!inside) return;
      setActive({
        bold: queryState("bold"),
        italic: queryState("italic"),
        underline: queryState("underline"),
        strikeThrough: queryState("strikeThrough"),
        unorderedList: queryState("insertUnorderedList"),
        orderedList: queryState("insertOrderedList"),
      });
      setBlock(queryBlock());
    }, []);

    React.useEffect(() => {
      if (!editable || typeof document === "undefined") return;
      document.addEventListener("selectionchange", refreshState);
      return () => document.removeEventListener("selectionchange", refreshState);
    }, [editable, refreshState]);

    const focusEditor = () => {
      editorRef.current?.focus();
    };

    const runAction = (action: ToolbarAction) => {
      if (!editable) return;
      focusEditor();
      switch (action) {
        case "bold":
        case "italic":
        case "underline":
        case "strikeThrough":
        case "unorderedList":
        case "orderedList":
        case "undo":
        case "redo":
          exec(action);
          break;
        case "formatH2":
          exec("formatBlock", block === "h2" ? "<p>" : "<h2>");
          break;
        case "formatH3":
          exec("formatBlock", block === "h3" ? "<p>" : "<h3>");
          break;
        case "blockquote":
          exec("formatBlock", block === "blockquote" ? "<p>" : "<blockquote>");
          break;
        case "pre":
          exec("formatBlock", block === "pre" ? "<p>" : "<pre>");
          break;
        case "link": {
          const selection = document.getSelection();
          const selectedText = selection?.toString() ?? "";
          const url =
            typeof window !== "undefined" && typeof window.prompt === "function"
              ? window.prompt("URL", "https://")
              : null;
          if (url && selectedText) {
            exec("createLink", url);
          } else if (url) {
            exec("insertHTML", `<a href="${url.replace(/"/g, "&quot;")}">${url}</a>`);
          }
          break;
        }
        case "clear":
          exec("removeFormat");
          exec("unlink");
          exec("formatBlock", "<p>");
          break;
      }
      refreshState();
      syncFromEditor();
    };

    const handleInput = () => {
      syncFromEditor();
      refreshState();
    };

    const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
      if (!editable) return;
      event.preventDefault();
      const htmlData = event.clipboardData.getData("text/html");
      const textData = event.clipboardData.getData("text/plain");
      if (htmlData) {
        exec("insertHTML", sanitizeRichText(htmlData));
      } else if (textData) {
        exec("insertText", textData);
      }
      syncFromEditor();
    };

    const isEmpty = html.replace(/<br\s*\/?>/gi, "").replace(/<[^>]*>/g, "").trim() === "";
    const editorStyle: React.CSSProperties = {
      minHeight: typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    };

    return (
      <div
        data-slot="rich-text-editor"
        className={cn(
          "k-panel-alt overflow-hidden rounded-md border-2 border-border transition-[box-shadow,border-color] duration-150 focus-within:border-accent-strong focus-within:shadow-pop-lg",
          disabled && "pointer-events-none opacity-50",
          className,
        )}
        {...props}
      >
        {!readOnly ? (
          <div
            role="toolbar"
            aria-label="Text formatting"
            className="flex flex-wrap items-center gap-1 border-b-2 border-border bg-surface p-1.5"
          >
            {TOOLBAR.map((group, groupIndex) => (
              <React.Fragment key={groupIndex}>
                {groupIndex > 0 ? (
                  <span aria-hidden className="mx-0.5 h-6 w-px bg-border" />
                ) : null}
                {group.map((button) => {
                  const pressed =
                    active[button.action] === true ||
                    (button.action === "formatH2" && block === "h2") ||
                    (button.action === "formatH3" && block === "h3") ||
                    (button.action === "blockquote" && block === "blockquote") ||
                    (button.action === "pre" && block === "pre");
                  return (
                    <button
                      key={button.action}
                      type="button"
                      title={button.label}
                      aria-label={button.label}
                      aria-pressed={pressed}
                      disabled={disabled}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => runAction(button.action)}
                      className={cn(
                        "inline-flex h-8 min-w-8 items-center justify-center rounded-md border-2 px-1.5 font-display text-xs font-semibold leading-none transition-colors focus-visible:outline-none",
                        pressed
                          ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                          : "border-transparent text-content-muted hover:border-border-strong hover:bg-surface-alt hover:text-content",
                      )}
                    >
                      <span className={button.glyphClassName}>{button.glyph}</span>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        ) : null}

        <div className="relative">
          {isEmpty && placeholder && editable ? (
            <span
              aria-hidden
              className="pointer-events-none absolute left-3 top-2 font-display text-sm text-content-muted"
            >
              {placeholder}
            </span>
          ) : null}
          <div
            ref={setEditorRef}
            role="textbox"
            aria-multiline="true"
            aria-label={ariaLabel}
            aria-readonly={readOnly || undefined}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : 0}
            contentEditable={editable}
            suppressContentEditableWarning
            onInput={handleInput}
            onBlur={syncFromEditor}
            onKeyUp={refreshState}
            onMouseUp={refreshState}
            onPaste={handlePaste}
            className="k-editor-content k-editor-input w-full px-3 py-2 text-sm leading-relaxed text-content focus:outline-none"
            style={editorStyle}
          />
        </div>
      </div>
    );
  },
);
RichTextEditor.displayName = "RichTextEditor";
