# Slice 2 Plan: About Page + Navigation + Polish

## Data Touchpoint Map

| Dependency | Build Approach | Real Integration |
|---|---|---|
| Next.js App Router | Already configured by Slice 1 | N/A |
| `layout.tsx` | Extend with nav | Direct file edit |
| `globals.css` | Keep as base; add CSS Modules per component | Direct file edit |

## Task Groups

### Task Group 1: Navigation Component
- **Files to create/modify:** `app/layout.tsx`
- **Work:** Add a `<nav>` element with `Link` components for Home (`/`) and About (`/about`) inside the root layout
- **Acceptance:** Both links visible on every page, correct hrefs, active page not required

### Task Group 2: About Page
- **Files to create:** `app/about/page.tsx`
- **Work:** Create a simple About page with app description and a link back to Home
- **Acceptance:** Navigate to `/about`, see content, link back to `/` works

### Task Group 3: CSS Modules Styling
- **Files to create:** `app/about/about.module.css`
- **Files to modify:** `app/about/page.tsx` (import styles)
- **Work:** Apply component-scoped CSS Module styles to the About page
- **Acceptance:** About page has scoped styles separate from globals

### Task Group 4: README Update
- **Files to modify:** `README.md`
- **Work:** Ensure README accurately reflects the final app (setup, run, pages)
- **Acceptance:** README describes both pages and how to run

## Integration Points
- Layout nav must use `next/link` for SPA navigation
- About page route must follow App Router convention (`app/about/page.tsx`)
- CSS Modules use `.module.css` extension for native Next.js support

## Build Order
1. Nav in layout → 2. About page → 3. CSS Modules → 4. README
