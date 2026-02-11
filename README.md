# Drupal CMS Extend Redesign — Prototype

A non-working React prototype of a proposed redesign for the Drupal CMS module management experience (the `/admin/modules` "Extend" page).

## What This Is

The current Drupal CMS Extend page presents a single flat list of checkboxes grouped by package. It works, but it doesn't scale well for sites with 200+ modules, and it doesn't help site builders understand their module landscape.

This prototype reimagines the Extend page as a **multi-mode interface** with four purpose-driven views:

- **Dashboard** — High-level metrics (total installed, enabled, needing attention, categories) with a module groups grid and alert banner
- **Browse** — Search and discover new modules by category, with featured module cards and install actions
- **Manage** — Audit enabled modules with dependency awareness, safety tags ("Safe to Disable", "Required"), and disable/can't-disable actions
- **Cleanup** — Identify deprecated and experimental modules, with bulk uninstall tooling and per-module safety analysis

Plus a **Category Detail** drill-down view (e.g. "Performance & Caching") showing available modules with install counts and metadata.

All views share a sidebar with the Drupal CMS branding and navigation between modes.

## Design Source

The designs were created in [Pencil](https://pencil.com) and are stored in `DOC/extend.pen`. The React components in `src/ExtendApp.tsx` were generated from those designs, faithfully reproducing the layout, typography, colors, and content.

## Design Details

- **Fonts:** Space Grotesk (headings), Inter (body)
- **Colors:** `#E42313` (Drupal red), `#0D0D0D` (near-black), `#7A7A7A` (secondary text), `#22C55E` (safe/green badges), `#E8E8E8` (borders)
- **Layout:** 1440px wide, 240px sidebar, flexible content area

## Running Locally

```bash
npm install
npm run dev
```

Opens at `localhost:5173`. Click the sidebar nav to switch between Dashboard, Browse, Manage, and Cleanup views. Click "Browse" on a category to see the Category Detail view.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4

## Status

This is a **static design prototype** — all data is hardcoded. It is not connected to any Drupal backend. The purpose is to explore and validate the UX concept before any implementation work begins.

## Agent Handoff

This project uses the [Agent Handoff Protocol](AGENT.md) for maintaining context across AI coding sessions. See `HANDOFF/` for session journals and `DOC/` for reference documents.
