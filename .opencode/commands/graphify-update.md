---
description: "Update the Graphify knowledge graph after code changes. Fast incremental rebuild."
---

# Graphify Update

Update the knowledge graph after code changes.

## Instructions

1. Check if a graph already exists:
```bash
Test-Path graphify-out/graph.json
```

2. If the graph exists, run an incremental update:
```bash
python -m graphify . --output graphify-out
```

3. If you want to watch for changes continuously (auto-sync):
```bash
python -m graphify . --output graphify-out --watch
```

4. Verify the update completed:
```bash
node -e "const g=require('./graphify-out/graph.json'); console.log('Nodes:', g.nodes?.length || 0); console.log('Edges:', g.edges?.length || 0); console.log('Updated:', new Date().toISOString());"
```

## When to Use

- After completing a build slice (`/build`)
- After hardening (`/harden`) makes structural changes
- After merging a PR that changes architecture
- Before starting a new feature on an unfamiliar part of the codebase

## Quick Check

To see what changed without rebuilding:
```bash
python -m graphify . --output graphify-out --diff
```

## MCP Server (Optional)

For repeated graph queries during a session, expose as MCP:
```bash
python -m graphify.serve graphify-out/graph.json
```

This gives structured tools: `query_graph`, `get_node`, `get_neighbors`, `shortest_path`.
