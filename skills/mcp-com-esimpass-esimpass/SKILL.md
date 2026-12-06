# eSIMpass

Travel eSIMs for 200+ countries: live prices, phone check, checkout link, one-tap install.

Hosted MCP server `https://www.esimpass.com/mcp`, listed in the official MCP registry as `com.esimpass/esimpass`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search eSIM destinations** (`travel.esimpass_search_destinations.search`): Find the eSIMpass travel eSIM for a place: a country ("Japan"), a region ("Europe", "Asia", "Global") or a city ("Tokyo", which is covered by its country's plans). Returns matching destinations with the slug that get_plans and create_checkout_link take.
- **Search (connector)** (`travel.esimpass_search.search`): Search eSIMpass destinations by place name, in the shape ChatGPT connectors use. Returns ids that fetch takes.
