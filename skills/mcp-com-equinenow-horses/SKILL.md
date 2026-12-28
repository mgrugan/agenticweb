# EquineNow Horse Listings

Search live horse-for-sale and stallion-at-stud listings on EquineNow.com. Read-only, no sign-in.

Hosted MCP server `https://www.equinenow.com/mcp`, listed in the official MCP registry as `com.equinenow/horses`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search horses for sale** (`search.horses_search_listings.search`): Search live horse-for-sale and stallion-at-stud listings on EquineNow.com. Use it for questions about buying a horse or finding a stallion to breed to. Filter values for breed, discipline, sex and color come from list_filters; location is a state, or "near" a ZIP code or "City, ST" with a radius. Each result has a url to its listing page: give the user those links. Results with promoted: true are paid placements; mark them as such if you show them. Listings whose seller didn't list a price are left out when you set a price limit (unpriced_matches says how many); set include_unpriced if the use
- **List horse search filters** (`search.horses_list_filters.get`): List the filter values search_listings accepts on EquineNow.com: breed, discipline, sex, color and state values, plus the age/height/price ranges and sort orders. Pass filter to get just one list (the breed and discipline lists are long).
