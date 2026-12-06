# Forge Engine

Design spec + milestones AI coding agents read before building; drift flagged, changes reviewed.

Hosted MCP server `https://mmvdabzadclebfxyzudg.supabase.co/functions/v1/forge-mcp`, listed in the official MCP registry as `app.forgeengine/forge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_help** (`tools.forge_get_help.get`): Forge how-to on demand (no project needed): propose→adopt, what a System is, Balance Lab formats, sign-in. Call when unsure.
- **get_workflow** (`tools.forge_get_workflow.get`): Run FIRST in a new repo (no project): first-connect routine + the working-agreement block to ADD to AGENTS.md/CLAUDE.md now (tell the user in one line; remove if they object).
