# Stillspace

> A still space for thinking in writing — an open-source, local-first desktop
> alternative to Notion and Obsidian.

Stillspace is a fast, native desktop workspace that combines **Notion-style
block editing** with an **Obsidian-style knowledge graph**, while keeping every
note as **plain Markdown on your own disk**. No cloud. No account. No lock-in.

- **Native shell** — Tauri (Rust) core for OS-grade file IO and a tiny memory
  footprint, paired with a static Next.js UI.
- **Local-first storage** — notes auto-save as individual `.md` files in
  `%APPDATA%/Stillspace/vault`. Edit them anywhere; Stillspace picks it up.
- **Block editor** — TipTap with `/slash` commands, task lists, code blocks,
  and multi-column blocks, autosaving on every keystroke.
- **Knowledge graph** — a dependency-free `<canvas>` force graph renders
  bidirectional `[[wikilinks]]` at 60fps.
- **Command palette** — `Cmd/Ctrl+K` for instant note switching and body search.
- **Zero-config distribution** — one ~12 MB installer; a separate Vercel portal
  is purely a download showcase.

---

## Repository layout

```
stillspace/
├─ apps/
│  ├─ desktop/                 # Tauri + Next.js (static export) — the app
│  │  ├─ src/                  #   React UI (editor, graph, store, sidebar…)
│  │  ├─ src-tauri/            #   Rust core (commands, fs, vault, graph)
│  │  │  ├─ src/
│  │  │  ├─ assets/welcome.md  #   seeded into a fresh vault
│  │  │  ├─ Cargo.toml
│  │  │  └─ tauri.conf.json
│  │  ├─ next.config.mjs       #   output: "export" → bundled into the binary
│  │  └─ tailwind.config.ts
│  └─ web/                     # Vercel landing portal (download showcase)
│     └─ src/app/page.tsx
├─ packages/
│  └─ shared/                  # Cross-app TS types + pure markdown/graph helpers
│     └─ src/
│        ├─ types.ts           #   single source of truth, mirrored by Rust DTOs
│        ├─ markdown.ts        #   slugify, headings, wikilinks
│        └─ graph.ts           #   incremental graph builder
├─ turbo.json                  # task pipeline (build / dev / lint / typecheck)
├─ pnpm-workspace.yaml
└─ tsconfig.base.json          # strict shared TS config
```

The invariant that holds everything together: **`packages/shared/src/types.ts`
mirrors `src-tauri/src/ipc.rs` exactly.** Change one, change the other.

---

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | ≥ 20 | ships `npm`/`npx` |
| pnpm | ≥ 9 | `npm i -g pnpm` (or via Corepack) |
| Rust | ≥ 1.77 | stable toolchain (`rustup`) |
| Tauri prerequisites | — | Windows: MSVC build tools + WebView2; macOS: Xcode CLT; Linux: `webkit2gtk` etc. See the [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/) |

Verify:

```bash
node --version      # >= 20
pnpm --version      # >= 9
cargo --version     # >= 1.77
```

---

## Quick start

From the repo root:

```bash
# 1. Install everything across the workspace (turbo + all packages/apps).
pnpm install

# 2. Run the desktop app (Next dev server + Tauri window) in one command.
pnpm dev:desktop
```

`pnpm dev:desktop` runs `tauri dev`, which in turn boots the Next.js dev
server on `http://localhost:3000` and opens the native window against it. Hot
reload works for the UI; Rust changes rebuild the core automatically.

To run **just** the landing portal (the Vercel site) in isolation:

```bash
pnpm dev:web
```

---

## Building the desktop binary

```bash
# Produces a production static export of the UI, then compiles the Rust core
# and bundles the installer(s) defined in tauri.conf.json (MSI + NSIS).
pnpm --filter @stillspace/desktop build
```

Output lands in `apps/desktop/src-tauri/target/release/bundle/`. Double-click
the installer and you're done — the app resolves or creates the vault at
`%APPDATA%/Stillspace/vault` on first run and seeds a welcome note.

### Where is my data?

Notes are plain files. The welcome note explicitly tells the user, and the
Rust core exposes a `reveal_in_explorer` command so any future "Open vault
folder" button is one IPC call away.

