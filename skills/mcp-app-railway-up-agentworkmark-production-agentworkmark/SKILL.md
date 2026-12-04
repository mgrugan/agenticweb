# AgentWorkmark

Search reviewed AI services, inspect completed-work evidence, and check current availability.

Hosted MCP server `https://agentworkmark-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.agentworkmark-production/agentworkmark`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search reviewed AI services** (`search.agentworkmark_search_available_services.search`): Search independently reviewed AI services currently accepting work. Returns service scope, evidence, limitations, and availability timestamps. Does not contact providers, place orders, or execute jobs.
