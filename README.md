# Basic Next.js Application

A simple Next.js application with two pages (Home and About) demonstrating basic project structure, routing, and page rendering.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (included with Node.js)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

To create a production build:

```bash
npm run build
```

## Styling

This project uses two styling approaches:

- **CSS Modules** for component-scoped styles (see `app/about/about.module.css`)
- **CSS reset and base typography** in `app/globals.css` for global defaults

## Project Structure

```
app/
├── about/
│   ├── about.module.css  # About page CSS Module
│   └── page.tsx          # About page with app info
├── globals.css           # Global styles (reset, typography)
├── layout.tsx            # Root layout with nav and metadata
└── page.tsx              # Home page with welcome content
```

## Pages

- **/** - Home page with welcome message and project description
- **/about** - About page with application information

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history.
