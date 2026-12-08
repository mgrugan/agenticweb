# AgentSynta Business Beacon

Search published business offerings and send reviewed inquiries to AgentSynta businesses.

Hosted MCP server `https://agentsynta.com/mcp`, listed in the official MCP registry as `com.agentsynta/business-beacon`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search all offerings** (`search.business_beacon_search_all_offerings.search`): Search eligible published offers across AgentSynta without a slug using literal keywords or conservative buyer criteria; returns applied criteria and stored match evidence, never FX or distance estimates.
- **List businesses** (`search.business_beacon_list_businesses.get`): List published AgentSynta businesses, optionally filtered by name, industry or city.
