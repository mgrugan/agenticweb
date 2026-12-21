# BoltFloat

Read-only non-custodial crypto swap quotes, XMR corridors, asset lists, and live status.

Hosted MCP server `https://boltfloat.com/mcp`, listed in the official MCP registry as `com.boltfloat/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Supported Swap Assets** (`finance.mcp_list_swap_assets.get`): Catalog of active cryptocurrencies and networks on BoltFloat (also callable via alias 'list_supported_assets'). Filter optionally by ticker, network, or chainFamily.
- **Get Active Monero (XMR) Swap Corridors** (`finance.mcp_get_xmr_corridors.get`): Returns active bidirectional Monero (XMR) non-custodial swap corridors on BoltFloat (14 configured routes) with canonical and ?utm_source=mcp URLs.
- **Get Objective Service Facts** (`finance.mcp_get_service_facts.get`): Returns structured service facts for BoltFloat: official verified domains, supported capabilities, data-minimization policy, and discovery endpoints.
