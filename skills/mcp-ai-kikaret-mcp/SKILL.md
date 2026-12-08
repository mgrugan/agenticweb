# KIKARET

Structured Japanese childcare facility data with source-backed facts for AI.

Hosted MCP server `https://mcp.kikaret.ai/mcp`, listed in the official MCP registry as `ai.kikaret/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ping** (`data.mcp_ping.get`): Check whether the KIKARET MCP server is available.
- **search_facilities** (`data.mcp_search_facilities.search`): Search KIKARET for childcare facilities by facility name. Use this first when you do not know the facility_id. Returns facility IDs and basic location/contact information.
