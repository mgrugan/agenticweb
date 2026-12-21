# 777 Properties

Search published commercial property listings and articles, and find leasing contact details.

Hosted MCP server `https://777properties.com/mcp`, listed in the official MCP registry as `com.777properties/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get site info** (`search.mcp_get_site_info.get`): Use for company background and official links. Returns the business name, description, contact details, social profiles and site navigation. Read-only.
- **Get contact info** (`search.mcp_get_contact_info.get`): Use when a visitor wants a tour or has a leasing or purchase inquiry. Returns the public contact page, phone number and office address. Read-only.
- **Search listings** (`search.mcp_search_listings.search`): Current (published) listings: office space for lease, commercial property and land for sale. Filter by keyword, type slug, status slug or location slug (see list_taxonomy). Returns price, size, location and page URLs; use get_listing for full details. Read-only.
- **List listing types, locations, statuses and features** (`search.mcp_list_taxonomy.get`): Look up valid filters before searching listings. Returns property types, locations, statuses and feature names from the current catalog. Read-only.
- **List published articles** (`search.mcp_list_articles.get`): Find published articles by keyword or category. Returns titles, slugs, excerpts and source links so you can select an article to read. Read-only.
- **List article categories** (`search.mcp_list_categories.get`): Find category filters for list_articles. Returns each available category with its display name, identifier and slug. Read-only.
