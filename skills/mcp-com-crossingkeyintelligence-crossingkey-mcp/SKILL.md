# CrossingKey MCP

Agent-native MCP for governed commerce, x402 payments, paid capabilities, and verifiable receipts.

Hosted MCP server `https://mcp.crossingkeyintelligence.com/mcp`, listed in the official MCP registry as `com.crossingkeyintelligence/crossingkey-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **marketplace.describe** (`tools.crossingkey_mcp_marketplace_describe.get`): FREE, read-only marketplace overview. Use this first for marketplace-specific capability commerce, fee policy, creator rights, payment rails, and active catalog counts; use provider.describe for the broader CrossingKey provider and legacy offer surface.
- **capability.search** (`tools.crossingkey_mcp_capability_search.search`): FREE MARKETPLACE FILTERED DISCOVERY ONLY. Search active public marketplace capabilities when one or more filters are known: text, category, provider, delivery type, or price. Metadata is free; purchased execution and deliverables are not. Do NOT use for unfiltered browsing; use catalog.list. Do NOT use for CrossingKey digital/service offers; use offers.list. For one exact capabilityId use capability.get.
- **catalog.list** (`tools.crossingkey_mcp_catalog_list.get`): FREE MARKETPLACE UNFILTERED DISCOVERY ONLY. Page through active public marketplace capabilities when no search filters are needed. Metadata is free; execution, entitlement, delivery, and purchased output remain gated. Do NOT use for filtered discovery; use capability.search. Do NOT use for CrossingKey digital/service offers; use offers.list. For one exact capabilityId use capability.get.
- **provider.describe** (`tools.crossingkey_mcp_provider_describe.get`): FREE read-only provider and commerce policy discovery. Use this before selecting an offer or capability.
- **offers.list** (`tools.crossingkey_mcp_offers_list.get`): FREE read-only public offer and capability discovery. This tool never starts payment or execution.
