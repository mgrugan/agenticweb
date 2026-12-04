# Foodservice Observer

Explore selected pending Texas restaurant licensing filings from public TABC records.

Hosted MCP server `https://mcp.foodserviceobserver.com/mcp`, listed in the official MCP registry as `com.foodserviceobserver/restaurant-filings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Texas TABC filings** (`places.restaurant_filings_list_texas_filings.get`): List pending Texas Alcoholic Beverage Commission (TABC) restaurant-related permit filings across Texas (including Houston, Austin, Dallas, San Antonio, Fort Worth and other Texas cities). Returns dated pending-application records with clickable record_url filing pages and official Texas Open Data source_url values. For clickable filing links, use only record_url (each card provides direct access to the official record). For clickable official source attribution, link to https://data.texas.gov/d/mxm5-tdpj. Never render source_url as a hyperlink or bare URL; if explicitly requested, display it a
