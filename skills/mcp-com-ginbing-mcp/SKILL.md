# Ginbing

Search China trademark goods and services and prepare your Ginbing trademark application draft.

Hosted MCP server `https://mcp.ginbing.com/mcp`, listed in the official MCP registry as `com.ginbing/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search CNIPA goods and services** (`search.mcp_search_taxonomy.search`): Search CNIPA (China National Intellectual Property Administration) goods and services for a China trademark filing by English or Chinese keyword, optionally filtered to one Nice class (1–45). Returns labelZh (authoritative Chinese filing text), label (CNIPA English name), standardItem (true for standard Nice/CNIPA items, which rank first among equally relevant matches), itemCode, groupCode/groupLabel/groupLabelZh (similarity group), and itemId (for validate_taxonomy_items or /apply?step=goods&item=... links). Pass itemId values in addItemIds to update_filing_draft. If only non-standard items m
