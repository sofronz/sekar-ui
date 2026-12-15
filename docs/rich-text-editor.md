# Rich Text Editor

`RichTextEditor` is a dependency-free rich text editor built on
`contenteditable` with a toolbar styled using Sekar tokens.

```tsx
import { useState } from "@sofronzz/sekar-ui";
import { RichTextEditor } from "@sofronzz/sekar-ui";

export function ArticleBody() {
  const [html, setHtml] = useState("<p>Hello <strong>Sekar</strong>!</p>");
  return (
    <RichTextEditor
      value={html}
      onChange={setHtml}
      placeholder="Write something…"
      minHeight={240}
    />
  );
}
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `string` | Controlled HTML value |
| `defaultValue` | `string` | Initial HTML for uncontrolled usage |
| `onChange` | `(html: string) => void` | Called on input/format changes |
| `placeholder` | `string` | Shown when content is empty |
| `disabled` | `boolean` | Disables editing and toolbar |
| `readOnly` | `boolean` | Hides toolbar and prevents editing |
| `minHeight` | `number \| string` | Minimum content height (`180` default) |
| `className` | `string` | Extra class on the outer wrapper |
| `aria-label` | `string` | Accessible name for the editor area |

Toolbar actions: bold, italic, underline, strikethrough, H2, H3, bullet list,
numbered list, quote, code block, insert link, clear formatting, undo, redo.

## Rendering content

Use `.k-prose` or `.k-editor-content` when rendering saved HTML outside the
editor:

```tsx
<article className="k-prose" dangerouslySetInnerHTML={{ __html: html }} />
```

## Security

`RichTextEditor` sanitizes pasted content at a baseline level (removes
`script`/`style`/`iframe`/`object`/`embed`, unknown tags, `on*` attributes,
and `javascript:` URLs). **Always sanitize HTML on the server** before
storing or re-rendering content authored by other users.

## Integrating Quill, TinyMCE, or Summernote

Sekar's bundled `styles.css` includes content and minimal chrome styling for
popular editors. No editor runtime is bundled — install the editor yourself.

### Quill

```tsx
import "quill/dist/quill.snow.css";

<div className="k-editor-quill">
  <div className="ql-editor k-editor-content" dangerouslySetInnerHTML={{ __html: html }} />
</div>
```

### TinyMCE

```tsx
import { Editor } from "@tinymce/tinymce-react";

<div className="k-editor-tinymce">
  <Editor
    initialValue={html}
    init={{
      body_class: "k-editor-content",
      content_style: "body { background: transparent; }",
    }}
  />
</div>
```

### Summernote

```tsx
import "summernote/dist/summernote-lite.css";

<div className="k-editor-summernote">
  <div id="summernote" />
</div>
```
