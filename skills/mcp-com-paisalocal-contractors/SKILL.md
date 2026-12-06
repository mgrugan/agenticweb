# PaisaLocal

Prices outdoor kitchens, concrete and stone walls in Dallas-Fort Worth and books site visits.

Hosted MCP server `https://api.paisalocal.com/api/mcp`, listed in the official MCP registry as `com.paisalocal/contractors`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the site** (`tools.contractors_search_site.search`): Search paisalocal.com's public pages (Dallas-Fort Worth city cost pages, stone pages, guides, blog posts, developer docs) and return the best matches, each with title, url, description, city, project_type and dateModified. q is the search words. project_type (concrete, retaining-wall, outdoor-kitchen, curb-stone, french-drain) and city (a Dallas-Fort Worth city name) narrow the results. Send q, a filter, or both. Paginated with limit and offset. Read only.
