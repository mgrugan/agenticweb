# AchenSeeHeimat

Live availability and prices for 7 holiday apartments on Lake Achensee, Tyrol (read-only).

Hosted MCP server `https://achenseeheimat.at/agent/mcp`, listed in the official MCP registry as `at.achenseeheimat/availability`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List apartments** (`tools.availability_list_apartments.get`): List all 7 AchenSeeHeimat apartments with size, view, outdoor space, dog policy, page link and lowest nightly price. Descriptions are in German.
- **Price overview** (`tools.availability_get_price_overview.get`): Overview of what AchenSeeHeimat apartments cost when: per month (or week) and per apartment the lowest, average and highest nightly rate on free nights, availability level, minimum stay, the cheapest night and the cheapest example stay (default 7 nights) with estimated total incl. final cleaning and a bookingUrl. Covers up to 12 months (default: the first 6 bookable months). Use it for general price questions, to compare seasons or apartments, or to find the cheapest time; then confirm concrete dates with check_availability.
