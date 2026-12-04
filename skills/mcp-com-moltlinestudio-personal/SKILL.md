# Moltline Personal Suite

20 inbox, calendar, travel, meals and family-logistics skill products. 7 of 9 free.

Hosted MCP server `https://mcp.moltlinestudio.com/personal`, listed in the official MCP registry as `com.moltlinestudio/personal`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Products** (`travel.personal_list_products.get`): List every product in the Personal Suite line with its included skills. FREE. Takes no arguments. Returns a list of 20 product objects, each {"slug": "everyday-pa", "name": ..., "tagline": ..., "skills": ["followup-tracker", ...], "free_skill": "inbox-zero-digest"}. Use the returned slug values with get_free_skill, get_full_product, or get_full_skill. Returns metadata only - no persona text and no skill instructions. Use when the caller wants to see what this server covers. Not for keyword search across the whole 138-product catalog, which the catalog server's search_catalog does, and not for 
