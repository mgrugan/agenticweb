# WhichAgent Car Rental

Deterministic Orange County independent car-rental search and official handoff.

Hosted MCP server `https://whichagent.ai/api/categories/car-rental/mcp`, listed in the official MCP registry as `ai.whichagent/car-rental`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Independent Orange County Car Rentals** (`search.car_rental_search.search`): Searches the published WhichAgent dataset and returns source-linked records for independent Orange County, CA car-rental providers; it excludes national chains and franchises. Use when: the user wants to find independent local providers by city, published vehicle type, or published monthly-rental capability. Do not use when: the user needs live prices or inventory, payment, a reservation, national chains or franchises, or results outside this dataset.
