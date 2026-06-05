# Phase 3: Slice Plan — AGEA-12 (Slice 1: Project scaffold + Home page)

## Objective

Initialize a Next.js 14 project with TypeScript and App Router, create the root layout, build the Home page with welcome content and navigation link to `/about`, and add basic global styling so the app is runnable and the landing page is visible.

## Scope

| Field | Value |
|-------|-------|
| **Slice** | 1 of 2 |
| **Child Issue** | AGEA-12 |
| **Complexity** | S |
| **Dependencies** | None (greenfield) |

## Data Touchpoint Map

| Data Source | Build Mode | Synthetic Approach | Real Integration | Fallback Behaviour |
|-------------|------------|--------------------|------------------|-------------------|
| None | N/A | N/A | N/A | N/A |

This slice has zero external data dependencies. No APIs, databases, credentials, or third-party services. The entire slice is local file generation and client-side rendering.

## Task Groups

### Task Group 1: Initialize Next.js Project

**Description:** Scaffold the Next.js 14 project using `create-next-app` with TypeScript and App Router.

**Tasks:**
1. Run `npx create-next-app@latest . --typescript --app --src-dir=false --import-alias="@/*" --no-tailwind --eslint --no-turbopack` to scaffold the project in the current directory
2. Verify the scaffold produces `package.json`, `tsconfig.json`, `next.config.ts`, `app/` directory
3. Run `npm install` to ensure all dependencies are installed
4. Quick smoke test: `npm run dev` starts and serves on localhost

**Acceptance Criteria:**
- `package.json` exists with Next.js, React, TypeScript dependencies
- `tsconfig.json` is valid
- `next.config.ts` exists
- `npm run dev` starts the dev server without errors
- Dev server responds on `http://localhost:3000`

**Files created:** `package.json`, `tsconfig.json`, `next.config.ts`, `.eslintrc.json`, `next-env.d.ts`, `public/` contents

**Verification:** Run `npm run build` to confirm compilation succeeds

### Task Group 2: Create Root Layout

**Description:** Create the root layout (`app/layout.tsx`) with proper HTML structure, metadata, and global CSS import.

**Tasks:**
1. Write `app/layout.tsx` with:
   - HTML5 doctype structure
   - Metadata export (title, description)
   - Children prop rendering
   - Import of `globals.css`
2. Ensure layout wraps all pages consistently

**Acceptance Criteria:**
- Layout exports metadata with title and description
- Layout renders `{children}` inside `<body>`
- `globals.css` is imported

**Files created/modified:** `app/layout.tsx`

**Verification:** `npm run build` passes

### Task Group 3: Create Home Page

**Description:** Build the Home page (`/`) with welcome message, project description, and a navigation link to the About page.

**Tasks:**
1. Write `app/page.tsx` with:
   - Welcome heading
   - Brief project description paragraph
   - Link component from `next/link` pointing to `/about`
   - Basic structure using a `<main>` element

**Acceptance Criteria:**
- Visiting `/` shows a welcome heading
- Visiting `/` shows project description text
- Visiting `/` shows a link with href="/about"
- Link navigates (will 404 on target until Slice 2 — acceptable)

**Files created:** `app/page.tsx`

**Verification:**
- `npm run build` passes
- Dev server shows the page at `/`

### Task Group 4: Global Styles

**Description:** Add basic CSS reset and styling for readability.

**Tasks:**
1. Update `app/globals.css` with:
   - Box-sizing reset
   - Font family (system-ui, sans-serif)
   - Body spacing and max-width
   - Link styling
   - Basic responsive padding

**Acceptance Criteria:**
- Pages render with clean, readable typography
- Links are visually identifiable
- Content has reasonable padding/margins

**Files modified:** `app/globals.css`

**Verification:** Visual inspection on dev server

## Execution Notes

1. **Order:** Task Group 1 → Task Group 2 → Task Group 3 → Task Group 4 (sequential, each depends on prior)
2. **Before writing files in each task group:** Request human approval for the file change plan
3. **After all task groups:** Run `npm run build` to confirm compilation, update architecture, write execution outcome
4. **Stop conditions:** If `create-next-app` fails due to network/Node version, surface to human. Do not create files manually as workaround.

## Confidence Assessment

| Dimension | Rating | Notes |
|-----------|--------|-------|
| **Clarity** | 🟢 Green | Requirements are unambiguous — scaffold a standard Next.js project |
| **Precedent** | 🟢 Green | Countless examples of this exact setup; well-documented framework |
| **Complexity** | 🟢 Green | Trivial — 4 small files, no logic beyond rendering |
| **Risk** | 🟢 Green | No risk — greenfield project with no dependencies or integration points |
| **Dependency** | 🟢 Green | No external dependencies beyond Node.js and npm |

**Overall confidence:** 🟢 HIGH — ready to build
