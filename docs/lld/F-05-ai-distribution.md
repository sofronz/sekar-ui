# F-05 · AI-Consumable Distribution — LLD

> Fase 2 · Dependensi: F-03 (manifest), F-07 (docs).

## 1. Tujuan & Scope

Membuat komponen kita **dapat dikonsumsi mesin** (shadcn-style), supaya AI (v0/Cursor/Claude) menarik *punya kita* alih-alih generate dari nol. Moat utama era AI.

Scope: build registry, CLI `add`, prompt pack, (opsional) MCP server.
Bukan scope: UI komponen (F-03).

## 2. Dependensi
- Manifest `registry.json` per komponen (F-03).
- Build tool: Node script.

## 3. Struktur File
```
tools/cli/
├── src/index.ts            # entry: command `add`, `init`
├── src/commands/add.ts     # resolve & copy files + install deps
├── src/commands/init.ts    # tulis karina.json + base config
├── src/registry.ts         # fetch/parse registry
└── package.json
registry/                   # di-build dari packages/react (generated)
├── index.json              # katalog semua komponen
└── <name>.json             # manifest per komponen
mcp/                        # opsional
└── server.ts               # expose registry sebagai MCP tools
prompt/
└── karina.md               # prompt pack / design-system brief
```

## 4. Detail Teknis

### 4.1 Build registry
Script memindai `packages/react/src/components/*/registry.json` → gabung jadi `registry/index.json` + file per komponen. Sertakan `files` (isi kode) agar CLI bisa copy tanpa clone repo.

### 4.2 CLI `karina add <component>`
```ts
/** Tambah komponen ke project consumer: resolve deps, salin file, install package. */
export interface AddOptions { component: string; cwd: string; overwrite?: boolean; }
```
Alur: baca `karina.json` (path komponen/tailwind) → resolve `registryDependencies` rekursif → cek bentrok file → copy files → install `dependencies` (npm/pnpm/bun terdeteksi dari lockfile).

### 4.3 `karina init`
Tulis `karina.json` (paths, css entry, framework) + sisipkan import tokens/glass ke CSS entry.

### 4.4 Prompt pack (`prompt/karina.md`)
Brief ringkas: aturan visual (token, blur budget, kontras), daftar komponen, konvensi. Dirancang agar bisa di-`@`-inject ke prompt AI.

### 4.5 MCP server (opsional)
Expose tool `list_components` + `get_component(name)` agar AI agent bisa query registry langsung.

## 5. Alur / Control Flow
1. Dev: `karina init` → `karina add button dialog`.
2. CLI resolve registryDependencies (utils/tokens) → copy → install deps.
3. AI: baca `prompt/karina.md` + panggil registry/MCP → generate UI on-brand.

## 6. Edge Case & Mitigasi

| Edge case | Mitigasi |
|-----------|----------|
| Ada file sama di project | Prompt konfirmasi / `--overwrite`; default skip + warning. |
| Package manager tak dikenal | Fallback npm + instruksi manual. |
| registryDependencies siklus | Deteksi visited-set saat resolve. |
| Path alias beda per project | Baca `tsconfig` paths dari `karina.json`. |
| Monorepo | Deteksi workspace root + package target. |

## 7. Definition of Done
- [ ] `karina init` menulis config + import CSS.
- [ ] `karina add` menyalin komponen + deps + registryDependencies rekursif.
- [ ] `registry/index.json` ter-build dari manifest F-03.
- [ ] `prompt/karina.md` ada & lengkap.
- [ ] (Opsional) MCP server bisa list/get komponen.

## 8. Pertanyaan Terbuka
- Distribusi registry via static JSON di npm/CDN atau endpoint HTTP? → default: file JSON di paket npm `@karina/registry` + fallback fetch URL.
