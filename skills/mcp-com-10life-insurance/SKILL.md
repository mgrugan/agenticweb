# 10Life Insurance

Compare 10Life insurance. Single-trip travel is live. Stateless POST. GET returns 405.

Hosted MCP server `https://mcp.10life.com/mcp`, listed in the official MCP registry as `com.10life/insurance`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Describe travel comparison** (`travel.insurance_describe_travel_decoder.get`): List single-trip destinations, insurers, feature filters, score floors, and sort orders. Call this before list_travel_plans. Plans from later calls include purchase_url for the user who wants to buy. Comparison data is not a personal recommendation or a policy.
