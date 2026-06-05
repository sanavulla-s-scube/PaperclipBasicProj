---
description: "Sync Google Stitch design system into the project. Imports DESIGN.md and configures design-aware code generation."
---

# Design Sync

Sync the Stitch design system into the project for AI-assisted design-to-code.

## What This Does

1. Imports `DESIGN.md` from Stitch as the single source of truth for visual decisions
2. Configures OpenCode agents to reference design tokens when generating UI code
3. Creates a design token extraction for the project's CSS/framework

## Step 1: Get DESIGN.md from Stitch

In Google Stitch (stitch.withgoogle.com):
1. Open your project
2. Export → DESIGN.md
3. Save to project root as `DESIGN.md`

Or if you already have it, place it at:
```
D:\code_factory\scube_code_factory\DESIGN.md
```

## Step 2: Verify Design System

Read the DESIGN.md and confirm it contains:
- Color palette (hex values)
- Typography (font families, sizes, weights)
- Spacing scale
- Component patterns
- Layout rules

## Step 3: Configure Agent Awareness

The agents in `.opencode/agents/` should reference DESIGN.md when generating UI code.

For the accessibility agent, add:
```
Reference DESIGN.md for color contrast ratios and spacing.
```

For any frontend-generating agent, add:
```
CRITICAL: Read DESIGN.md at project root before generating any UI code.
Use exact colors, fonts, and spacing from the design system.
Do not invent visual values — only use tokens from DESIGN.md.
```

## Step 4: Generate Design Tokens (Optional)

For CSS/Tailwind projects, extract tokens:

```bash
# Create a tokens file from DESIGN.md
node -e "
const fs = require('fs');
const content = fs.readFileSync('DESIGN.md', 'utf8');
// Extract hex colors
const colors = content.match(/#[0-9a-fA-F]{6}/g) || [];
// Extract font sizes
const sizes = content.match(/\d+px/g) || [];
console.log('Colors found:', [...new Set(colors)]);
console.log('Sizes found:', [...new Set(sizes)]);
"
```

## Step 5: Stitch MCP (Optional)

For live Stitch integration during development:
1. Get your Stitch API key from Google AI Studio
2. Set environment variable: `STITCH_API_KEY=your-key`
3. Agents can then query Stitch for screen layouts during code generation

## When to Re-sync

- After design changes in Stitch
- When adding new components to the design system
- When color palette or typography changes
- Before any major UI generation session
