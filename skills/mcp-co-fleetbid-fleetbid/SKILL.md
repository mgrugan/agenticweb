# FleetBid

Search government and fleet vehicle auctions, sold prices and VIN reports. Read-only, no sign-in.

Hosted MCP server `https://api.fleetbid.co/mcp`, listed in the official MCP registry as `co.fleetbid/fleetbid`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open auction lots** (`search.fleetbid_search_lots.search`): Search the open government and fleet vehicle auction lots FleetBid collects from public auction sites. Returns at most 25 lots with price, close time, location and a link to the auction site. With no query, the lots closing soonest come first.
- **Sold prices** (`search.fleetbid_sold_prices.get`): Sold lots that match a category, state, make and model: how many sold, the median winning bid and the ten most recent sales. Winning bids are as the auction site reported them, without the buyer's premium, taxes or fees.
- **List auction sources** (`search.fleetbid_list_sources.get`): The auction sites FleetBid reads, with the number of open lots each has now.
