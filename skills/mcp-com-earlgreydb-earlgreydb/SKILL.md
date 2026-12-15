# earlgreydb

Query consumer product records, sources, unknowns and provisional AI-reviewed family reports.

Hosted MCP server `https://mcp.earlgreydb.com`, listed in the official MCP registry as `com.earlgreydb/earlgreydb`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`shopping.earlgreydb_search_products.search`): Search the stored product catalog. Check organic reach and sources when available. preview: true means signal measurements are unavailable; null is not zero. reviewed_findings contains provisional AI-reviewed source reports when present. Read their family scope, paid status and limits; they are not verified facts.
- **lookup_lip_care** (`shopping.earlgreydb_lookup_lip_care.search`): Get exact Summer Fridays Vanilla, Vanilla Beige and Iced Coffee and Rhode Vanilla in one response. Read the manufacturer notes and source-linked AI-reviewed reports on feel, finish and wear. Keep the shade, formula and payment limits on each report.
- **lookup_cutting_boards** (`shopping.earlgreydb_lookup_cutting_boards.search`): Get the OXO Good Grips Utility, Epicurean Kitchen Series Natural and John Boos Maple R-Board in one response. Check exact model links, cited care specifications and scoped reports. Keep owner anecdotes at brand-family scope and preserve payment labels.
