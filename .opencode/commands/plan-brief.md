---
description: "Phase 1 — Brief Planning. Enter Plan Mode. Read and understand the product brief. Identify risks and unknowns. Confirm understanding with human."
---

# Phase 1: Brief Planning

You are entering Phase 1 of the factory chain. Switch to Plan Mode immediately.

## Instructions

0. **Determine the ticket key:** If `$ARGUMENTS` is a ticket key (e.g. `PROJ-123`, `CTT-97`), use it. If `$ARGUMENTS` is empty, first check whether `{jira-key}` is already known from restored phase state or explicit user text in the current request. Only if still unknown, use the `question` tool to ask for the ticket key. Store it as `{jira-key}`.

## Restore Context

Before planning, check `.opencode/metrics/phase-state-{jira-key}.json`.

- If it exists, read it and its `approved_artifacts` before using chat history.
- If it shows an unfinished required action, report that action before restarting Phase 1.
- If it does not exist, create it as the run cursor for this ticket after the brief is approved.

Record `start_position`, `current_position`, `next_required_action`, `approved_artifacts`, `last_completed_step`, and `blockers` whenever updating phase state.

Continue the instructions below only after context has been restored or intentionally initialized.

## Phase Work

1. If `$ARGUMENTS` is a CTT key (e.g. CTT-97), look it up in `.opencode/ctt-jira-mapping.csv` for summary, priority, labels, component, and epic context. Then check `docs/discovery-archive/` for the detailed findings referenced in the ticket description.
2. Read the product brief provided (or referenced by `$ARGUMENTS`)
3. Use the `task` tool with `subagent_type: "explore"` to understand the relevant parts of the codebase
4. Identify:
   - Technical risks and unknowns
   - Dependencies on external systems or data
   - Areas of ambiguity in the brief
   - Integration points with existing code
5. Use the `question` tool only for unresolved ambiguities that are not already provided in user input, plan artifacts, or phase-state context
6. Produce a brief summary confirming your understanding:
   - What we're building (in your own words)
   - Key technical decisions needed
   - Risks identified
   - Open questions resolved

## Jira

Transition the Jira ticket to "In Planning" status.

## Output

Write understanding summary to `.opencode/plans/{jira-key}-phase1-brief-understanding.md`

Update `.opencode/metrics/phase-state-{jira-key}.json` to record Phase 1 as the current phase.

## Gate

Present your understanding for human approval before proceeding.

## Completion Response (MANDATORY)

End the command response with:
- current phase status
- what was written (plan + metric files)
- exact next command to run: `/slice {jira-key}` after approval
