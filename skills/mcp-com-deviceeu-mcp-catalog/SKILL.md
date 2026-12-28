# Device EU

Industrial instrumentation and automation: catalog search and requests for quotation

Hosted MCP server `https://mcp.deviceeu.com/mcp`, listed in the official MCP registry as `com.deviceeu.mcp/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search equipment** (`shopping.catalog_search_equipment.search`): Search in the Device EU range: industrial instrumentation and automation (pressure, temperature, flow, level, analysers, valves and actuators, PLC, drives, test and measurement) and related industrial equipment. Query: type, range, standard, model or maker — English works best (deviceeu.com product pages are in English). Searches all sites of the group at once: deviceeu.com, panorama-systems.com, usk.ua, ukrsk.com.ua, solarprom.com.ua, bess.com.ua. Returns results (every position with its site, name, type, key specifications and page URL; deviceeu.com positions first) and sections (matching in
- **Company information** (`shopping.catalog_company_info.get`): Who Device EU is, what it supplies, its offices (EU, Ukraine, North and South America) with company details, addresses and contacts, how ordering and delivery work.
- **Search (ChatGPT research)** (`shopping.catalog_search.search`): Search for ChatGPT deep research and company knowledge: a query returns id, title and page URL. Other assistants — use search_equipment: it returns parameters at once.
- **All functions (current list)** (`shopping.catalog_list_actions.get`): Current list of all Device EU functions with argument schemas and server version. New functions are added over time and your tool list may be outdated — if you do not see a function you need, call list_actions and run it via run_action.
