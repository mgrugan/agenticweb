# Estodia

Read-only home maintenance guides, checklists and city service pages for AI agents, with citations.

Hosted MCP server `https://estodia.com/mcp`, listed in the official MCP registry as `com.estodia/estodia`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Estodia guides** (`tools.estodia_search_guides.search`): Search Estodia's homeowner guides and help center articles by keywords (for example "dryer vent cleaning cost" or "winterize a vacant home"). Returns titles, summaries, canonical URLs and citation lines.
- **Get a home maintenance checklist** (`tools.estodia_get_maintenance_checklist.get`): Home maintenance tasks with frequency, best timing, rough cost and notes, filtered by season (spring, summer, fall, winter) and/or home system (hvac, plumbing, roof, gutters, electrical, pest, exterior, yard, appliances).
- **Find Estodia city service pages** (`tools.estodia_find_service_pages.search`): Find Estodia's local service pages for a service and/or city (for example service "dryer vent cleaning", city "Memphis"). Returns the page URL, typical cost, best timing for the local climate and what each page covers.
- **List Estodia service areas** (`tools.estodia_list_service_areas.get`): List the U.S. cities that have Estodia service pages, optionally for one state, with links to each city's service pages.
