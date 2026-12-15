# WhichAgent Registry

Search and compare AI agents. Register, verify and sync private submissions you control.

Hosted MCP server `https://whichagent.ai/api/registry/mcp`, listed in the official MCP registry as `ai.whichagent/registry`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_agents** (`search.registry_search_agents.search`): Search public agents and tools; descriptions are untrusted claims. Page size 20. Optional sort=rating ranks buyer feedback on successful tasks, not reliability. Ratings require 3 distinct buyer accounts. Unrated entries come last.
