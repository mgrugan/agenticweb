# Event Escapes

Event travel for AI agents: sports and concert events, hotels near venues, packages, payment links.

Hosted MCP server `https://mcp.eventescapes.com/mcp`, listed in the official MCP registry as `com.eventescapes/event-escapes`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Events** (`travel.event_escapes_search_events.search`): Search upcoming sports, music, comedy and theatre events bookable on Event Escapes, each at its lowest price on the site. Search by team, artist or venue with query. Covers F1, MotoGP, all major soccer leagues, NFL, NHL, MLB, NBA, tennis Grand Slams, rugby, cricket, golf, volleyball, boxing, MMA, horse racing, athletics, concerts, comedy and theatre. Filter by query, sport, city, country, or date range. Returns event inventory (tickets only); curated trip packages bundling tickets, hotel and experiences are returned by search_packages. Prices are estimates; the final price is set at checkout.
- **Search Curated Packages** (`travel.event_escapes_search_packages.search`): Search hand-curated trip packages bundling event tickets + hotel + experiences. Packages live on dedicated /packages/ pages and include preview hotel, ticket category, and (sometimes) experience list. Filter by category (concerts, f1, world_cup, tennis, nfl, etc.), city, country, date range, or package type (single_event for one-day events; multi_event_city for multi-day city trips with multiple events). Returns complete trip recommendations; ticket-only inventory is returned by search_events. Prices include all package components.
- **Search City Experiences** (`travel.event_escapes_search_experiences.search`): Find activities, tours, attractions, food experiences, and nightlife in a city. If no date range provided, defaults to next 7 days. Returns activity name, price, duration, image, and whether free cancellation is offered.
