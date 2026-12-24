# ZKR ExamPrep V2 — Design System ("Alpine Atelier")

## 1. Brand Foundation
Derived directly from the official brand assets:
- **Official Brand Monogram**: `public/logo/ZKR-Monochrome Black.jpg` rendered via `components/ui/BrandLogo.tsx` using theme-adaptive blend modes (`mix-blend-mode: multiply` in light mode, `invert(1) mix-blend-mode: screen` in dark mode).
- **Favicons & App Icons (Derived from Official Monogram)**: Multi-resolution `app/favicon.ico` & `public/favicon.ico` (16/32/48), `app/icon.png` (512×512), `app/apple-touch-icon.png` & `public/apple-touch-icon.png` (180×180), `public/icons/favicon-{16,32,48}.png`, `public/icons/icon-{192,512}.png`, and `app/manifest.ts`.
- **Persistent Hero Canvas**: `public/hero/hero.jpg` — sunlit alpine granite peaks at dawn rendered as a full-viewport atmospheric backdrop (`components/GlobalBackdrop.tsx`) with three adaptive treatments:
  - **Landing (`--landing`)**: Crisp alpine ridge & alpenglow sky (`opacity: 0.52` dark / `0.42` light) behind open editorial typography.
  - **Workspace (`--workspace`)**: Softly diffused alpine horizon (`opacity: 0.22` dark / `0.18` light, `blur(2px)`) for Dashboard, Upload, Flashcards, and Analytics.
  - **Focus (`--focus`)**: Distraction-free ambient tint (`opacity: 0.08`, `blur(6px)`) for Exam Simulator and Question Review.

## 2. Color Palette

### Light Theme ("Glacial Paper")
| Token | Hex | Role |
| --- | --- | --- |
| `--bg-canvas` | `#F4F6FA` | Primary page canvas |
| `--bg-surface-solid` | `#FFFFFF` | Solid reading sheets & simulator |
| `--text-primary` | `#0D1424` | Headings and primary copy |
| `--text-secondary` | `#43516E` | Supporting copy and metadata |
| `--accent-primary` | `#1E3A6E` | Primary actions, active states |
| `--accent-warm` | `#C2522B` | Alpenglow CTA (with `#FFFFFF` text), active nav underline, flags |

### Dark Theme ("Alpine Night")
| Token | Hex | Role |
| --- | --- | --- |
| `--bg-canvas` | `#090E1A` | Primary dark canvas |
| `--bg-surface-solid` | `#121C32` | Solid reading sheets & simulator |
| `--text-primary` | `#F3F6FB` | Headings and primary copy |
| `--text-secondary` | `#A7B4CF` | Supporting copy and metadata |
| `--accent-primary` | `#5B80E3` | Primary actions, focus rings |
| `--accent-warm` | `#F29C79` | Alpenglow CTA (with `#0D1424` text), active nav underline, flags |

## 3. Typography (100% Offline-Safe)
- **Editorial Display (`--font-display`)**: `"Newsreader", "Iowan Old Style", "Georgia", "Palatino Linotype", serif` — used for editorial hero headlines, page headers, and score callouts.
- **UI & Body (`--font-sans`)**: `"Segoe UI Variable Text", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Data & Monospace (`--font-mono`)**: `"Cascadia Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — `tabular-nums` for timers, scores, and verification codes.

## 4. Layout & Motion Principles
- **Editorial Restraint**: Prefer hairline-ruled ledgers (`.verification-ledger`), workflow indices (`.workflow-index`), and interactive action lists (`.action-list`) over repetitive card grids.
- **Accessibility & Motion**: `:focus-visible` design-system outlines, 2-row responsive mobile header (`<=768px`), and `prefers-reduced-motion: reduce` support.
