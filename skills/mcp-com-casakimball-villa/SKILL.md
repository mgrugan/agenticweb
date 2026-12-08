# Casa Kimball

Plan a stay at an oceanfront villa in Cabrera, Dominican Republic: open dates, exact quotes, holds.

Hosted MCP server `https://www.casakimball.com/mcp`, listed in the official MCP registry as `com.casakimball/villa`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About the house** (`tools.villa_get_house_info.get`): Facts about Casa Kimball. "overview" has the essentials in one page: who it sleeps, the nightly rates by season, what every stay adds, payment and cancellation terms, and arrival times. The others go deeper: house (the place itself), rooms, dining (the chef and meals), activities, arrival (airports and transfers), spa, events (weddings and celebrations), faq.
- **Find open dates** (`tools.villa_find_open_dates.search`): Open stretches on the calendar, long enough for a stay. Each window gives the first possible arrival, the last possible departure, and how many nights fit between them. Turnover days around other stays are already excluded, and arrivals open 7 days out.
