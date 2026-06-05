---
description: "Initialize Graphify knowledge graph for this project. Builds AST + semantic graph from code, docs, and assets."
---

# Graphify Init

Initialize the knowledge graph for this project.

## Instructions

1. Run graphify to build the initial knowledge graph:
```bash
python -m graphify . --output graphify-out
```

2. Wait for the build to complete. It will:
   - Parse all source files with Tree-sitter (AST extraction)
   - Build the dependency graph (imports, calls, references)
   - Run Leiden community detection to cluster related code
   - Generate `graphify-out/graph.json` and `graphify-out/GRAPH_REPORT.md`

3. Verify the graph was created:
```bash
Test-Path graphify-out/graph.json
Test-Path graphify-out/GRAPH_REPORT.md
```

4. Read the graph report summary:
```bash
node -e "const g=require('./graphify-out/graph.json'); console.log('Nodes:', g.nodes?.length || 0); console.log('Edges:', g.edges?.length || 0);"
```

5. The OpenCode plugin (`.opencode/plugins/graphify.js`) will automatically remind agents to use the graph before searching files.

## What This Gives You

- **God nodes**: Most connected concepts in your codebase
- **Community structure**: Clustered modules (e.g., "auth cluster", "data layer")
- **Architecture context**: Why code is structured the way it is
- **Faster navigation**: Agents query the graph instead of grepping through files

## When to Re-run

- After major refactoring
- When new modules are added
- When architecture changes significantly
- Run `/graphify-update` for quick incremental updates
