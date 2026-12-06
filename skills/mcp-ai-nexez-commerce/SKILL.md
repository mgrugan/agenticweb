# Nexez Agentic Commerce

Find Nexez sellers, inspect offers, and validate checkout or negotiation before buyer approval.

Hosted MCP server `https://nexez.app/mcp`, listed in the official MCP registry as `ai.nexez/commerce`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Nexez offers** (`search.commerce_nexez_search.search`): Find services or products for a specific buyer request. Returns JSON text with ranked results, structured offers, listing slugs, agent.json URLs, and applied filters. Use nexez_directory for broad browsing, then nexez_get_page to inspect an exact offer before a dry run.
- **Browse the Nexez directory** (`search.commerce_nexez_directory.get`): Browse published Nexez listings without requiring a buyer query. All filters are optional. Returns directory JSON text with listing summaries and readiness information. Use nexez_search when you need ranked matches for a specific buyer request.
