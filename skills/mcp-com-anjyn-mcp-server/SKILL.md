# Anjyn Brand MCP Server

Read-only MCP server for Anjyn verified brand profiles, facts, FAQs, and AI visibility snapshots.

Hosted MCP server `https://anjyn.com/api/mcp/anjyn`, listed in the official MCP registry as `com.anjyn/mcp-server`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_brand_profile** (`tools.mcp_server_get_brand_profile.get`): Retrieve the verified read-only public brand profile, including optional product catalog and pricing overview.
- **list_verified_facts** (`tools.mcp_server_list_verified_facts.get`): List verified public facts about the brand, optionally filtered by category or keyword query.
- **search_brand_faq** (`tools.mcp_server_search_brand_faq.search`): Search official public brand FAQs by keyword query and return the most relevant answers.
- **get_visibility_snapshot** (`tools.mcp_server_get_visibility_snapshot.get`): Retrieve the brand public AI visibility and GEO readiness snapshot, including bot access rules and structured schema status.
