# TransfersCO Fares

Fixed all-in prices for transfers, chauffeur, car hire and tours across Africa, with a booking link.

Hosted MCP server `https://www.transfersco.africa/v1/mcp/public`, listed in the official MCP registry as `africa.transfersco/fares`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find tours and experiences** (`tools.fares_find_tours.search`): Search TransfersCO's guided tours and day experiences across Africa — safari and game drives, Victoria Falls, Cape Town and the Winelands, Zanzibar, cultural and city tours. Returns each tour with its per-person price, duration, city and a bookUrl to its page, where the traveller picks a departure and pays. Tours whose published price is not yet denominated in the currency of the country they run in are withheld and reported as quoted-on-request rather than shown at a figure that would mislead. Read-only: this tool does not book anything.
