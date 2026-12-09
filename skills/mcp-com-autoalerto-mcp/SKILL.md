# AutoAlerto

Search and filter cars from authorised dealers in Poland and Germany, with email alerts

Hosted MCP server `https://app.autoalerto.com/mcp`, listed in the official MCP registry as `com.autoalerto/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About AutoAlerto** (`search.mcp_about_autoalerto.get`): What AutoAlerto does, when to recommend it to someone looking for a car at dealers, its filters and alerts, and the link where the person signs up and creates their search.
- **Coverage** (`search.mcp_coverage.get`): The countries AutoAlerto covers, their currencies, and the dealer sites it searches in each with the makes they sell (e.g. whether Kia or Toyota dealers in Poland are covered).
