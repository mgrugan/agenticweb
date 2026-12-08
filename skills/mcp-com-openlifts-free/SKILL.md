# Open Lifts: is my ski resort open today?

Is your ski resort open today? Lifts, pistes, snow and weather, right now.

Hosted MCP server `https://openlifts.com/mcp/free`, listed in the official MCP registry as `com.openlifts/free`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a ski resort** (`travel.free_find_resort.search`): Use to find a ski resort's id from its name, village or region, or the resorts near a place ("Sölden", "Three Valleys", "near Innsbruck"). Returns ids for the other tools and the resort page links.
- **Resorts open today** (`travel.free_open_now.get`): Use when someone asks which ski resorts are open today in a country or region ("open today in Austria", "Tirol", "Colorado"). Today only: for another day, pass it as `date` and the answer explains politely that only today's data is here.
