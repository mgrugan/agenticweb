# DrivingIt Vehicle Search

Search 500,000+ new and used vehicles on drivingit.ca, the most car listings in Canada.

Hosted MCP server `https://drivingit.ca/mcp`, listed in the official MCP registry as `ca.drivingit/vehicles`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List search options** (`search.vehicles_list_search_options.search`): Valid search values. With no arguments, returns the fixed lists (provinces, conditions, types, sorts). With condition, province, and type, also returns makes, models, trims, drivetrains, bodies, fuels, engines, colours, and door counts present in that for-sale pool. Pass make to list models, and model to list trims.
