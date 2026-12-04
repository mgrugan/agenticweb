# CourtsApp

Find pickleball, tennis and padel courts, open play, coaches and tournaments, and book on CourtsApp.

Hosted MCP server `https://api.courtsapp.com/mcp`, listed in the official MCP registry as `com.courtsapp/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Tournaments** (`media.mcp_search_tournaments.search`): Use this when the user wants tournaments or leagues to play in, near a location or by name. Not for court availability (search_courts), open play (search_open_play) or coaching (search_lessons). Typical asks: "pickleball tournaments near me", "tennis leagues in Dallas", "any tournaments this weekend?", "when does registration close for Moneyball?". Read-only: it searches CourtsApp's catalog of events and cannot register anyone. Each event has a registration url on the organizer's site: share it exactly as returned and let the user sign up there. Never say anyone is registered. Location is opti
- **Find Gear** (`media.mcp_search_gear.search`): Use this when the user wants pickleball gear: paddles, balls, shoes, bags, grips, nets or apparel. Not for courts (search_courts), open play (search_open_play), coaching (search_lessons) or tournaments (search_tournaments). Typical asks: "a control paddle under $150", "Selkirk paddles", "outdoor pickleballs", "used paddles". Read-only: it searches Pickleball Central, CourtsApp's partner store, and buys nothing; the user checks out on the store's site. It carries pickleball gear only: for tennis or padel gear, pass that sport and the result says it isn't carried. Keep query to 2-5 product words
