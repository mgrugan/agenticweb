# Mighty Travels historical deals

Read-only delayed airfare and hotel deals. Not live or bookable.

Hosted MCP server `https://www.mightytravels.com/mcp`, listed in the official MCP registry as `com.mightytravels/historical-deals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Historical deals catalog** (`travel.historical_deals_catalog.get`): Read-only. Coverage, age windows, and the parameter list. Prices are not live or bookable.
- **Search delayed fare alerts** (`travel.historical_deals_search_fare_alerts.search`): Read-only fare alerts sent more than 21 days ago. Round-trip price includes taxes and fees. Not bookable.
- **Search delayed hotel alerts** (`travel.historical_deals_search_hotel_alerts.search`): Read-only hotel alerts sent more than 21 days ago. Not a live rate and not a booking.
- **Search delayed MightyDeals** (`travel.historical_deals_search_deals.search`): Read-only MightyDeals found 20 to 50 days ago, including fares above the alert CPM limit once they are 20 days old. Not today and not bookable.
- **Download delayed MightyDeals** (`travel.historical_deals_download_deals.get`): Read-only paged snapshot, newest first. Indexed filters only. Price and date filters belong on search_deals.
