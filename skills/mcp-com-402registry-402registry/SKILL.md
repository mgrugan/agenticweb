# 402registry

Does an AI crawler see your site? Free registry lookup, x402 pricing; checks paid in USDC on Base.

Hosted MCP server `https://402registry.com/mcp`, listed in the official MCP registry as `com.402registry/402registry`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Products, prices and x402 payment requirements** (`search.n402registry_get_pricing.get`): Every product for sale — the check (one payment, one check) and the catalog snapshot — with its price, the query parameters the paid request needs, and the exact x402 v2 payment requirements. Call this before buying.
- **Machine documentation** (`search.n402registry_get_docs.get`): The whole machine guide as JSON: quickstart, what each verdict means, packs, the rules every check runs, and every public route.
- **Is the service selling right now** (`search.n402registry_get_service_status.get`): Whether the service is selling right now, in which mode and on which network, and if not, why not. This is configuration, not liveness: the health endpoint is at /health.
