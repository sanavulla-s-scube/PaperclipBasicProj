---
description: "Phase 2 — Slice Recommendation. In Plan Mode. Recommend how to slice the brief for delivery. Map dependencies. Recommend sequence."
---

# Phase 2: Slice Recommendation

You are entering Phase 2 of the factory chain. Stay in Plan Mode.

## Prerequisites

Phase 1 brief understanding must be approved.

## Restore Context

Before slicing, resolve `{jira-key}` from `$ARGUMENTS` and read `.opencode/metrics/phase-state-{jira-key}.json`.

- Read all `approved_artifacts` listed in the cursor, especially the Phase 1 brief understanding.
- Confirm `next_required_action` allows Phase 2 slicing.
- If the cursor is missing, reconstruct it from `.opencode/plans/{jira-key}-phase1-brief-understanding.md` and existing metrics before proceeding.
- If the cursor points to another required action, stop and report that action.

Record `current_position`, `next_required_action`, `approved_artifacts`, `last_completed_step`, and `blockers` whenever updating phase state.

## Instructions

1. Based on the approved brief understanding, recommend vertical delivery slices
2. Each slice should:
   - Deliver user-visible value independently
   - Be deployable on its own
   - Have clear boundaries (files, components, APIs)
3. For each slice, provide:
   - **Name:** Brief descriptive name
   - **Objective:** What this slice delivers
   - **Scope:** Files/components/APIs involved
   - **Complexity:** S / M / L
   - **Dependencies:** What must be done before this slice
4. Map the dependency graph between slices
5. Recommend a delivery sequence (which slice first, which can parallelise)
6. Identify which slices could be built in parallel using the `task` tool

## Jira

Create one Jira sub-task per slice for Plandek cycle time tracking:
- Naming: `{PROJ-KEY}: Slice N — {slice name}`
- Initial status: To Do

## Output

Write slicing strategy to `.opencode/plans/{jira-key}-phase2-slice-strategy.md`

Update `.opencode/metrics/phase-state-{jira-key}.json` to record Phase 2 as the current phase.

## Gate

Present slicing strategy for human approval before proceeding to Phase 3.

## Completion Response (MANDATORY)

End the command response with:
- current phase status
- what was written (plan + metric files)
- exact next command to run: `/plan-slice {jira-key} {slice-name}` after approval
