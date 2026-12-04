# HProxy

Free proxy list, live proxy checker and IP lookup for AI agents. No key, nothing to install.

Hosted MCP server `https://mcp.hproxy.com/mcp`, listed in the official MCP registry as `com.hproxy/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Free proxy list** (`search.mcp_proxy_list.get`): Fetch live free proxies from HProxy's public pool, re-checked around the clock. No key. Returns ip, port, protocols, anonymity, country, city, network, latency and 24h uptime per proxy. Use this when the user wants free proxies to test with. Free proxies are public and come and go, so check them before relying on one.
