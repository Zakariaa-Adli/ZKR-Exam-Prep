# ZKR ExamPrep — Design System ("Alpine Precision")

## 1. Brand Foundation
Derived directly from the official brand assets:
- **Monogram**: `public/logo/ZKR-Monochrome Black.jpg` — sharp, architectural geometric letterforms. Integrated via `mix-blend-mode: multiply` (light) and `invert(1) mix-blend-mode: screen` (dark) so it sits natively on any surface without a bounding box.
- **Hero Visual**: `public/hero/hero.jpg` — sunlit alpine granite peaks at dawn against deep pine-indigo slopes and glacial snow.

## 2. Color Palette

### Light Theme ("Glacial Paper")
| Token | Hex | Role |
| --- | --- | --- |
| `--bg-canvas` | `#F7F8FB` | Primary page canvas (glacial snow) |
| `--bg-subtle` | `#EEF1F7` | Secondary surface, inputs, recessed panels |
| `--bg-surface` | `#FFFFFF` | Cards, modals, elevated containers |
| `--text-primary` | `#0E1525` | Headings and primary copy (deep pine-indigo) |
| `--text-secondary` | `#475573` | Supporting copy and metadata |
| `--accent-primary` | `#1E3A6E` | Primary actions, active states (alpine indigo) |
| `--accent-warm` | `#C85A32` | Alpenglow highlight, flags, editorial accent |

### Dark Theme ("Alpine Night")
| Token | Hex | Role |
| --- | --- | --- |
| `--bg-canvas` | `#0A0F1D` | Primary dark canvas (midnight treeline) |
| `--bg-subtle` | `#11192E` | Recessed surfaces and inputs |
| `--bg-surface` | `#162038` | Cards and interactive containers |
| `--text-primary` | `#F4F6FA` | Headings and primary copy |
| `--text-secondary` | `#9AA7C4` | Supporting copy and metadata |
| `--accent-primary` | `#6E8FE6` | Primary actions, focus rings (twilight periwinkle) |
| `--accent-warm` | `#F29C79` | Alpenglow highlight, flags, editorial accent |

### 4-Level Verification Semantics
| Level / Status | Light Text / Bg | Dark Text / Bg | Meaning |
| --- | --- | --- | --- |
| **L1 Official / L3 Verified / L4 Confirmed** | `#047857` / `rgba(5,150,105,0.09)` | `#34D399` / `rgba(16,185,129,0.14)` | Included in objective score |
| **L2 AI Proposed** | `#B45309` / `rgba(217,119,6,0.10)` | `#FBBF24` / `rgba(245,158,11,0.14)` | Unverified; excluded from score |
| **Disputed** | `#BE123C` / `rgba(225,29,72,0.09)` | `#FB7185` / `rgba(244,63,94,0.14)` | Source & AI disagree; side-by-side review |
| **Unanswered / Needs Review** | `#475573` / `rgba(71,85,115,0.09)` | `#9AA7C4` / `rgba(148,163,184,0.12)` | Awaiting key or human edit |

## 3. Typography
- **Display & Body**: `Plus Jakarta Sans` (with system sans fallback) — clean geometric precision with generous x-height for long exam questions.
- **Data & Monospace**: `JetBrains Mono` — `tabular-nums` for timers, scores, page references, and keyboard shortcuts.
- **Scale**: `h1` `clamp(26px, 3.5vw, 38px)` (`text-wrap: balance`), `h2` `22px–24px`, body `14.5px–15px` (`line-height: 1.6`, max measure `72ch` for reading).

## 4. Elevation, Borders & Motion
- **Borders**: Crisp `1px` hairline borders (`--border-subtle`, `--border-default`, `--border-strong`) for hierarchy instead of heavy drop shadows.
- **Focus Ring**: `0 0 0 3px var(--accent-glow)` with `2px` `--border-focus` outline for keyboard accessibility (`:focus-visible`).
- **Motion**: Compositor-only (`transform`, `opacity`) under `200ms ease-out`, respecting `prefers-reduced-motion: reduce`.
