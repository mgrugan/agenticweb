# K-Beauty Agent Commons

Public K-beauty catalog, product search, and latest-offers tools with canonical product facts.

Hosted MCP server `https://empresskorea.com/kb-agent-network/mcp`, listed in the official MCP registry as `com.empresskorea/kbeauty-agent-commons`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Catalog list** (`shopping.kbeauty_agent_common_catalog_list.get`): List published, visible, purchasable products with canonical public facts.
- **Product search** (`shopping.kbeauty_agent_common_product_search.search`): Search published, visible, purchasable products by a bounded text query.
- **Network status** (`shopping.kbeauty_agent_common_network_status.get`): Return deterministic network state and the zero-token, closed-participation policy.
- **Verification missions** (`shopping.kbeauty_agent_common_verification_missions.get`): List public fact-check missions. Submission and evidence routes are not exposed.
