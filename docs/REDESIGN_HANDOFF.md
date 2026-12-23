# ZKR ExamPrep V2 — Unslop Design Transformation Handoff

**Branch:** `feature/unslop-design-v2`  
**Date:** 2026-12-23

---

## 1. V1 Audit Findings (Why V2 Was Needed)
- `public/hero/hero.jpg` was confined to a single rounded box on the landing page and disappeared on all other routes.
- V1 still relied on repetitive SaaS card grids (2×2 mode cards, 4 workflow cards, boxed glassmorphic verification items).
- Mobile header wrapped to 3 rows on `390px`/`360px` and clipped the rightmost `Analytics` tab.
- Light-mode `.btn.warm` used dark text on burnt terracotta (`#C2522B`), lowering contrast.

---

## 2. V2 Creative Direction ("Alpine Atelier")
- **Persistent Global Hero Backdrop (`components/GlobalBackdrop.tsx`):** `public/hero/hero.jpg` now anchors the entire application with route-aware treatments (`landing`, `workspace`, and distraction-free `focus` mode for Exam Simulator & Question Review).
- **Editorial Typography:** Paired serif display (`--font-display`) for headlines and score callouts with humanist sans (`--font-sans`) and monospace (`--font-mono`) `tabular-nums`, 100% offline-safe.
- **Unslop Layout Variety:** Replaced boxed landing cards with an open editorial split, a hairline-ruled 4-Level Verification Ledger, and a hairline-divided 4-step workflow index; replaced the active dashboard's 2×2 card grid with an asymmetric `.workspace-grid` + `.action-list`.
- **Navigation & Mobile Polish:** Switched to an editorial underline nav bar; refined mobile (`<=768px`, `390px`, `360px`) into a clean 2-row header with unclipped nav links and larger tap targets; fixed light-mode `.btn.warm` text color to `#FFFFFF`.

---

## 3. Quality Assurance Results
Executed after final edits:
- `npm test` (`vitest run`): **19 test files, 166 tests passed, 0 failed**.
- `npx tsc --noEmit`: **0 errors**.
- `npm run lint`: **0 ESLint warnings, 0 errors**.
- `npm run build`: **Succeeded** (10/10 static pages, 6 dynamic API routes).
- **Visual QA (`http://localhost:3000`):** Verified Desktop Dark & Light (`1280×800`), Upload, Flashcards, Analytics, Command Palette (`Ctrl+K`), Settings Modal, and Mobile (`390×844`, `360×780`).
