# Makeroo

Search the Makeroo product directory and submit your product from your own agent.

Hosted MCP server `https://makeroo.app/mcp`, listed in the official MCP registry as `app.makeroo/makeroo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`shopping.makeroo_search_listings.search`): Search live Makeroo listings by keyword across name, tagline, description and tags. Omit query to browse the newest. Narrow by pricing, open source and platform; a listing whose value is unknown never matches that filter. Each listing carries attributes: pricing, openSource, repoUrl and platforms, null when unknown.
- **List categories** (`shopping.makeroo_list_categories.get`): List valid category ids and names for submit_listing.
