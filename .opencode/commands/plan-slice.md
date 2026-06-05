---
description: "Phase 3 + 4 — Slice Planning. In Plan Mode. Produce task groups, execution notes, and the confidence gate needed for build."
---

# Phase 3 + 4: Slice Planning

You are entering Phase 3 of the factory chain. Stay in Plan Mode.

## Prerequisites

Phase 2 slice strategy must be approved. Specify which slice: $ARGUMENTS

## Restore Context

Before planning a slice, resolve `{jira-key}` and the target slice from `$ARGUMENTS`, then read `.opencode/metrics/phase-state-{jira-key}.json`.

- Read all `approved_artifacts`, especially the Phase 2 slice strategy.
- Confirm `next_required_action` allows planning this slice.
- If the cursor is missing, reconstruct it from `.opencode/plans/` and `.opencode/metrics/` before proceeding.
- If the requested slice conflicts with `current_slice` or `next_required_action`, stop and report the required next step.

Record `current_position`, `next_required_action`, `approved_artifacts`, `last_completed_step`, and `blockers` whenever updating phase state.

## Instructions

### 1. Identify Data Touchpoints

Before planning task groups, scan the slice requirements for every external data dependency:
- APIs to call (internal or external)
- Databases to read/write
- File systems, message queues, third-party services
- Credentials, tokens, or keys required
- Data feeds (real-time or batch)

### 2. Data Touchpoint Map (MANDATORY)

For each data touchpoint, produce a map showing the synthetic approach for build and the eventual real integration path:

```markdown
## Data Touchpoint Map

| Data Source | Build Mode | Synthetic Approach | Real Integration (Phase 6) | Fallback Behaviour |
|-------------|------------|--------------------|-----------------------------|-------------------|
| Payment API | synthetic | In-memory stub returning success | Stripe sandbox → production | Error — no silent fallback |
| User DB | synthetic | SQLite with seed data | PostgreSQL (existing) | Error — no silent fallback |
| Email service | synthetic | Log to console | SendGrid API | Queue + retry |
| Analytics feed | synthetic | CSV fixture data | Mixpanel API | Cache last-known, flag stale |
```

**Build mode is ALWAYS `synthetic` for new features.** The factory builds working software on synthetic data first. Real data integration is a Phase 6 hardening concern handled by the Data Integration Hardener.

**Exception — changes to existing real integrations:** When a slice modifies or extends a feature that already runs on real data in production, the Data Touchpoint Map must flag this:

```markdown
| Data Source | Build Mode | Notes |
|-------------|------------|-------|
| Payment API (existing) | real (existing) | Slice extends existing real integration — adding refund endpoint |
| New reporting DB | synthetic | New dependency — build with synthetic, transition in Phase 6 |
```

For existing real integrations being modified, the human must confirm the approach:
- Build against the real integration (if safe and credentials available)?
- Build a synthetic version of the new behaviour and integrate in Phase 6?

**This table is part of the plan approval.** The human reviews and confirms the data approach for each touchpoint.

### 3. Break Into Task Groups

For each task group:
- **Tasks:** Specific work items
- **Acceptance Criteria:** How we know each task is done
- **Files:** Exact files to create/modify
- **Integration Points:** How this connects to existing code
- **Verification:** How OpenCode will verify the work
- **Data Touchpoints:** Which data sources this group uses, all synthetic unless flagged as existing real

### 4. Data Reality Implementation Requirements

For every data touchpoint in this slice:
- Implement the DataReality contract reporting `configuredMode: "synthetic"`
- Build the synthetic implementation (stub, fixture, generator)
- Document the real integration path in the contract metadata
- Ensure synthetic mode is clearly identifiable — no silent synthetic data that could be mistaken for real

### 5. Order Task Groups

Order by dependency. Flag any task groups that depend on credentials or external access — these may need human action before the agent can build.

### 6. Add Execution Notes and Confidence Gate

For each task group, add build-ready execution notes covering:
- exact files to create or modify
- implementation order
- verification steps for the task group
- stop conditions that should trigger re-planning instead of coding through risk

Then self-assess confidence using the five dimensions from `.opencode/rules/build-methodology.md`:
- clarity
- precedent
- complexity
- risk
- dependency

If any dimension is red, stop and surface the blocker instead of proceeding to `/build`.

## Jira

Transition the slice sub-task to "In Progress".

## Output

Write slice plan to `.opencode/plans/{jira-key}-phase3-{slice-name}.md`

Write the confidence metric to:
- `.opencode/metrics/confidence-{jira-key}.json` for single-slice work
- `.opencode/metrics/confidence-{jira-key}-{slice}.json` when the ticket has multiple tracked slices

Update `.opencode/metrics/phase-state-{jira-key}.json` to record Phase 4 as the current phase and the active slice.

The plan MUST include:
1. Data Touchpoint Map
2. Task groups with acceptance criteria
3. For each task group: which data touchpoints it uses
4. Execution notes for each task group
5. Confidence assessment summary

## Gate

Present to human for approval:
1. **Data Touchpoint Map** — is the synthetic approach right? Any existing real integrations to flag?
2. **Task groups and acceptance criteria** — is the work correctly decomposed?
3. **Confidence result** — is the slice ready to build?
4. **Prerequisite blocklist** — does the human need to provision anything before build starts?

## Completion Response (MANDATORY)

End the command response with:
- current phase status
- what was written (slice plan + confidence metric + phase state)
- exact next command to run: `/build {jira-key} {slice-name}` after approval
