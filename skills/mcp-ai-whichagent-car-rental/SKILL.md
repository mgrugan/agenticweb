# WhichAgent Car Rental

Deterministic Orange County independent car-rental search and official handoff.

Hosted MCP server `https://whichagent.ai/api/categories/car-rental/mcp`, listed in the official MCP registry as `ai.whichagent/car-rental`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Orange County Car Rentals** (`search.car_rental_search.search`): Returns normalized, source-linked business records for independent Orange County, CA car-rental providers. Use when: the user wants to find or compare independent local car-rental businesses in Orange County with constraints such as city, vehicle type, or monthly rentals. Do not use when: the user needs national chains or franchises, a category outside car rentals, guaranteed real-time prices or inventory, payment, or a completed reservation.
