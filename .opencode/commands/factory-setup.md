---
description: "Factory Setup — Generate AGENTS.md, rules files, and architecture.html. Two modes: 'discovery' (from discovery outputs) or 'scube' (interactive tech stack definition)."
---

# Factory Setup

You are configuring this repository for the OpenCode Factory build workflow. Your job is to generate the lean AGENTS.md and supporting rules files.

## Determine Mode

Resolve `$ARGUMENTS` before doing anything else.

1. If `$ARGUMENTS` is `discovery`, use `discovery` mode.
2. If `$ARGUMENTS` is `scube`, use `scube` mode.
3. If `$ARGUMENTS` is the old `greenfield`, map it to `scube` for compatibility and report the rename.
4. If `$ARGUMENTS` is empty, check for `.discovery/`.
   - If `.discovery/` exists, use `discovery` mode.
   - Otherwise use `scube` mode.
5. If `$ARGUMENTS` is anything else, STOP and tell the human the only valid modes are `discovery` and `scube`.

After resolving the mode, execute only the matching section below.

---

## Mode: Discovery

Run this section only when the resolved mode is `discovery`.

### Step 1: Read Discovery Outputs
- `.discovery/phase1-codebase-profile.md` — tech stack, structure, scale
- `.discovery/phase2-architecture.md` — architecture analysis
- `.discovery/phase2-code-quality.md` — coding patterns
- `.discovery/phase3-synthesis.md` — health score, findings
- `.discovery/deliverables/agentic-workspace/` — pre-derived constraints

### Step 2: Determine App Name
If the app name is clear from discovery outputs, extract and use it. Otherwise, ask the user: "What is the project/app name?"

### Step 3: Generate Files
- Generate all files listed in "Output Files" below, deriving content from discovery.
- **Substitute `{{APP_NAME}}` with the determined app name** in the generated rule files (`architecture-standards.md`, `design-patterns.md`) and in `AGENTS.md`.

### Step 4: Document Coherence
Invoke `.opencode/skills/document-coherence/SKILL.md` to verify no duplication, AGENTS.md <100 lines, rules internally consistent.

### Step 5: Archive Discovery
```bash
mkdir -p docs/discovery-archive
cp -r .discovery/* docs/discovery-archive/
```

---

## Mode: Scube

Run this section only when the resolved mode is `scube`.

### Step 1: Gather Tech Stack (Guided, Clean Pattern)

Use the `question` tool for setup collection.

For prompts with curated options, do NOT add synthetic options like "Use my own value" or "Type your own answer". The `question` tool already provides custom input.

Rules for this step:
- Ask in a stable order and normalize answers into a single `Scube Setup Summary` object.
- Prefer widely adopted ecosystem defaults and mark recommended options.
- Do not ask duplicate questions; ask conditional follow-ups only when needed.
- For UI libraries, allow exactly one primary choice.
- Ask core setup fields in one batched `question` call so users can complete them on the same screen.
- Apply hard gates: do not proceed if required fields are empty.
- Conditional gate: if frontend is Next.js, router selection is mandatory before final confirmation.

#### 1.1 Core project questions
Collect:
1. Project/app name (must be user-entered)
2. One-sentence product description (must be user-entered)
3. Primary language and version
4. Backend framework
5. Frontend framework
6. Database
7. Testing framework
8. Cloud provider (optional)
9. CI/CD platform (optional)
10. IaC tooling (optional)

Question sequencing (mandatory):
1. Ask core setup fields in ONE batched `question` call:
   - Project/app name
   - Product description
   - Primary language and version
   - Backend framework
   - Frontend framework
   - Database
   - Testing framework
   - Cloud provider (optional)
   - CI/CD platform (optional)
   - IaC tooling (optional)
2. Ask conditional follow-up question only when needed:
   - Next.js router when frontend indicates Next.js
3. Ask UI library and design principles.
4. Present normalized summary and confirm.

Frontend framework selectable options (strong-community defaults):
- `Next.js (Recommended)`
- `React (Vite)`
- `Vue`
- `SvelteKit`
- `Angular`

Hard gates:
- If app name is empty, re-ask and stop progression.
- If product description is empty, re-ask and stop progression.

#### 1.2 Frontend framework follow-ups (conditional)
If frontend framework is `Next.js`, ask router strategy:
- `App Router (Recommended)`
- `Pages Router`

