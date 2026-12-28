# Bali Events

Bali's event calendar: what's on today, tonight or this weekend, venues, prices and guides.

Hosted MCP server `https://api.balievents.co/functions/v1/ask-events/mcp`, listed in the official MCP registry as `co.balievents/bali-events`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events in Bali** (`tools.bali_events_search_events.search`): Find events in Bali on Bali Events: what's on today, tonight (from 17:00), tomorrow, this weekend (Friday to Sunday), this week (today and the next six days) or on a date, in Bali time, by area, category, words and free entry. Returns up to 10 events, one row each, with the next start time and its other dates in the time asked, venue, area, the price as the event page shows it and the page link, and the site page that lists them all.
- **Search Bali venues** (`tools.bali_events_search_venues.search`): Find venues on Bali Events (clubs, beach clubs, bars, studios, cafés) by name words and area. Returns each venue with its area, how many upcoming events it lists, and its page link.
- **Search Bali Events guides** (`tools.bali_events_search_guides.search`): Find Bali Events' guides and pages for a question: venue and nightlife guides, month pages, New Year's Eve, Nyepi, festivals, area and category pages. Returns titles, summaries and links, in the user's language where the site has it.
