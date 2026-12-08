# DCL Guide MCP

Unofficial Disney Cruise fares, stateroom flags, booking windows, gratuities, and menus.

Hosted MCP server `https://dclguide.com/api/mcp`, listed in the official MCP registry as `com.dclguide/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Disney Cruise Sailings & Fares** (`tools.mcp_find_disney_cruise_sailings.search`): Filter DCL Guide's weekly tracked Disney Cruise Line fares by ship, month (YYYY-MM), homeport, room category, nights, and max price. Default party is two guests. Party 3 or 4 uses that cabin total when the feed has it and omits sailings that do not.
- **Get Disney Cruise Restaurant Menu** (`tools.mcp_get_restaurant_menu.get`): Fetch a structured Disney Cruise Line restaurant menu (courses, dish descriptions, dietary tags, prices) or list all 25 available restaurant menus when called with no arguments.
