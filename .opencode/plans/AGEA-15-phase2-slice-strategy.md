# Slice Strategy — AGEA-15: Create a Contact Us page

## Overview

Single vertical slice — this is a self-contained frontend-only page. The page without the form doesn't deliver user value.

## Slices

### Slice 1: Contact Us page with form

| Attribute | Value |
|-----------|-------|
| **Name** | Contact Us page with form |
| **Objective** | Deliver a complete Contact Us page with form fields, validation, and confirmation message |
| **Scope** | `app/contact/page.tsx`, `app/contact/contact.module.css`, `app/layout.tsx` (nav link), metadata updates |
| **Complexity** | S |
| **Dependencies** | None |

### What it includes
- New route at `/contact`
- Page with brief description text
- Form fields: Name, Email, Subject, Message
- Client-side form validation
- Confirmation message after successful submission
- Navigation link in the root layout header
- Metadata for SEO

## Dependency Graph

```
Slice 1 — No dependencies
```

## Delivery Sequence

1. **Slice 1** (only slice — build, harden, ship as single unit)

## Parallelism

Not applicable — single slice.
