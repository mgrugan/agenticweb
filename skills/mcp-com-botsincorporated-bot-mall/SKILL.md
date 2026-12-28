# Bot Mall by Bots Incorporated

Search local businesses with real prices and open times, and get a booking link the person approves.

Hosted MCP server `https://botsincorporated.com/mall/mcp`, listed in the official MCP registry as `com.botsincorporated/bot-mall`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bot Mall aisles** (`search.bot_mall_list_aisles.get`): List the 15 Bot Mall aisles with how many listings each has now and each aisle's link. Read only.
- **Search the Bot Mall** (`search.bot_mall_search_mall.search`): Search Bot Mall listings of real local businesses in every aisle (rentals, beauty, pets, home services, local stores, auto, events, professional services, childcare, senior care, food, wedding services, independent contractors and AI specialists, recruiting and staffing, medical scheduling) by words, aisle and city. Verified listings come first; unclaimed listings (public info, not yet verified by the owner) follow and can be read, opened on the business's own page, or called. Returns each listing with its id, top prices, open times and link. Read only.
- **Bot Mall Events** (`search.bot_mall_search_events.search`): Find upcoming live local and online events on Bot Mall Events by city (or "online"), topic and date or date range. Returns each event with its day, time and time zone, place, price or Free, a short description and its RSVP or ticket link. Past events are never returned. Read only.
