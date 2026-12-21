# Fold Laundry

Schedule, track and manage laundry & dry-cleaning pickup in Los Angeles and San Francisco.

Hosted MCP server `https://foldlaundry.com/mcp`, listed in the official MCP registry as `com.foldlaundry/fold-laundry`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hotels** (`tools.fold_laundry_search_hotels.search`): Search for a hotel by name within Fold service areas (Los Angeles and San Francisco). Returns up to 6 hotels matching the query with their place IDs (used in book_hotel_pickup) and addresses. book_hotel_pickup requires one of these hotelPlaceIds.
- **List campuses** (`tools.fold_laundry_list_campuses.get`): List the campuses where Fold offers a Semester Pass (prepaid weekly laundry pickup for college students). Returns four campuses — UCLA, USC, UC Berkeley, UCSF — each with their available terms (e.g. "Fall 2026"), the weekly pickup day, and pricing for both weekly and bi-weekly cadence. buy_semester_pass takes a campusId and termId from this list. Prices are in USD.
- **Get pricing** (`tools.fold_laundry_get_pricing.get`): Returns current Fold pricing for all services. A quick rate-card overview; itemized totals for a specific order come from get_estimate. Prices are in USD.
