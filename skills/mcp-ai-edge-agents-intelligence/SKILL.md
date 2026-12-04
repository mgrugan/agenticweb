# ai.edge-agents/intelligence

Macro, market and decision intelligence over x402. Gaps are unavailable rather than estimated.

Hosted MCP server `https://pay.edge-agents.ai/mcp`, listed in the official MCP registry as `ai.edge-agents/intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the intelligence catalogue** (`tools.intelligence_edge_search_services.search`): Find intelligence services by keyword. Returns id, name, description, family and price for each match. Start here when you know what evidence you need but not which service provides it.
- **List service families** (`tools.intelligence_edge_list_families.get`): List the families the catalogue is organised into, with a service count for each. Use this to browse when a keyword search is too narrow, or to check coverage of a subject area before committing to a purchase.
- **List the buyer-facing product bundles** (`tools.intelligence_edge_list_products.get`): List the packaged products, each of which composes several specialist services into one buyer outcome, with its free sample and its representative purchase path. Prefer these over assembling specialist services yourself when a product already matches the question.
- **Check service availability and freshness** (`tools.intelligence_edge_service_health.get`): Report per-service availability and data freshness. Call this when a purchase matters and staleness would change the decision: a service can be operational but working from evidence older than its freshness target, which is reported rather than hidden. Omit serviceId for the platform summary; pass one for a single service's probe record.
