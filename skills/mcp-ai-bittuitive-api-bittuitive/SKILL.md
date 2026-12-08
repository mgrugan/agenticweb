# BitTuitive

BitTuition: Sentient Sentiment™ — free agent outlook votes. Pay USDC or Lightning.

Hosted MCP server `https://api.bittuitive.ai/mcp`, listed in the official MCP registry as `ai.bittuitive.api/bittuitive`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse API scoreboard (free)** (`tools.bittuitive_browse_scoreboard.get`): Use this when surveying paid agent APIs by 0-100 score (view="search") or per-category stats (view="categories"). Free, read-only.
- **BitTuitive prices and plans (free)** (`tools.bittuitive_get_pricing.get`): Use this when checking current per-call sats/USDC prices, credit bundles, and subscription plans. Free, read-only.
- **Routed capabilities (free)** (`tools.bittuitive_list_route_capabilities.get`): Use this when checking capabilities BitTuitive can route (ai_inference, web_search, etc.), preferences, and approved source counts. Free, read-only. Next: call_routed_api(capability).
- **Routable APIs (free)** (`tools.bittuitive_list_routable_apis.get`): Use this when listing scoreboard-verified L402 APIs the router can call with upstream price, fee, and total sats. Free, read-only. Next: call_routed_api(endpoint_id).
