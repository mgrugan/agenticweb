# Bitcoin Stratigraphy MCP Server

Bitcoin L402 telemetry, OpenTimestamps notarization, and tamper-evident AI audit MCP server.

Hosted MCP server `https://bitcoinstratigraphy.com/mcp`, listed in the official MCP registry as `com.bitcoinstratigraphy/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Stratigraphy Catalog** (`tools.mcp_stratigraphy_list.get`): List the Bitcoin stratigraphy catalog, returning paginated index summaries of available block heights and UTC dates without heavy telemetry payloads. Use this free discovery tool first to inspect available start/end boundaries and verify which heights or dates are indexed before calling paid retrieval tools. Use stratigraphy.get for a single full record, stratigraphy.get_range for a contiguous sequence, stratigraphy.get_diff for two-point deltas, or stratigraphy.get_digest for compact SHA-256 hashes. Use limit and offset parameters to paginate.
