# OpenPageScore

Free domain authority, backlinks, link gap and similar domains from the Common Crawl web graph.

Hosted MCP server `https://openpagescore.com/mcp`, listed in the official MCP registry as `com.openpagescore/openpagescore`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Domain ranking** (`tools.openpagescore_top_domains.get`): The strongest domains in the world or in one TLD. tld: TLD without the dot, e.g. "pl", "de", "com"; empty = global ranking (first million positions). by: "openpagescore" (default, overall authority), "pagerank" (strength of incoming links) or "harmonic" (closeness to the rest of the web, Crawl Priority). offset: how many positions to skip (up to 100000). limit: 1-100.
