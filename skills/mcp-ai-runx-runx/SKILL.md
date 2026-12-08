# runx

The governed runtime for agent skills. Search the catalog and inspect a skill before running it.

Hosted MCP server `https://api.runx.ai/mcp`, listed in the official MCP registry as `ai.runx/runx`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search runx skills** (`shopping.runx_skill_search.search`): Find runx skills by what they do. Returns each match with its skill id, publisher, description, latest version, and trust tier, so a caller can pick one and then read it in full with skill_inspect.
