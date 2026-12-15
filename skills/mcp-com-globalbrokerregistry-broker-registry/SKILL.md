# Global Broker Registry

Which brokers let foreigners buy stocks in 155 markets, by country of residence, with warnings

Hosted MCP server `https://globalbrokerregistry.com/mcp`, listed in the official MCP registry as `com.globalbrokerregistry/broker-registry`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List warnings and exit risks** (`data.broker_registry_list_warnings.get`): Brokers the registry warns against, brokers to use with caution (with the reason), and markets where getting money back out is the risk, graded high / elevated / watch with an as-of date.
- **Search markets and brokers** (`data.broker_registry_search_registry.search`): Find markets and brokers whose name, id or code matches a query. Use it to resolve names before calling get_market or get_broker.
- **Recent registry changes** (`data.broker_registry_recent_changes.get`): Dated events, newest first: first-hand confirmations and other dated evidence, warnings issued, exit-risk assessments, page reviews.
