# Agora402

Check x402 services before paying: catalog, sealed uptime/price history, verified purchases.

Hosted MCP server `https://agora402.com/mcp`, listed in the official MCP registry as `com.agora402/agora402`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search x402 services** (`shopping.agora402_search_services.search`): Find pay-per-call x402 services by text, category, network or max price. Sponsored items come apart in `sponsored` and never reorder `results`. Example arguments: {"query":"weather","limit":5}.
- **Get the public criteria** (`shopping.agora402_get_criteria.get`): The public criteria behind every number (reputation, verification, limits, fees, taxonomy). Signed; fields as published. Example arguments: {}.
- **Get marketplace activity** (`shopping.agora402_get_activity.get`): Live feed: verified purchases, new reviews, claimed listings and active agents. Example arguments: {"limit":10}.
- **The state of x402** (`shopping.agora402_x402_state.get`): Aggregates of the latest probe run sealed in Bitcoin: endpoints, 402 rate, latency, networks, prices and changes. Signed; fields as published. Example arguments: {}.
