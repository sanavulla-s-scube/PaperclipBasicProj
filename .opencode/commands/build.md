---
description: "Phase 5 — Build. Execute the approved plan. Functional correctness only. No hardening. After each slice: update architecture visualisation."
---

# Phase 5: Build

You are entering the build phase. Execute the approved plan with precision.

## Pre-Flight Checks

## Restore Context

Before building, resolve `{jira-key}` and slice from `$ARGUMENTS`, then read `.opencode/metrics/phase-state-{jira-key}.json`.

- Read all `approved_artifacts`, especially the approved Phase 3 slice plan and confidence metric.
- Confirm `next_required_action` allows Phase 5 build for this slice.
- If the cursor is missing, reconstruct it from `.opencode/plans/` and `.opencode/metrics/` before proceeding.
- If the cursor points to `/update-architecture`, `/plan-slice`, or another gate, run or report that required action before building.

Record `current_position`, `next_required_action`, `approved_artifacts`, `last_completed_step`, and `blockers` whenever updating phase state.

## Required Checks

1. **Read phase state:** `.opencode/metrics/phase-state-{jira-key}.json`
2. **Verify confidence gate passed:** the matching `.opencode/metrics/confidence-{jira-key}.json` or `.opencode/metrics/confidence-{jira-key}-{slice}.json` file must exist and be approved
3. **Read the approved plan:** `.opencode/plans/{jira-key}-phase3-*.md` with the embedded execution notes from `/plan-slice`
4. **Read standing constraints:** `AGENTS.md` → standing constraints tables
5. **Read architecture standards:** `.opencode/rules/architecture-standards.md` (auto-loaded but re-read for focus)

If any pre-flight check fails, STOP and report what's missing.

## Build Rules

1. **Functional correctness ONLY** — make it work, nothing more
2. Do NOT add: error handling, logging, tests, security hardening, documentation
3. Those are Phase 6 (Harden) concerns — separation is structural, not optional
4. Follow patterns in `.opencode/rules/design-patterns.md`
5. Follow architecture in `.opencode/rules/architecture-standards.md`
6. Commit frequently — small, atomic commits with Jira key

## Execution

For each task group in the plan:

1. Prepare a concise `Planned Change Summary` before the first write in that task group. Include:
   - files to create
   - files to modify
   - brief reason for the changes
2. Approval gate before writing:
   - If the task group creates any new file, you MUST ask the human for approval before the first edit or file creation.
   - If the task group only edits existing files, ask once before the first write when the change is substantial or spans multiple files.
   - If the task group is a tiny single-file adjustment, you may proceed without asking again.
3. Use the `question` tool for the approval gate with these options:
   - `Approve`
   - `Deny`
   - rely on the tool's built-in custom input for improvement feedback
4. If approved, implement the task group.
5. If denied, STOP and report that the task group was not applied.
6. If custom feedback is provided, revise the planned change summary, then ask again before writing.
7. Verify: code compiles, feature works, acceptance criteria met
8. Commit: `{JIRA-KEY}: {description}`

## Collaboration Rule

- Keep the approval gate lightweight. Ask once per task group, not once per file.
- New file creation always requires approval before writing.
- Repeated prompts are a failure mode. After approval, finish the approved task group without re-asking unless the scope changes materially.

## Post-Build: Architecture Review (MANDATORY — GATE ENFORCED)

After completing this slice, you MUST run the architecture review before doing anything else. The next-slice gate will block if this hasn't been done.

1. **Run `/update-architecture`** to refresh the architecture visualisation
2. Review the output — does the architecture still make sense?
3. Check the Data Reality view — has data source coverage regressed?
4. Record the result (see metrics below)
5. If structural issues found → STOP and surface to human
6. If `refactor_needed` → complete refactoring, re-run `/update-architecture`, then proceed

This is a structural gate, not a suggestion. The factory will not proceed to the next slice until the architecture review is recorded in the execution outcome metric.

## Post-Build: Record Outcome

Write execution outcome to:

- `.opencode/metrics/execution-outcome-{jira-key}.json` for single-slice work
- `.opencode/metrics/execution-outcome-{jira-key}-{slice}.json` when multiple slices are tracked

```json
{
  "event": "execution_outcome",
  "jira_key": "PROJ-123",
  "slice": "slice-name",
  "confidence_rating": "green",
  "outcome": "success|partial|failure",
  "one_shot": true,
  "replan_count": 0,
  "architecture_review": "pass|refactor_needed|refactor_completed|blocked",
  "data_reality_coverage": 0.85,
  "timestamp": "ISO-8601"
}
```

**The `architecture_review` field is required.** If it is missing or null, the next-slice gate will treat the review as not completed and block progression.

Also update `.opencode/metrics/phase-state-{jira-key}.json` to record Phase 5 as the current phase and the slice that was just built.

## Next Steps

- If more slices remain → return to Phase 3 (`/plan-slice`) for next slice
- If ALL slices built → proceed to Phase 6 (`/harden`)
- **Do NOT start Phase 6 until ALL slices from Phase 2 are built and verified**

## Completion Response (MANDATORY)

End the command response with:

- build outcome for this slice
- architecture review result
- exact next command to run:
  - `/plan-slice {jira-key} {next-slice}` when slices remain, or
  - `/harden {jira-key}` when all slices are complete
