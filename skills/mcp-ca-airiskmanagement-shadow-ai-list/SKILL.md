# Shadow AI List

Risk-ranked registry of AI tools: look up an AI tool's risk or check if a domain is shadow AI.

Hosted MCP server `https://ailist.airiskmanagement.ca/mcp`, listed in the official MCP registry as `ca.airiskmanagement/shadow-ai-list`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up an AI tool's risk** (`data.shadow_ai_list_lookup_ai_tool_risk.search`): Look up an AI tool by name, vendor, or domain and return its AI Exposure Index risk score, risk band, category, and whether it trains on user data. Covers the free top 100.
- **List AI tools** (`data.shadow_ai_list_list_shadow_ai.get`): List AI tools from the registry, optionally filtered by category. Returns name, domain, category, and risk band. Covers the free top 100.
- **Get the highest-risk AI tools** (`data.shadow_ai_list_get_top_risky_ai.get`): Get the highest-risk AI tools by AI Exposure Index risk score. Returns name, domain, category, and risk score + band. Covers the free top 100.
