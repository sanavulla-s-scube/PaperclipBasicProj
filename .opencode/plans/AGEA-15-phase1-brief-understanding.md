# Brief Understanding — AGEA-15: Create a Contact Us page

## What we're building
A Contact Us page at the `/contact` route in the existing Next.js App Router scaffold. The page will include:
- A brief description encouraging users to reach out
- A form with fields: Name, Email, Subject, Message
- Client-side form validation
- A confirmation message displayed after successful submission

## Existing patterns to follow
- `"use client"` directive (matching Home/About pages)
- CSS Module for scoped styling (matching `about.module.css`)
- `useEffect` with performance marks (app pattern)
- Navigation link in the root layout header

## Technical approach
- New route: `app/contact/page.tsx`
- New style module: `app/contact/contact.module.css`
- Form state managed with React `useState` (no external dependencies)
- No backend required — form submission is simulated (display confirmation message on submit)
- Add `/contact` link to the nav in `app/layout.tsx`
- Update metadata title template to include Contact

## Risks
- None significant — this is a self-contained frontend-only page

## Key decisions needed
- Should form submission POST to an actual backend endpoint, or is client-side simulation (display thank-you message) sufficient for this iteration?
- Should we add email validation, or is basic required-field validation enough?
