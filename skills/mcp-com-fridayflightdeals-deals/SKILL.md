# Friday Flight Deals

The newest cheap flight deals from the Friday Flight Deals newsletter.

Hosted MCP server `https://fridayflightdeals.com/mcp`, listed in the official MCP registry as `com.fridayflightdeals/deals`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Friday Flight Deals** (`travel.deals_open_friday_flight_deals.get`): Open the Friday Flight Deals app, which shows the latest cheap flight deals. If you call this, do not also call get_latest_deals.
- **Get latest flight deals** (`travel.deals_get_latest_deals.get`): Fetch the latest cheap flight deals from the Friday Flight Deals newsletter (title, url, date, summary) to answer a question about them. It shows a deals widget, so skip it if open_friday_flight_deals was already called.
- **Business and first class guide** (`travel.deals_get_premium_cabin_guide.get`): Typical price, airlines, lounges and booking tips for business or first class to a destination such as japan, dubai, london, europe or hawaii.
- **Flight booking tips** (`travel.deals_get_booking_tips.get`): Answer when to book, which day is cheapest to fly and how far ahead to buy, with data-backed tips. Optionally filter by topic keywords.
