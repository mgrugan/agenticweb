# eSIMCompare: travel eSIM prices

Cheapest travel eSIM plans for a trip from every provider eSIMCompare tracks, plus a price index.

Hosted MCP server `https://esimcompare.co/mcp`, listed in the official MCP registry as `co.esimcompare/travel-esim-prices`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Travel eSIM price index** (`travel.travel_esim_prices_esim_price_index.get`): What a week of mobile data costs a traveler: the cheapest eSIM with at least 5 GB valid for at least 7 days, per country, from eSIMCompare's price index of 217 countries. With a country: its price, the plan behind it, the cheapest price per GB, the cheapest unlimited week and its rank among all countries. Without one: the median, the cheapest and dearest countries, and which providers are cheapest most often.
- **Compare travel eSIM providers** (`travel.travel_esim_prices_compare_esim_providers.get`): How travel eSIM providers stand against each other on eSIMCompare's data: plans and destinations covered, entry price, best price per GB, share of unlimited plans, an independent verdict, and links to the full review and head-to-head pages. Pass one to four providers, or none for all of them.
