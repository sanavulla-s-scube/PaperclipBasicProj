---
description: "Discovery Phase 2 — Parallel Analysis Swarm. Dispatch 10 specialist agents to interrogate the codebase simultaneously."
---

# Phase 2: Parallel Analysis Swarm

Dispatch 10 parallel `task` tool calls — one per specialist analyst. Each works independently on their concern.

## Prerequisites

Phase 1 codebase profile must exist at `.discovery/phase1-codebase-profile.md`

## Instructions

Read the Phase 1 codebase profile from `.discovery/phase1-codebase-profile.md`. Then dispatch all 10 agents in a single message using the `task` tool so they run in parallel:

```
Use the `task` tool for each analyst with a focused prompt. Share the codebase profile with all.

1. task(prompt: "Architecture Analyst — Analyze dependency graph, coupling, layering violations, architecture-vs-reality gaps, and module boundary health. Codebase profile: [paste profile]. Output to .discovery/phase2-architecture.md")
2. task(prompt: "Security Auditor — Scan for secrets in code, dependency CVEs, OWASP patterns, auth quality, data exposure, and input validation gaps. Codebase profile: [paste profile]. Output to .discovery/phase2-security.md")
3. task(prompt: "Code Quality Analyst — Assess complexity metrics, duplication, dead code, test coverage, linting, naming, and pattern consistency. Codebase profile: [paste profile]. Output to .discovery/phase2-code-quality.md")
4. task(prompt: "Dependency Analyst — Review outdated packages, abandoned libs, CVE scan, licence audit, pinning strategy, and lock file health. Codebase profile: [paste profile]. Output to .discovery/phase2-dependencies.md")
5. task(prompt: "Infrastructure Analyst — Evaluate CI/CD pipeline quality, deployment strategy, Dockerfiles, monitoring, environments, and backups. Codebase profile: [paste profile]. Output to .discovery/phase2-infrastructure.md")
6. task(prompt: "Data Analyst — Assess schema quality, migrations, indexes, N+1 queries, data validation, referential integrity, and sensitive data storage. Codebase profile: [paste profile]. Output to .discovery/phase2-data.md")
7. task(prompt: "API Analyst — Inventory endpoints, response consistency, error handling, documentation, versioning, rate limiting, and integration resilience. Codebase profile: [paste profile]. Output to .discovery/phase2-api.md")
8. task(prompt: "Performance Analyst — Review bundle sizes, caching, query efficiency, memory patterns, code splitting, and asset optimisation. Codebase profile: [paste profile]. Output to .discovery/phase2-performance.md")
9. task(prompt: "Team Analyst — Analyze git history, contributors, bus factor, velocity trends, hotspots, PR review patterns, and commit patterns. Codebase profile: [paste profile]. Output to .discovery/phase2-team.md")
10. task(prompt: "Business Logic Analyst — Map domain logic location, test coverage on business rules, hardcoded values, state machines, and calculation accuracy. Codebase profile: [paste profile]. Output to .discovery/phase2-business-logic.md")

IMPORTANT: Each finding must include: severity (Critical/High/Medium/Low), location (file paths), evidence, impact, recommendation, and effort estimate (S/M/L/XL).
```

## Output

Each agent writes to `.discovery/phase2-{agent-name}.md`:
- `.discovery/phase2-architecture.md`
- `.discovery/phase2-security.md`
- `.discovery/phase2-code-quality.md`
- `.discovery/phase2-dependencies.md`
- `.discovery/phase2-infrastructure.md`
- `.discovery/phase2-data.md`
- `.discovery/phase2-api.md`
- `.discovery/phase2-performance.md`
- `.discovery/phase2-team.md`
- `.discovery/phase2-business-logic.md`

## Next

When all agents complete, proceed to Phase 3 (Synthesis).
