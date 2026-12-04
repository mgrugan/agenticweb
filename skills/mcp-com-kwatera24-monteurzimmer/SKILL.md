# kwatera24 Monteurzimmer

Worker accommodation in Germany for companies: search, view, request offers, book.

Hosted MCP server `https://www.kwatera24.com/mcp`, listed in the official MCP registry as `com.kwatera24/monteurzimmer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Freie Unterkünfte suchen** (`media.monteurzimmer_search_availability.search`): Find furnished worker accommodation (Monteurwohnungen) in Germany within 50 km of a town for a date range and team size. Returns free units first (fitting the whole team, bookable online, then by distance), occupied units last with free_from, the date they are free again. With net price per person and night, beds, features and links. Prices exclude 7 % VAT. Up to 12 free and 4 occupied units per page; total and next_page tell if there are more. A country or federal state is too broad: use list_offers for everything.
- **Alle Angebote** (`media.monteurzimmer_list_offers.get`): All current accommodation offers in Germany, without a place, grouped by town: per unit id, beds, net price per person and night, available today or free_from. For a date range or a job site use search_availability with the town.
