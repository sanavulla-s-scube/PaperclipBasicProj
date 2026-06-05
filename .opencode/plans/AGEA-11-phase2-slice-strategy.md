# Phase 2: Slice Strategy — AGEA-11

## Overview

Two vertical delivery slices. Each delivers independently testable user-visible value. No slice depends on the other completing first (though building sequentially avoids redundant scaffolding).

## Slice 1: Project Init + Layout + Home Page

| Field | Value |
|-------|-------|
| **Name** | Project scaffold + Home page |
| **Objective** | Initialize Next.js 14 project with TypeScript, create root layout and Home page so the app can run and display the landing page |
| **Scope** | `package.json`, `tsconfig.json`, `next.config.js`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css` |
| **Complexity** | S |
| **Dependencies** | None (greenfield) |

**Acceptance criteria:**
- `npm run dev` starts the dev server
- Visiting `/` shows welcome message and project description
- Home page includes a link to `/about` (link target may 404 until Slice 2)

## Slice 2: About Page + Navigation + Styling + README

| Field | Value |
|-------|-------|
| **Name** | About page + navigation + polish |
| **Objective** | Create the About page, wire up navigation between pages, apply CSS Modules for styling, and write README |
| **Scope** | `app/about/page.tsx`, `app/about/page.module.css`, `app/page.module.css`, `README.md` (may also update `app/layout.tsx` for nav) |
| **Complexity** | S |
| **Dependencies** | Slice 1 (needs project scaffold to exist) |

**Acceptance criteria:**
- Visiting `/about` shows app information with a link back to Home
- Navigation links work in both directions
- Pages have readable styling via CSS Modules
- README has setup and run instructions

## Dependency graph

```
Slice 1 ──► Slice 2
   (scaffold)    (pages + nav + docs)
```

## Sequence

Sequential: Slice 1 → Slice 2 (Slice 2 needs the Next.js project to exist).

## Parallelism

Not applicable for 2 slices with a dependency chain. Each slice is simple enough for a single session.
