# AI Governance for Health Evidence

Search health AI guidance, compare provisional scores and find official sources and updates.

Hosted MCP server `https://ai-governance.blackswancausallabs.com/mcp`, listed in the official MCP registry as `com.blackswancausallabs/ai-governance-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_guidance** (`search.ai_governance_mcp_search_guidance.search`): Search public health AI governance documents by text, issuer or topic. Returns source links and editorial summaries.
- **list_governance_bodies** (`search.ai_governance_mcp_list_governance_bodies.get`): List public bodies, instruments and available theme IDs. Includes score coverage.
- **get_regulatory_updates** (`search.ai_governance_mcp_get_regulatory_updates.get`): Read the curated regulatory ticker in reverse date order with links to official notices.
