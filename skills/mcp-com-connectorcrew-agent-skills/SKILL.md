# Agent Skills and Plugin Validator by ConnectorCrew.com

Check a SKILL.md or Claude plugin against the published rules. Read-only, no sign-in.

Hosted MCP server `https://connectorcrew.com/agent-skills/mcp`, listed in the official MCP registry as `com.connectorcrew/agent-skills`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a skill file** (`tools.agent_skills_check_skill_file.get`): Checks the text of one SKILL.md against the published Agent Skills specification and Claude's own guide: name, description, optional fields, length, and files it mentions that are missing. Use when someone wrote a skill and asks whether it is correct. Does not run the skill or judge whether it is safe.
