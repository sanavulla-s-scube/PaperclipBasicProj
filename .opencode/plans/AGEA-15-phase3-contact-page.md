# Slice Plan — AGEA-15: Slice 1 — Contact Us page with form

## Data Touchpoint Map

| Data Source | Build Mode | Synthetic Approach | Real Integration | Fallback |
|---|---|---|---|---|
| Form submission | synthetic | Client-side state: display confirmation message on submit | None needed | N/A |

No external APIs, databases, credentials, or third-party services. Fully self-contained frontend page.

## Task Groups

### Task Group 1: Navigation & Layout

| Attribute | Detail |
|---|---|
| **Tasks** | Add `/contact` link to root layout navigation; update metadata title template |
| **Acceptance Criteria** | Contact link appears in header nav next to Home and About; page title renders correctly |
| **Files** | `app/layout.tsx` (modify) |
| **Integration Points** | Root layout nav already iterates Home/About links; add third link |
| **Data Touchpoints** | None |
| **Verification** | `npm run build` succeeds |

### Task Group 2: Contact Page Component

| Attribute | Detail |
|---|---|
| **Tasks** | Create `app/contact/page.tsx` with form (Name, Email, Subject, Message), client-side validation, submit handler with confirmation message |
| **Acceptance Criteria** | Form renders with 4 fields + submit button; validation highlights missing fields; submit shows confirmation message and hides form |
| **Files** | `app/contact/page.tsx` (create) |
| **Integration Points** | Follows existing `"use client"` + CSS Module + performance mark pattern |
| **Data Touchpoints** | Form submission (synthetic — useState) |
| **Verification** | `npm run build` succeeds |

### Task Group 3: CSS Module

| Attribute | Detail |
|---|---|
| **Tasks** | Create `app/contact/contact.module.css` with scoped styles matching existing design system |
| **Acceptance Criteria** | Form layout, field spacing, error states, and confirmation message are styled consistently with Home/About pages |
| **Files** | `app/contact/contact.module.css` (create) |
| **Integration Points** | Imported by `page.tsx`, mirrors `about.module.css` patterns |
| **Data Touchpoints** | None |
| **Verification** | Visual check via dev server |

## Execution Order

1. Task Group 1 (layout + nav link)
2. Task Group 3 (CSS module — can parallel with TG1)
3. Task Group 2 (page component — depends on TG1 for route context, TG3 for styles)

## Confidence Assessment

| Dimension | Rating | Rationale |
|---|---|---|
| **Clarity** | 🟢 green | Brief is explicit: 4 fields, description, confirmation message |
| **Precedent** | 🟢 green | Exact match: `about/page.tsx` + `about/about.module.css` pattern |
| **Complexity** | 🟢 green | 3 files, single page, no external deps |
| **Risk** | 🟢 green | New standalone page, no modification to existing flows |
| **Dependency** | 🟢 green | Self-contained, no credentials or external systems |
| **Overall** | 🟢 green | Ready to build |
