# Findy

Find independent cafes and places to work in London with plug sockets, Wi-Fi and visitor reports.

Hosted MCP server `https://find-y.com/mcp`, listed in the official MCP registry as `com.find-y/findy`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List London areas** (`search.findy_list_areas.get`): The London areas Findy covers, with how many places each has and a link to its area page.
- **Search Findy** (`search.findy_search.search`): Search Findy for places to work in London. Pass a plain query such as "cafes with plugs in Soho" or a place name. Returns ids, titles and URLs; use fetch with an id for details.
