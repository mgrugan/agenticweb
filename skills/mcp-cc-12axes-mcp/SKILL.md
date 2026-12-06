# 12Axes.cc

Explore political views across 12 dimensions, score questionnaires, and look up political profiles.

Hosted MCP server `https://12axes.cc/api/mcp`, listed in the official MCP registry as `cc.12axes/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get 12 Axes web test link** (`tools.mcp_axes_get_test_link.get`): Return the official 12axes.cc browser test link and available test lengths (Quick 36, Full 60, Extreme 288). Use this when a user wants to take the 12 Axes Political Test; after finishing in the browser, they can paste their result link or QR share card back here for analysis.
- **Search 12 Axes reference profiles** (`tools.mcp_axes_search_profiles.search`): Search ideologies, political figures, countries, and political parties by name, id, or keyword.
- **Search 12 Axes statements** (`tools.mcp_axes_search_questions.search`): Search the 288-statement 12 Axes question bank by keyword or filter by axis id.
