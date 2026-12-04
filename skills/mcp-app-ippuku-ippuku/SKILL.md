# Ippuku – Japan map

Find toilets, trash cans, coin lockers, smoking areas, vending machines and stamps in Japan.

Hosted MCP server `https://api.ippuku.app/mcp`, listed in the official MCP registry as `app.ippuku/ippuku`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List areas** (`places.ippuku_list_areas.get`): List the areas Ippuku knows (neighborhoods of big cities such as Shinjuku, Namba or Gion, and smaller towns such as Kamakura), with their slug, center, radius and the number of places per category. Use it to find the slug to pass as area to find_nearby_places, or to see where Ippuku has data.