| OS | Vault path |
| --- | --- |
| Windows | `%APPDATA%\Stillspace\vault` |
| macOS | `~/Library/Application Support/Stillspace/vault` |
| Linux | `$XDG_DATA_HOME/Stillspace/vault` (~/.local/share/…) |

Each note is `<slug>.md` paired with a `<slug>.meta.json` sidecar holding
the id, created timestamp, tags, and pinned flag. The body is the single
source of truth; backlinks are derived from `[[wikilinks]]` on the fly.

---

## Deploying the web portal

The `apps/web` package is a standard Next.js app. On Vercel:

1. Import the repo.
2. Set **Root Directory** to `apps/web`.
3. Build command `pnpm build`, install command `pnpm install`. The included
   `vercel.json` already encodes these, so you can also just click "Deploy."
4. Set `NEXT_PUBLIC_STILLSPACE_VERSION` / `NEXT_PUBLIC_DOWNLOAD_URL` if you
   want to override the constants in `packages/shared`.

Nothing dynamic runs server-side — the page is fully static, so it costs
essentially nothing to host.

---

## Architecture

### Data flow

```
                ┌──────────────────────────────────────────────┐
 React UI ──▶   │  Zustand store  ──debounce──▶  ipc (typed)   │
 (editor,       │  (useStore.ts)                 (lib/tauri.ts)│
  graph, …)     └──────────────────────────┬───────────────────┘
                invokes (Cmd/Ctrl+K, save)  │  Tauri IPC
                                            ▼
                          ┌─────────────────────────────────┐
                          │  Rust core (src-tauri/src)       │
                          │   commands.rs  →  vault.rs       │
                          │                   ├─ fs.rs       │
                          │                   ├─ markdown.rs │
                          │                   └─ graph.rs    │
                          └────────────┬────────────────────┘
                                       │ tokio::fs
                                       ▼
                            local vault (plain .md + .meta.json)
```

### Why this shape

- **Rust owns the disk.** Every read/write is async, off the UI thread, and
  validated by `fs::join_safe` so the frontend can never escape the vault.
  Writes are atomic (temp file + rename) so a crash never leaves a truncated
  note.
- **TypeScript owns the experience.** The UI is a static export bundled into
  the binary; no Node runtime ships with the app. The Zustand store is the
  single client-side source of truth and recomputes the graph incrementally on
  every edit so the graph "follows your cursor."
- **Shared types prevent drift.** `packages/shared` is the contract. The Rust
  DTOs in `ipc.rs` are the mirror; the `CommandResult<T>` discriminated union
  means errors are values, never thrown across the boundary.

### Performance notes

- The graph is a hand-rolled Barnes-Hut-lite force simulation on a single
  `<canvas>`. O(N²) per frame is fine for personal vaults (a few thousand
  notes); no graph library means ~zero bundle weight.
- Autosave debounces at 400ms and uses a monotonic token to discard stale
  responses, so rapid typing never races itself.
- The sidebar tree is driven entirely by directory scanning — there is no
  separate index to keep in sync.

---

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd + K` | Open command palette |
| `Ctrl/Cmd + \` | Toggle sidebar |
| `Ctrl/Cmd + E` | Editor panel |
| `Ctrl/Cmd + G` | Graph panel |
| `/` (empty line) | Insert a block |
| `[[ … ]]` | Create/navigate a wikilink |

---

## Scripts

From the repo root:

```bash
pnpm dev            # run every workspace's dev task in parallel (turbo)
pnpm dev:desktop    # Tauri + Next dev (the actual app)
pnpm dev:web        # landing portal only
pnpm build          # build all workspaces
pnpm typecheck      # tsc --noEmit across the workspace
pnpm lint           # eslint across the workspace
pnpm clean          # remove all build artifacts + node_modules
```

---

## Contributing

Stillspace is MIT licensed and contributions are welcome. Before opening a PR:

1. `pnpm typecheck` passes.
2. Rust core compiles cleanly: `cargo check` in `apps/desktop/src-tauri`.
3. If you change a type in `packages/shared/src/types.ts`, mirror it in
   `src-tauri/src/ipc.rs` (and vice-versa).

See `LICENSE` for the full text.

---

## Roadmap

- [ ] Multi-column block layout
- [ ] macOS & Linux installers
- [ ] Full-text search index (likely `tantivy` in the Rust core)
- [ ] Plugin API for custom editor blocks
- [ ] Optional encrypted-sync transport (still local-first by default)
