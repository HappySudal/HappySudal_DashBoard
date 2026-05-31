# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HappySudal_HQ is a corporate dashboard SPA for the HappySudal organization, built to run on Google AI Studio. It displays a unified schedule/calendar, project tracking dashboard, and email inbox across three views.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server on port 3000 (0.0.0.0)
npm run build        # Production build to dist/
npm run preview      # Preview production build
npm run lint         # Type-check only (tsc --noEmit) — no test suite exists
npm run clean        # Remove dist/
```

**Environment setup:** Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to a valid Gemini API key before running.

## Architecture

Single-page React 19 app. Navigation state lives entirely in `App.tsx` as a `currentView` string (`'schedule'` | `'dashboard'` | `'inbox'`). `Navbar` calls `onViewChange` to switch views; `App` renders the matching component inside a Framer Motion `AnimatePresence` for crossfade transitions.

```
App.tsx          → root layout (fixed Navbar, animated main, fixed footer)
  Navbar.tsx     → top bar with tab navigation and live clock
  ScheduleView   → default view: timeline/calendar toggle, task lists, infrastructure widget
  DashboardView  → project manifest table + stat cards, all data in local useState
  InboxView      → four email account panels, compose modal
src/lib/utils.ts → cn() helper (clsx + tailwind-merge)
src/index.css    → Tailwind v4 theme tokens and Google Fonts imports
```

All data is static mock data held in `useState` — there is no backend, API calls, or persistence. The `@google/genai` package is installed but not yet wired up.

## Styling System

Tailwind CSS v4 via `@tailwindcss/vite`. Custom design tokens are declared in `src/index.css` under `@theme` — use these instead of raw hex values:

| Token | Role |
|---|---|
| `brand-primary` (`#131b2e`) | Main dark navy — headings, primary buttons |
| `brand-accent` (`#f83256`) | Red accent — CTAs, alerts, active indicators |
| `brand-dim` (`#bec6e0`) | Muted blue-grey |
| `brand-slate` (`#3a485c`) | Mid-tone slate |
| `surface-base` | Page background |
| `surface-low` / `surface-high` / `surface-card` | Layered surface hierarchy |
| `on-surface` / `on-surface-variant` | Text colors |

Two font families: `font-sans` (Inter, body text) and `font-headline` (Plus Jakarta Sans, headings/labels). Use `font-headline` for all titles, nav labels, and metric callouts.

Use the `cn()` utility from `src/lib/utils.ts` for all conditional class merging.

## Key Conventions

- **Animations:** Import from `motion/react` (not `framer-motion`). Use `AnimatePresence` with `mode="wait"` for view transitions, `layoutId` for shared element animations (e.g., active tab underline).
- **Icons:** `lucide-react` only.
- **Path alias:** `@` resolves to the project root — use `@/src/...` for cross-directory imports.
- **Type checking is the only CI gate** — `npm run lint` runs `tsc --noEmit`. There are no unit or integration tests.
- **HMR:** Disabled in AI Studio via `DISABLE_HMR=true` env var; do not modify HMR config.
- **`referrerPolicy="no-referrer"`** is set on all `<img>` tags — maintain this for external image sources (picsum, Google user content).
