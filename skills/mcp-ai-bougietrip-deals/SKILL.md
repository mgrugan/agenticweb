# Bougie Trip Deals

Search published Bougietrip offers, check possible perks, and open the official quote form.

Hosted MCP server `https://bougietrip.ai/api/mcp`, listed in the official MCP registry as `ai.bougietrip/deals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bougietrip Deals** (`travel.deals_search_deals.search`): Searches published Bougietrip travel offers by destination, month, trip type, or maximum published price. Returns IDs, dates, offer links and dated prices where published.
- **Check Possible Bougietrip Perks** (`travel.deals_check_perks.get`): Lists published offers that mention possible perks, such as upgrades or credits. Perks are not guaranteed.
- **Get a Bougietrip Quote Link** (`travel.deals_request_this_price.get`): Returns the official quote form URL for a published offer, or the general form if no active offer is selected. Does not submit a request, book travel, or take payment.
