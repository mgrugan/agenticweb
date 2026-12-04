# AskResidents

Resident reviews of homes by address, worldwide: noise, damp, heating and the landlord.

Hosted MCP server `https://askresidents.com/mcp`, listed in the official MCP registry as `com.askresidents/reviews`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Resident reviews of a building by address** (`places.reviews_search_address.search`): Look up a residential building (apartment block, house, residential complex) by its address and get the reviews of people who lived there: ratings 1-5 and their words about noise, damp, heating, water, the landlord or the management. Use before renting or buying a home at an address, in any country.
- **Newest resident reviews** (`places.reviews_latest_reviews.get`): The newest reviews of residential buildings on AskResidents, optionally of one country.
