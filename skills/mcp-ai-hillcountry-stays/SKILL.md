# HillCountry.ai: Texas Hill Country stays and trip planning

Search, price and book Backroads Hill Country rentals and plan a Texas Hill Country trip.

Hosted MCP server `https://hillcountry.ai/mcp`, listed in the official MCP registry as `ai.hillcountry/stays`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stays** (`travel.stays_search_stays.search`): Find Backroads houses by dates, party, pets, town, region, water, building type (cabin, lodge, tipi...) and features. With dates, booked houses are dropped and each result has a live all-in quote and a booking link; not_bookable gives the reason for each refusal, without a price. Up to 12 per call: pass next_offset back as offset for more (null means all seen).
- **Policies** (`travel.stays_get_policies.get`): Cancellation, fees, pets, check-in times, booking and payment.
- **Events** (`travel.stays_get_events.get`): Hill Country events by town, or near a place, optionally between two dates, optionally matching words (rodeo, music, Christmas).
