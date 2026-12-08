# Sail

Search places, compare ride-hailing options, and plan trotro minibus journeys.

Hosted MCP server `https://sailrides.co/mcp`, listed in the official MCP registry as `co.sailrides/sail`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`search.sail_search_places.search`): Search for pickup or destination places by name or address. Returns place IDs that resolve_place turns into exact coordinates.
