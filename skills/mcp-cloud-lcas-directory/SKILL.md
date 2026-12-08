# lcas

Find ERC-8004 agents on Ethereum and Base whose MCP or A2A endpoints actually answer.

Hosted MCP server `https://lcas.cloud/mcp`, listed in the official MCP registry as `cloud.lcas/directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search agents** (`search.directory_search_agents.search`): Search the lcas directory of ERC-8004 agents. Returns newest first, one entry per group of copies, with which service types passed lcas's last check. Use get_agent for full details.
- **Find tools** (`search.directory_find_tools.search`): Find single MCP tools or A2A skills that do something, across all agents. Only endpoints that passed lcas's last daily check. Ordered by reliability, not by a score: endpoints whose weekly live test passed first, then by days working in the last 30, then by how well the words match. Each result has the endpoint to connect to and its check history.
- **Directory status** (`search.directory_directory_status.get`): Which chains lcas indexes, how far each is synced, how many agents are hidden by content moderation, and lcas's current announcement (null when there is none).
