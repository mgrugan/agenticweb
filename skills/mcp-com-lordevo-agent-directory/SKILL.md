# Lordevo Agent Directory

Search a directory of agent-callable services, incl. x402 pay-per-call APIs on Base.

Hosted MCP server `https://lordevo.com/mcp`, listed in the official MCP registry as `com.lordevo/agent-directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Lordevo Agent Directory** (`search.agent_directory_search_services.search`): Find APIs, x402 pay-per-call endpoints (USDC on Base) and MCP servers by keyword. Returns endpoint, price, payment method, auth and docs for each result. Read-only.
- **List verified x402 services** (`search.agent_directory_list_verified.get`): x402 pay-per-call endpoints whose live unpaid HTTP 402 quote equals the listed price, with latency and last check time. Cheapest first by default. Read-only; Lordevo checks without paying.
- **List categories** (`search.agent_directory_list_categories.get`): Categories in the directory with listing counts.
