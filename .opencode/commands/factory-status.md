---
description: "Show current factory state: phase status, available commands, installed skills, and framework health."
---

# Factory Status

Show the current state of the OpenCode Factory framework.

## Instructions

Run this diagnostic to see the factory's current state:

```bash
node -e "
const fs = require('fs');
const path = require('path');

console.log('=== OpenCode Factory Status ===\n');

// 1. Framework files
const frameworkRoot = '.opencode';
const dirs = ['commands', 'agents', 'rules', 'skills', 'plans', 'metrics', 'schemas', 'scripts', 'docs'];
console.log('--- Framework Structure ---');
for (const d of dirs) {
  const p = path.join(frameworkRoot, d);
  if (fs.existsSync(p)) {
    const count = fs.readdirSync(p, { withFileTypes: true }).filter(e => !e.isDirectory() || e.name !== 'discover').length;
    const subdirs = fs.readdirSync(p, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
    console.log('  ' + d + '/: ' + count + ' files' + (subdirs.length ? ' [' + subdirs.join(', ') + ']' : ''));
  } else {
    console.log('  ' + d + '/: MISSING');
  }
}

// 2. Commands
console.log('\n--- Available Commands ---');
function listCommands(dir, prefix) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      listCommands(p, prefix + e.name + '/');
    } else if (e.name.endsWith('.md')) {
      const s = fs.readFileSync(p, 'utf8');
      const desc = (s.match(/^description:\s*[\"']?([^\"'\n]+)/m) || [])[1] || '';
      console.log('  /' + prefix + e.name.replace('.md', '') + (desc ? ' — ' + desc.substring(0, 60) : ''));
    }
  }
}
listCommands(path.join(frameworkRoot, 'commands'), '');

// 3. Agents
console.log('\n--- Hardening Agents ---');
const agentsDir = path.join(frameworkRoot, 'agents');
for (const f of fs.readdirSync(agentsDir).filter(f => f.endsWith('.md') && f !== 'AGENT-TEMPLATE.md')) {
  const s = fs.readFileSync(path.join(agentsDir, f), 'utf8');
  const desc = (s.match(/^description:\s*[\"']?([^\"'\n]+)/m) || [])[1] || '';
  const mode = (s.match(/^mode:\s*(\w+)/m) || [])[1] || '';
  console.log('  @' + f.replace('.md', '') + ' [' + mode + '] — ' + desc.substring(0, 60));
}

// 4. Skills
console.log('\n--- Installed Skills ---');
const skillsDir = path.join(frameworkRoot, 'skills');
for (const d of fs.readdirSync(skillsDir, { withFileTypes: true }).filter(e => e.isDirectory())) {
  const skillFile = path.join(skillsDir, d.name, 'SKILL.md');
  if (fs.existsSync(skillFile)) {
    const s = fs.readFileSync(skillFile, 'utf8');
    const name = (s.match(/^name:\s*(\S+)/m) || [])[1] || '';
    const desc = (s.match(/^description:\s*[\"']?([^\"'\n]+)/m) || [])[1] || '';
    console.log('  ' + name + ' — ' + desc.substring(0, 60));
  }
}

// 5. Graphify
console.log('\n--- Knowledge Graph ---');
const graphFile = 'graphify-out/graph.json';
if (fs.existsSync(graphFile)) {
  const g = JSON.parse(fs.readFileSync(graphFile, 'utf8'));
  console.log('  Status: Built');
  console.log('  Nodes: ' + (g.nodes?.length || 0));
  console.log('  Edges: ' + (g.edges?.length || 0));
} else {
  console.log('  Status: Not built — run /graphify-init');
}

// 6. Config
console.log('\n--- OpenCode Config ---');
const cfg = JSON.parse(fs.readFileSync(path.join(frameworkRoot, 'opencode.json'), 'utf8'));
const pluginDir = path.join(frameworkRoot, 'plugins');
const pluginFiles = fs.existsSync(pluginDir) ? fs.readdirSync(pluginDir).filter(f => /\.[jt]s$/.test(f)).length : 0;
console.log('  Instructions: ' + (cfg.instructions?.length || 0) + ' files');
console.log('  Skill paths: ' + (cfg.skills?.paths?.length || 0));
console.log('  Permission keys: ' + Object.keys(cfg.permission || {}).length);
console.log('  Agent overrides: ' + Object.keys(cfg.agent || {}).length);
console.log('  Plugins: ' + ((cfg.plugin?.length || 0) + pluginFiles) + ' (' + pluginFiles + ' auto-loaded local)');

console.log('\n=== End Status ===');
"
```

## What to Look For

- **MISSING directories**: Framework is incomplete
- **No commands**: Commands not loading — check frontmatter
- **No agents**: Agent files missing or malformed
- **Graph: Not built**: Run `/graphify-init` to build knowledge graph
- **Config issues**: Check `opencode.json` format