This follow-up is mandatory when normalized frontend value indicates Next.js (case-insensitive contains `next`).

Implementation note:
- In the follow-up `question` call after core answers, if frontend indicates Next.js, ask router immediately.
- Do not continue to final confirmation until router is selected for Next.js projects.

If frontend framework is not `Next.js`, skip router question.

#### 1.3 Frontend UI library (single choice)
Ask for one primary UI library from strong-community options:
- `shadcn/ui (Recommended for Next.js + modern TS stack)`
- `MUI`
- `Tailwind CSS`

Constraint:
- Exactly one option only.
- If `shadcn/ui` is selected, set `tailwind_required = true` automatically.

#### 1.4 Design principles (guided examples)
Ask for 3-5 design principles using this selectable list:
- `Simplicity over cleverness (Recommended)`
- `Secure by default (Recommended)`
- `Accessibility first`
- `Performance by design`
- `Type safety first`
- `Observability built-in`
- `Modular architecture`
- `Progressive enhancement`
- `Cost-aware engineering`

Then confirm exactly 3-5 principles in final summary.

Hard gate:
- If fewer than 3 or more than 5 principles are selected, re-ask until valid.

#### 1.5 Normalization output
Before generating files, present a `Scube Setup Summary` and confirm it. Include:
- app_name
- description
- language
- backend_framework
- frontend_framework
- frontend_router (nullable)
- ui_library_primary
- tailwind_required
- database
- testing_framework
- cloud_provider
- cicd_platform
- iac_tooling
- design_principles (3-5)

Mandatory validation before Step 2:
- `app_name` is present
- `description` is present
- if `frontend_framework` is Next.js, `frontend_router` is present
- `design_principles` count is between 3 and 5

### Step 2: Generate Files
- Generate all files from answers. Rules files start thin — they grow with the codebase.
- **Substitute `{{APP_NAME}}` with the provided app name** in the generated rule files (`architecture-standards.md`, `design-patterns.md`) and in `AGENTS.md`.

### Step 3: Document Coherence
Same as discovery mode.

---

## Output Files

### 1. `AGENTS.md` (< 100 lines)
Contains ONLY: project name, one-line description, note about rules auto-loading, standing constraints tables, design principles (3-5 bullets), key file locations, FACTORY_CONFIG block.

Include a short "File Size Discipline" section:
- source files prefer ~150-175 lines where practical
- split large files into focused modules when it improves readability, then connect via imports
- avoid mechanical splitting when a cohesive flow is clearer in one place
- exceptions for config/schema/migration/generated/lock files

Does NOT contain: build methodology, architecture details, coding conventions, phase descriptions.

### 2. `.opencode/rules/architecture-standards.md`
Code-verified architecture reference. Layers, contracts, registries, key paths, anti-patterns.

### 3. `.opencode/rules/design-patterns.md`
Coding conventions. Naming, file organisation, error handling, testing, logging patterns.

### 4. `.opencode/rules/build-methodology.md`
Already exists in pack — the standard 7-phase chain. No changes needed.

### 5. `architecture.html`
Living architecture visualisation with SCAN data markers. Discovery mode: populated. Scube: skeleton.

### 6. `MEMORY-TEMPLATE.md`
Already exists in pack. Copy if not present.

---

## Plan File Location (CRITICAL)

Plans are written to `.opencode/plans/`.

---

## Post-Setup Verification

- [ ] `AGENTS.md` exists and is under 100 lines
- [ ] `.opencode/rules/architecture-standards.md` exists
- [ ] `.opencode/rules/design-patterns.md` exists  
- [ ] `.opencode/rules/build-methodology.md` exists
- [ ] `.opencode/skills/document-coherence/SKILL.md` exists
- [ ] `architecture.html` exists
- [ ] No duplication between AGENTS.md and rules files
- [ ] Git initialised

Report:
```
Factory v3.1 configured.
Mode: {discovery|scube}
AGENTS.md: {line_count} lines
Rules: 5 files auto-loading
Architecture: {full|skeleton}
Ready to build — run /plan-brief to start.
```

If AGENTS.md is generated from this command, include defaults in FACTORY_CONFIG:
- Keep the factory responsive by default while preserving mandatory gates.

## Completion Response (MANDATORY)

End the command response with the report block above and the exact next command:
- `/plan-brief {jira-key}` for build workflow start
