---
description: "Install an OpenCode-compatible skill from GitHub or local path. Validates SKILL.md format before installing."
---

# Add Skill

Install a skill into `.opencode/skills/` from GitHub repository or local path.

## From GitHub Repository

1. Identify the skill folder in the repository:
```
https://github.com/owner/repo/tree/main/skills/skill-name/
```

2. Clone or download the skill folder:
```bash
git clone --depth 1 --sparse https://github.com/owner/repo.git .tmp-skill
cd .tmp-skill
git sparse-checkout set skills/skill-name
cd ..
```

3. Copy to `.opencode/skills/`:
```bash
Copy-Item -Path ".tmp-skill/skills/skill-name" -Destination ".opencode/skills/skill-name" -Recurse
Remove-Item -Path ".tmp-skill" -Recurse -Force
```

4. Validate the skill:
```bash
node -e "const fs=require('fs');const s=fs.readFileSync('.opencode/skills/skill-name/SKILL.md','utf8');const m=s.match(/^---\r?\n([\s\S]*?)\r?\n---/);if(!m){console.log('FAIL: no frontmatter');process.exit(1);}const fm=m[1];const name=(fm.match(/^name:\s*(.+)$/m)||[])[1];const desc=(fm.match(/^description:\s*(.+)$/m)||[])[1];if(!name||!desc){console.log('FAIL: missing name or description');process.exit(1);}const valid=/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name);if(!valid){console.log('FAIL: invalid name format');process.exit(1);}console.log('OK: '+name+' - '+desc.substring(0,80));"
```

5. Restart OpenCode to pick up the new skill.

## From Local Path

```bash
Copy-Item -Path "path/to/skill-folder" -Destination ".opencode/skills/skill-folder" -Recurse
```

## Skill Requirements

A valid OpenCode skill must have:
- `SKILL.md` file (exact name, all caps)
- YAML frontmatter with `name` and `description`
- `name` must be lowercase hyphen-separated, 1-64 chars
- `description` must be 1-1024 chars, explain what and when to use

## Bulk Install from antigravity-awesome-skills

To install multiple skills from the awesome skills repo:
```bash
# Example: install TDD, debugging, and planning skills
$skills = @("test-driven-development", "systematic-debugging", "writing-plans", "brainstorming", "verification-before-completion")
foreach ($s in $skills) {
  Write-Host "Installing $s..."
  # Download SKILL.md from the repo
  Invoke-WebRequest -Uri "https://raw.githubusercontent.com/sickn33/antigravity-awesome-skills/main/skills/$s/SKILL.md" -OutFile ".opencode/skills/$s/SKILL.md"
}
```

## Verify Installation

After installing, verify OpenCode can see the skill:
1. Restart OpenCode
2. Type `/` in the TUI — the skill should appear if it has a slash command
3. Or ask the agent: "What skills are available?"
