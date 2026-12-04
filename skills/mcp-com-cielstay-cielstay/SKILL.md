# CielStay

The independent index of 140,000+ homes you can book direct, for you and your AI.

Hosted MCP server `https://mcp.cielstay.com/mcp`, listed in the official MCP registry as `com.cielstay/cielstay`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vacation rentals** (`media.cielstay_search_vacation_rentals.search`): Search about 140,000 vacation rentals and longer-stay homes from independent hosts and property managers in 120 countries and territories. Each result lists the ways it can be booked that CielStay holds: the host's own booking site or engine (directUrl / referenceUrl), bookUrl (the same booking page opened through CielStay, which lets CielStay count the referral) and a CielStay listing page (cielstayUrl). CielStay does not take bookings or payments. Results are ranked by fit to the request, with a photo, a price (the average per night of a 3-night stay including the host's fees, before taxes; 
- **Health check** (`media.cielstay_health_check.get`): Check that the CielStay MCP server is reachable and the API is healthy.
