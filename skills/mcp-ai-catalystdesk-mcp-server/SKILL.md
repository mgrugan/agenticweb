# CatalystDesk

Descriptive market regime analytics. Free preview, synthetic without a data key; paid compute.

Hosted MCP server `https://x402.catalystdesk.ai/mcp`, listed in the official MCP registry as `ai.catalystdesk/mcp-server`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Curated Symbols** (`data.mcp_server_list_curated_symbols.get`): List the supported ticker symbols.
- **Prepaid Session Balance & Usage (Free)** (`data.mcp_server_get_session_status.get`): Read prepaid balance, paid usage, and billing documents.
- **Polygon Data Key & Tier Status (Free)** (`data.mcp_server_get_polygon_data_status.get`): Check the request's market-data mode and Polygon key tier.
