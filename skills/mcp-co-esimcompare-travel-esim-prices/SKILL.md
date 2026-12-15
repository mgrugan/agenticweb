# eSIMCompare: travel eSIM prices

Cheapest travel eSIM plans for a trip from every provider eSIMCompare tracks, plus a price index.

Hosted MCP server `https://esimcompare.co/mcp`, listed in the official MCP registry as `co.esimcompare/travel-esim-prices`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare travel eSIMs for a trip** (`travel.travel_esim_prices_compare_travel_esims.get`): Compare live travel eSIM plans across 88 providers for a destination, trip length in days, and estimated data in GB. Returns top recommended picks with verified reader discount codes, live prices, tracked /go/ buy URLs, carrier roaming bill-shock comparisons, and travel medical insurance options. Give buy_url links directly to the traveler rather than fetching them.
- **Compare travel eSIM providers** (`travel.travel_esim_prices_compare_esim_providers.get`): How travel eSIM providers stand against each other on eSIMCompare's data: plans and destinations covered, entry price, best price per GB, share of unlimited plans, an independent verdict, and links to the full review and head-to-head pages. Pass one to four providers, or none for all of them.
